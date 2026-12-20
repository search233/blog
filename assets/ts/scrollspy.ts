// Stack calls this hook after load. Its anchor handler still owns navigation.
export function setupScrollspy() {
    const nav = document.querySelector<HTMLElement>('.article-outline nav')
    const toggleAll = document.querySelector<HTMLButtonElement>('.outline-header button')
    if (!nav || !toggleAll) return

    const sections = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).flatMap(link => {
        link.title = link.textContent!.trim()
        const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)))
        return heading ? [{link, heading}] : []
    })
    if (!sections.length) return

    let current: HTMLAnchorElement | undefined
    const update = (force = false) => {
        if (!nav.clientHeight) return
        const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
        let active = sections[0]
        if (bottom) {
            // Several headings can share the last scroll position in short posts.
            active = sections.find(({link, heading}) =>
                link.hash === location.hash && heading.getBoundingClientRect().top >= -1
            ) ?? sections[sections.length - 1]
        } else {
            for (const section of sections) {
                if (section.heading.getBoundingClientRect().top > 24) break
                active = section
            }
        }

        // A collapsed branch represents its descendants until reopened.
        let link = active.link
        let parent = link.closest('ol[hidden], ul[hidden]')
        while (parent) {
            link = parent.parentElement!.querySelector('a')!
            parent = link.closest('ol[hidden], ul[hidden]')
        }
        if (current !== link) {
            current?.removeAttribute('aria-current')
            current = link
            link.setAttribute('aria-current', 'location')
        } else if (!force) return

        // Scroll just the outline, and leave it still while someone browses it.
        if (nav.matches(':hover') || nav.querySelector(':focus-visible')) return
        const row = link.getBoundingClientRect()
        const box = nav.getBoundingClientRect()
        if (row.top < box.top || row.bottom > box.bottom) {
            nav.scrollTop += row.top - box.top - (box.height - row.height) / 2
        }
    }

    const groups = sections.flatMap(({link}, i) => {
        const list = link.nextElementSibling as HTMLElement | null
        if (!list?.matches('ol, ul')) return []
        const button = document.createElement('button')
        list.id = 'outline-group-' + i
        button.type = 'button'
        button.setAttribute('aria-label', link.title)
        button.setAttribute('aria-controls', list.id)
        button.setAttribute('aria-expanded', 'true')
        list.before(button)

        const setExpanded = (open: boolean) => {
            list.hidden = !open
            button.setAttribute('aria-expanded', String(open))
        }
        button.addEventListener('click', () => {
            setExpanded(list.hidden)
            refreshGroups()
        })
        return [{list, setExpanded}]
    })

    const anyExpanded = () => groups.some(group => !group.list.closest('[hidden]'))
    const refreshGroups = () => {
        toggleAll.textContent = anyExpanded() ? toggleAll.dataset.collapse! : toggleAll.dataset.expand!
        update(true)
    }
    if (groups.length) {
        toggleAll.hidden = false
        toggleAll.addEventListener('click', () => {
            const expand = !anyExpanded()
            groups.forEach(group => group.setExpanded(expand))
            refreshGroups()
        })
        refreshGroups()
    }

    let frame = 0
    const scheduleUpdate = () => {
        if (frame) return
        frame = requestAnimationFrame(() => {
            frame = 0
            update()
        })
    }
    window.addEventListener('scroll', scheduleUpdate, {passive: true})
    nav.addEventListener('click', scheduleUpdate)
    nav.addEventListener('mouseleave', () => update(true))
    const resize = new ResizeObserver(() => update(true))
    resize.observe(nav)
    resize.observe(document.querySelector('.main-article')!)
}
