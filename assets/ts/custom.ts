import './search-shortcut'

const dialog = document.querySelector<HTMLDialogElement>('#rss-dialog')
if (dialog?.showModal) {
    const url = dialog.querySelector('textarea')!
    const copy = dialog.querySelector<HTMLButtonElement>('[data-copied]')!
    const status = dialog.querySelector<HTMLElement>('[role="status"]')!
    const label = copy.textContent

    document.querySelectorAll<HTMLAnchorElement>('a[data-rss]').forEach(link => {
        link.setAttribute('aria-haspopup', 'dialog')
        link.addEventListener('click', event => {
            if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
            event.preventDefault()
            copy.textContent = label
            status.textContent = ''
            dialog.showModal()
        })
    })

    url.addEventListener('click', () => url.select())
    copy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(url.value)
            copy.textContent = copy.dataset.copied!
            status.textContent = ''
        } catch {
            url.focus()
            url.select()
            copy.textContent = label
            status.textContent = copy.dataset.manual!
        }
    })
}
