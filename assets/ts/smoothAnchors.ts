// Let scroll-margin account for the sticky mobile outline, including deep links.
export function setupSmoothAnchors() {
    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
        if (!link?.hash) return
        const target = document.getElementById(decodeURIComponent(link.hash.slice(1)))
        if (!target) return

        event.preventDefault()
        link.closest<HTMLDialogElement>('#outline-sheet')?.close()
        window.history.pushState({}, '', link.hash)
        target.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
    })
}
