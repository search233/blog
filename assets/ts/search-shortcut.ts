// Focus the desktop search field, or the search page's input on a small screen.
document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return
    if ((event.target as HTMLElement)?.closest('input, textarea, select, [contenteditable]')) return
    const search = document.querySelector<HTMLInputElement>('.quick-search input, .template-search .search-form input')
    if (search?.offsetWidth) {
        event.preventDefault()
        search.focus()
    }
})
