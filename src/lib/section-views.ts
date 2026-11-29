const dwellMs = 2_000

export function observeSectionViews(
  sections: ReadonlyMap<HTMLElement, string>,
  report: (id: string) => void,
) {
  const remaining = new Map(sections)
  const pending = new Map<Element, number>()
  let observer: IntersectionObserver | undefined
  let suspended = false

  function cancel(target: Element) {
    window.clearTimeout(pending.get(target))
    pending.delete(target)
  }

  function onEntries(entries: IntersectionObserverEntry[]) {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) {
        cancel(target)
        continue
      }
      if (pending.has(target)) continue
      const timer = window.setTimeout(() => {
        // Drain any exit or re-entry queued before the timer ran.
        onEntries(observer?.takeRecords() ?? [])
        if (pending.get(target) !== timer) return
        pending.delete(target)
        const middle = Math.floor(window.innerHeight / 2)
        const bounds = target.getBoundingClientRect()
        if (document.visibilityState !== 'visible' || bounds.top >= middle + 1 || bounds.bottom <= middle) return
        observer?.unobserve(target)
        const section = target as HTMLElement
        const id = remaining.get(section)
        remaining.delete(section)
        if (id) report(id)
      }, dwellMs)
      pending.set(target, timer)
    }
  }

  function reset() {
    observer?.disconnect()
    observer = undefined
    for (const target of pending.keys()) cancel(target)
    if (suspended || document.visibilityState !== 'visible' || document.querySelector('dialog[open]')) return
    const middle = Math.floor(window.innerHeight / 2)
    // IntersectionObserver resolves percentage margins against width. Use pixels for the middle row.
    observer = new IntersectionObserver((entries, source) => {
      if (observer === source) onEntries(entries)
    }, {
      rootMargin: `-${middle}px 0px -${Math.max(0, window.innerHeight - middle - 1)}px 0px`,
    })
    for (const section of remaining.keys()) observer.observe(section)
  }

  function onPageHide() {
    suspended = true
    reset()
  }
  function onPageShow() {
    suspended = false
    reset()
  }

  const dialogs = new MutationObserver(reset)
  for (const dialog of document.querySelectorAll('dialog')) {
    dialogs.observe(dialog, { attributes: true, attributeFilter: ['open'] })
  }
  document.addEventListener('visibilitychange', reset)
  window.addEventListener('resize', reset)
  window.addEventListener('pagehide', onPageHide)
  window.addEventListener('pageshow', onPageShow)
  reset()

  return () => {
    onPageHide()
    dialogs.disconnect()
    document.removeEventListener('visibilitychange', reset)
    window.removeEventListener('resize', reset)
    window.removeEventListener('pagehide', onPageHide)
    window.removeEventListener('pageshow', onPageShow)
  }
}
