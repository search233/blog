// Share one set of links, groups and event handlers across both layouts.
function setupMobileOutline(outline: HTMLElement) {
    const inline = document.querySelector<HTMLElement>('.article-toc')
    const trigger = document.querySelector<HTMLButtonElement>('.outline-trigger')
    const sheet = document.querySelector<HTMLDialogElement>('#outline-sheet')
    if (!inline || !trigger || !sheet?.showModal) return

    const sidebar = outline.parentElement!
    const desktop = matchMedia('(min-width: 1024px)')
    const placeOutline = () => {
        if (sheet.open) sheet.close()
        if (desktop.matches) sidebar.append(outline)
        else sheet.append(outline)
    }
    // Keep the original inline <details> as the no-script fallback.
    inline.replaceChildren(trigger, sheet)
    trigger.hidden = false
    trigger.addEventListener('click', () => sheet.showModal())
    outline.querySelector('.outline-close')!.addEventListener('click', () => sheet.close())
    sheet.addEventListener('click', event => {
        if (event.target !== sheet) return
        const box = sheet.getBoundingClientRect()
        if (event.clientY < box.top || event.clientX < box.left || event.clientX > box.right) sheet.close()
    })
    desktop.addEventListener('change', placeOutline)
    placeOutline()
    return trigger.querySelector('span')!
}

export function setupScrollspy() {
    const nav = document.querySelector<HTMLElement>('.article-outline nav')
    const toggleAll = document.querySelector<HTMLButtonElement>('.outline-header [data-expand]')
    if (!nav || !toggleAll) return

    const sections = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).flatMap(link => {
        link.title = link.textContent!.trim()
        const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)))
        const chapter = link.closest('nav > ol > li, nav > ul > li')
        return heading && chapter ? [{link, heading, chapter}] : []
    })
    if (!sections.length) return
    const mobileLabel = setupMobileOutline(nav.parentElement!)

    let current: HTMLAnchorElement | undefined
    let currentChapter: Element | undefined
    let jumpTarget: typeof sections[number] | undefined
    const update = (force = false) => {
        const barHeight = mobileLabel?.parentElement?.offsetHeight || 0
        if (!barHeight && !nav.clientHeight) return
        const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
        let active = sections[0]
        if (jumpTarget) {
            active = jumpTarget
        } else if (bottom) {
            // Several headings can share the last scroll position in short posts.
            active = sections.find(({link, heading}) =>
                link.hash === location.hash && heading.getBoundingClientRect().top >= -1
            ) ?? sections[sections.length - 1]
        } else {
            for (const section of sections) {
                if (section.heading.getBoundingClientRect().top > barHeight + 24) break
                active = section
            }
        }

        if (mobileLabel && mobileLabel.textContent !== active.link.title) {
            mobileLabel.textContent = active.link.title
        }

        // Respect manual toggles within a chapter, then follow the next chapter.
        if (currentChapter !== active.chapter) {
            currentChapter = active.chapter
            groups.forEach(group => group.setExpanded(group.chapter === currentChapter))
            updateToggleLabel()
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
        if (!nav.clientHeight || nav.matches(':hover') || nav.querySelector(':focus-visible')) return
        const row = link.getBoundingClientRect()
        const box = nav.getBoundingClientRect()
        if (row.top < box.top || row.bottom > box.bottom) {
            nav.scrollTop += row.top - box.top - (box.height - row.height) / 2
        }
    }

    const groups = sections.flatMap(({link, chapter}, i) => {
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
            if (list.hidden === !open) return
            list.hidden = !open
            button.setAttribute('aria-expanded', String(open))
        }
        button.addEventListener('click', () => {
            setExpanded(list.hidden)
            updateToggleLabel()
            update(true)
        })
        return [{chapter, list, setExpanded}]
    })

    const allExpanded = () => groups.every(group => !group.list.hidden)
    const updateToggleLabel = () => {
        toggleAll.textContent = allExpanded() ? toggleAll.dataset.collapse! : toggleAll.dataset.expand!
    }
    if (groups.length) {
        toggleAll.hidden = false
        toggleAll.addEventListener('click', () => {
            const expand = !allExpanded()
            groups.forEach(group => group.setExpanded(expand))
            updateToggleLabel()
            update(true)
        })
    }
    update()

    let frame = 0
    let jumpTimer: number
    const scheduleUpdate = () => {
        // Follow only the destination during a smooth jump. Recheck the real
        // position when scrolling settles, including interrupted jumps.
        if (jumpTarget) {
            clearTimeout(jumpTimer)
            jumpTimer = window.setTimeout(() => {
                jumpTarget = undefined
                update()
            }, 120)
        }
        if (frame) return
        frame = requestAnimationFrame(() => {
            frame = 0
            update()
        })
    }
    window.addEventListener('scroll', scheduleUpdate, {passive: true})
    document.addEventListener('click', event => {
        const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
        if (!anchor) return
        jumpTarget = sections.find(({link}) => link.hash === anchor.hash)
        scheduleUpdate()
    })
    nav.addEventListener('mouseleave', () => update(true))
    const resize = new ResizeObserver(() => update(true))
    resize.observe(nav)
    resize.observe(document.querySelector('.main-article')!)
}
