"""Serve the static export on loopback and receive quote requests in a private inbox."""
import argparse
from datetime import datetime, timezone
from email.message import EmailMessage
from email.policy import SMTP
from email.utils import format_datetime
from functools import partial
from hashlib import sha256
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
from threading import Thread
from urllib.parse import parse_qs, urlsplit
from uuid import UUID, uuid4

ROOT = Path(__file__).resolve().parents[1]
LOCAL_HOSTS = {'127.0.0.1', 'localhost', '::1'}


class PreviewServer(ThreadingHTTPServer):
    # Browsers request the static export's fonts, styles and scripts in a burst.
    request_queue_size = 64


class Preview(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != '/api/quote':
            return self.send_error(404)
        try:
            host = urlsplit('//' + self.headers.get('Host', '')).hostname
            origin = self.headers.get('Origin')
            if host not in LOCAL_HOSTS or (origin and urlsplit(origin).hostname not in LOCAL_HOSTS):
                return self.send_error(403)
            if self.headers.get_content_type() != 'application/x-www-form-urlencoded':
                return self.send_error(415)
            length = int(self.headers.get('Content-Length', 0))
            if not 0 < length <= 40000:
                return self.send_error(413)
            self.connection.settimeout(8)
            data = parse_qs(self.rfile.read(length).decode(), max_num_fields=12)
            def field(name):
                return data.get(name, [''])[0].strip()
            email, message = field('email'), field('message')
            if not re.fullmatch(r'[^\s@<>\x00-\x1f]+@[^\s@<>\x00-\x1f]+', email) or len(email) > 254:
                return self.send_error(422)
            if not 0 < len(message) <= 3000 or field('_gotcha'):
                return self.send_error(422)
            req_id = str(UUID(field('request_id'))) if field('request_id') else str(uuid4())
        except (ValueError, UnicodeError, TimeoutError):
            return self.send_error(400)
        try:
            self.store(req_id, email, message, field('language'))
        except OSError:
            return self.send_error(503)
        french = field('language') == 'fr'
        if 'application/json' in self.headers.get('Accept', ''):
            content_type, body = 'application/json', json.dumps({'ok': True}).encode()
        else:
            title = 'Demande reçue' if french else 'Request received'
            link = 'Retour au site' if french else 'Back to the site'
            language = 'fr' if french else 'en'
            content_type = 'text/html; charset=utf-8'
            body = (f'<!doctype html><html lang="{language}"><meta charset="utf-8">'
                    f'<meta name="viewport" content="width=device-width,initial-scale=1">'
                    f'<title>{title}</title><main><h1>{title}</h1>'
                    f'<a href="/freelance/?lang={language}">{link}</a></main></html>').encode()
        self.send_response(201)
        self.send_header('Content-Type', content_type)
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def store(self, req_id, email, message, language):
        # Identical retries share a receipt. The inbox sits outside the HTTP document root.
        digest = sha256((email + '\n' + message).encode()).hexdigest()[:16]
        target = self.server.inbox / f'{req_id}-{digest}.eml'
        mail = EmailMessage(policy=SMTP)
        mail['To'] = 'contact@dany-naser.com'
        mail['From'] = 'Page freelance <preview@localhost>'
        mail['Reply-To'] = email
        mail['Subject'] = 'Demande de soumission' if language == 'fr' else 'Freelance quote request'
        mail['Date'] = format_datetime(datetime.now(timezone.utc))
        mail.set_content(f'{email}\n\n{message}')
        with tempfile.NamedTemporaryFile(dir=self.server.inbox) as tmp:
            tmp.write(mail.as_bytes())
            tmp.flush()
            os.fsync(tmp.fileno())
            try:
                os.link(tmp.name, target)
            except FileExistsError:
                pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--port', type=int)
    parser.add_argument('--inbox', type=Path, default=Path.home()/'Library/Application Support/Dany Freelance/Requests')
    parser.add_argument('--dev', action='store_true', help='Run Next dev alongside the local receiver')
    args, extra = parser.parse_known_args()
    if extra and not args.dev:
        parser.error('Unexpected arguments: ' + ' '.join(extra))
    inbox = args.inbox.expanduser().resolve()
    out = (ROOT/'out').resolve()
    if inbox == out or out in inbox.parents:
        parser.error('The inbox must be outside the public export.')
    inbox.mkdir(mode=0o700, parents=True, exist_ok=True)
    handler = partial(Preview, directory=str(out))
    with PreviewServer(('127.0.0.1', 0 if args.dev else (args.port or 4194)), handler) as server:
        server.inbox = inbox
        if args.dev:
            Thread(target=server.serve_forever, daemon=True).start()
            env = dict(os.environ, QUOTE_DEV_RECEIVER=f'http://127.0.0.1:{server.server_port}/api/quote')
            command = [str(ROOT/'node_modules/.bin/next'), 'dev', *extra]
            if args.port:
                command.extend(['--port',str(args.port)])
            try:
                result = subprocess.run(command, cwd=ROOT, env=env)
            finally:
                server.shutdown()
            raise SystemExit(result.returncode)
        print(f'http://127.0.0.1:{server.server_port}/freelance/ | {inbox}', flush=True)
        server.serve_forever()


if __name__ == '__main__':
    main()
