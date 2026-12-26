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
QUOTE_FIELDS = {'name', 'email', 'topic', 'message', 'language', 'request_id', '_subject', '_gotcha'}
TOPICS = {
    'fr': {'Site ou logiciel', 'Automatisation', 'Tester ou intégrer l’IA', 'Renfort technique', 'Autre sujet'},
    'en': {'Website or software', 'Automation', 'Explore AI or add it to your workflow', 'Engineering support', 'Something else'},
}
MAILBOX = re.compile(
    r"[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*"
    r"@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?"
    r"(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*"
)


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
            if self.headers.get('Sec-Fetch-Site') == 'cross-site':
                return self.send_error(403)
            if self.headers.get_content_type() != 'application/x-www-form-urlencoded':
                return self.send_error(415)
            length = int(self.headers.get('Content-Length', 0))
            if not 0 < length <= 40000:
                return self.send_error(413)
            self.connection.settimeout(8)
            data = parse_qs(self.rfile.read(length).decode(), keep_blank_values=True,
                            strict_parsing=True, errors='strict', max_num_fields=len(QUOTE_FIELDS))
            if data.keys() - QUOTE_FIELDS or any(len(values) != 1 for values in data.values()):
                return self.send_error(400)
            fields = {key: values[0] for key, values in data.items()}
            language, topic = fields.get('language'), fields.get('topic')
            if language not in TOPICS or topic not in TOPICS[language] or fields.get('_gotcha'):
                return self.send_error(422)
            name, email = fields.get('name', ''), fields.get('email', '')
            if not name.strip() or len(name) > 120 or not name.isprintable():
                return self.send_error(422)
            if len(email) > 254 or not MAILBOX.fullmatch(email) or len(email.partition('@')[0]) > 64:
                return self.send_error(422)
            message = fields.get('message', '').replace('\r\n', '\n')
            if not message.strip() or len(message) > 3000 or re.search(r'[\x00-\x08\x0b-\x1f\x7f]', message):
                return self.send_error(422)
            req_id = str(UUID(fields['request_id'])) if 'request_id' in fields else str(uuid4())
        except (ValueError, UnicodeError, TimeoutError):
            return self.send_error(400)
        try:
            self.store(req_id, email, message.strip(), language, name.strip(), topic)
        except OSError:
            return self.send_error(503)
        french = language == 'fr'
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
                    f'<a href="/?lang={language}">{link}</a></main></html>').encode()
        self.send_response(201)
        self.send_header('Content-Type', content_type)
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def store(self, req_id, email, message, language, name, topic):
        # Identical retries share a receipt. The inbox sits outside the HTTP document root.
        digest = sha256(json.dumps([email, name, topic, message]).encode()).hexdigest()[:16]
        target = self.server.inbox / f'{req_id}-{digest}.eml'
        mail = EmailMessage(policy=SMTP)
        mail['To'] = 'contact@dany-naser.com'
        mail['From'] = 'Page freelance <preview@localhost>'
        mail['Reply-To'] = email
        mail['Subject'] = 'Demande de soumission' if language == 'fr' else 'Freelance quote request'
        mail['Date'] = format_datetime(datetime.now(timezone.utc))
        details = '\n'.join(value for value in (name, email, topic) if value)
        mail.set_content(f'{details}\n\n{message}')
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
        print(f'http://127.0.0.1:{server.server_port}/ | {inbox}', flush=True)
        server.serve_forever()


if __name__ == '__main__':
    main()
