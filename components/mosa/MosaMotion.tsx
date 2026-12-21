import * as React from "react"

// Shared text and image motion for the Mosa Cucina pages.
//  - <Words> splits a line of copy into words, each in its own mask.
//  - [data-split] headings: their words rise from the mask when the heading enters.
//  - [data-ink] paragraphs: their words darken one by one as the reader scrolls through them.
//  - [data-img] frames: the photo opens like a curtain from the bottom while it settles from a zoom.
//  - [data-drift] frames: the photo drifts gently inside its frame with the scroll (the frame stays put).
// Everything is visible by default; the motion only applies under [data-motion="on"] on the page root,
// which a page sets only when the visitor has not asked for reduced motion.

export function Words(props: { text: string }) {
    const words = props.text.split(/\s+/).filter(Boolean)
    return (
        <>
            {words.map((w, i) => (
                <React.Fragment key={i}>
                    <span className="mx-w" style={{ ["--i" as any]: i }}>
                        <span>{w}</span>
                    </span>
                    {i < words.length - 1 ? " " : null}
                </React.Fragment>
            ))}
        </>
    )
}

/** Word count, for [data-ink] paragraphs (set as --n on the paragraph). */
export const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

export function useMotionLayer(root: React.RefObject<HTMLElement>, on: boolean, deps: any[] = []) {
    React.useEffect(() => {
        const el = root.current
        if (!el) return
        const targets = Array.from(el.querySelectorAll<HTMLElement>("[data-split],[data-img]"))
        if (!on || !("IntersectionObserver" in window)) {
            targets.forEach((t) => t.setAttribute("data-in", ""))
            el.querySelectorAll<HTMLElement>("[data-ink]").forEach((p) => p.style.setProperty("--k", "1"))
            return
        }
        const vh0 = window.innerHeight
        targets.forEach((t) => {
            // Anything already scrolled past stays shown; the rest waits for its turn.
            if (t.getBoundingClientRect().bottom < 0) t.setAttribute("data-in", "")
            else t.removeAttribute("data-in")
        })
        const io = new IntersectionObserver(
            (es) =>
                es.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.setAttribute("data-in", "")
                        io.unobserve(e.target)
                    }
                }),
            { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
        )
        targets.forEach((t) => {
            if (!t.hasAttribute("data-in")) io.observe(t)
        })

        const drift = Array.from(el.querySelectorAll<HTMLElement>("[data-drift]"))
        const ink = Array.from(el.querySelectorAll<HTMLElement>("[data-ink]"))
        let raf = 0
        let vh = vh0
        const update = () => {
            raf = 0
            for (const d of drift) {
                const r = d.getBoundingClientRect()
                if (r.bottom < -80 || r.top > vh + 80) continue
                d.style.setProperty("--y", clamp01((vh - r.top) / (vh + r.height)).toFixed(4))
            }
            for (const p of ink) {
                const r = p.getBoundingClientRect()
                p.style.setProperty("--k", clamp01((vh * 0.86 - r.top) / (r.height + vh * 0.4)).toFixed(4))
            }
        }
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(update)
        }
        const onResize = () => {
            vh = window.innerHeight
            onScroll()
        }
        update()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onResize)
        return () => {
            io.disconnect()
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onResize)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [on, ...deps])
}

export const MOTION_CSS = `
.mx ::selection{background:#8FA0FF;color:#111219}
.mx [data-rv]{opacity:1;translate:none}
.mx .mx-w{display:inline-block;vertical-align:top}
.mx [data-split] .mx-w{overflow:clip;padding:0 .04em .12em;margin:0 -.04em -.12em}
.mx [data-split] .mx-w>span{display:inline-block}
.mx[data-motion=on] [data-split] .mx-w>span{translate:0 112%;rotate:5deg;transform-origin:0 100%;transition:translate 1.05s var(--e) calc(var(--d,0s) + var(--i) * 42ms),rotate 1.05s var(--e) calc(var(--d,0s) + var(--i) * 42ms)}
.mx[data-motion=on] [data-split][data-in] .mx-w>span{translate:0 0;rotate:0deg}

.mx [data-ink] .mx-w>span{opacity:clamp(.18,calc(var(--k,1) * (var(--n,1) + 2) - var(--i)),1);transition:opacity .25s linear}

.mx [data-img]{overflow:hidden}
.mx[data-motion=on] [data-img] img{clip-path:inset(100% 0 0 0);scale:1.24;transition:clip-path 1.25s var(--e) var(--d,0s),scale 1.7s var(--e) var(--d,0s),transform .9s var(--e),filter .6s var(--e)}
.mx[data-motion=on] [data-img][data-in] img{clip-path:inset(0 0 0 0);scale:1}
.mx [data-drift] img{height:116%;margin-top:-8%;translate:0 calc((var(--y,.5) - .5) * -11%)}

@media (prefers-reduced-motion:reduce){
.mx [data-split] .mx-w>span,.mx [data-img],.mx [data-img] img,.mx [data-drift] img{translate:none!important;rotate:none!important;clip-path:none!important;scale:1!important;transition:none!important;animation:none!important}
.mx [data-ink] .mx-w>span{opacity:1}
}
`
