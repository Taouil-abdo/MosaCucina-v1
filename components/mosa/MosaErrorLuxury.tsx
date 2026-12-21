import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { setSiteLang, useSiteLang } from "@/lib/lang"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Code = "404" | "502" | "505"

const T = {
    fr: {
        eye: "Mosa Cucina · Assistance",
        langLabel: "Langue",
        home: "Retour à l’accueil",
        contact: "Contacter l’équipe",
        or: "Ou continuez par ici",
        links: ["Services", "Réalisations", "Contact"],
        alt: "Cuisine en noyer avec îlot en pierre",
        msg: {
            "404": ["Oups… cette page s’est égarée.", "Le lien a pris un petit détour. Retrouvez vos idées cuisine depuis l’accueil Mosa, ou contactez notre équipe."],
            "502": ["Petit contretemps en cuisine.", "Notre site ne répond pas pour le moment. Patientez un instant, puis réessayez ou contactez l’équipe Mosa."],
            "505": ["Un petit ajustement de connexion.", "La version de connexion utilisée ne peut pas ouvrir cette page. Revenez à l’accueil ou demandez de l’aide à notre équipe."],
        } as Record<Code, string[]>,
    },
    en: {
        eye: "Mosa Cucina · Help",
        langLabel: "Language",
        home: "Back to home",
        contact: "Contact the team",
        or: "Or continue here",
        links: ["Services", "Our work", "Contact"],
        alt: "Walnut kitchen with a stone island",
        msg: {
            "404": ["Oops… this page has wandered off.", "The link took a small detour. Find your kitchen ideas from the Mosa home page, or contact our team."],
            "502": ["A small hitch in the kitchen.", "Our site isn’t answering right now. Wait a moment, then try again or contact the Mosa team."],
            "505": ["A small connection adjustment.", "The connection version in use can’t open this page. Go back home or ask our team for help."],
        } as Record<Code, string[]>,
    },
}

const IMG: Record<Code, string> = {
    "404": "https://images.unsplash.com/photo-1781249144389-4174c1164955?auto=format&fit=crop&q=80&w=1200",
    "502": "https://images.unsplash.com/photo-1659930087003-2d64e33181f7?auto=format&fit=crop&q=80&w=1200",
    "505": "https://images.unsplash.com/photo-1720694035658-220bc2d2a3d1?auto=format&fit=crop&q=80&w=1200",
}

const css = [
    '.me{--stone:#F0F0F7;--olive:#2E3BFF;--ink:#111219;--muted:#6F707D;--line:rgba(17,18,25,.14);--e:cubic-bezier(.23,1,.32,1);position:relative;width:100%;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Inter",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    '.me *{box-sizing:border-box}',
    '.me img{display:block;width:100%;height:100%;object-fit:cover}',
    '.me-wrap{max-width:1440px;margin:0 auto;padding:28px 40px 120px}',
    '.me-row{display:flex;justify-content:space-between;align-items:center;gap:24px}',
    '.me-eye{margin:0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);display:flex;align-items:center;gap:12px}',
    '.me-eye::before{content:"";width:28px;height:1px;background:currentColor}',
    '.me-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}',
    '.me-lang button{min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:500 13px/1 "Inter",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e)}',
    '.me-lang button[aria-pressed=true]{background:var(--ink);color:var(--stone)}',
    '.me-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(40px,6cqi,96px);align-items:center;margin-top:40px}',
    '.me-code{display:flex;font-size:clamp(140px,20cqi,300px);line-height:.82;font-weight:500;letter-spacing:-.07em;color:var(--olive);font-variant-numeric:tabular-nums}',
    '.me-code span{display:block;overflow:hidden;padding-bottom:.04em}',
    '.me-code span>span{display:block}',
    '.me h1{margin:28px 0 0;font-size:clamp(34px,3.6cqi,54px);line-height:1.05;font-weight:500;letter-spacing:-.035em;max-width:14ch;text-wrap:balance}',
    '.me-text{margin:20px 0 0;font-size:18px;line-height:1.6;color:var(--muted);max-width:480px}',
    '.me-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}',
    '.me-b{display:inline-flex;align-items:center;gap:12px;height:56px;padding:0 26px;border-radius:3px;font:500 16px/1 "Inter",system-ui,sans-serif;text-decoration:none;transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.me-b:active{transform:scale(.97)}',
    '.me-b i{font-style:normal;transition:transform .22s var(--e)}',
    '.me-b1{background:#111219;color:var(--stone)}',
    '.me-b2{color:var(--olive);box-shadow:inset 0 0 0 1.5px var(--olive)}',
    '@media (hover:hover){.me-b1:hover{background:#2E3BFF}.me-b2:hover{background:rgba(46,59,255,.08)}.me-b:hover i{transform:translateX(4px)}}',
    '.me a:focus-visible,.me button:focus-visible{outline:2px solid var(--olive);outline-offset:3px}',
    '.me-more{margin-top:48px;border-top:1px solid var(--line);max-width:520px}',
    '.me-more p{margin:0;padding:14px 0 4px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}',
    '.me-more a{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--line);color:inherit;text-decoration:none;font-size:20px;font-weight:500;letter-spacing:-.02em;transition:padding .4s var(--e)}',
    '.me-more a i{font-style:normal;transition:transform .25s var(--e)}',
    '@media (hover:hover){.me-more a:hover{padding-left:10px}.me-more a:hover i{transform:translateX(4px)}}',
    '.me-arch{aspect-ratio:4/5;border-radius:999px 999px 4px 4px;overflow:hidden;background:#E2E2EB;max-height:78vh;width:100%}',
    '@keyframes me-rise{from{transform:translateY(105%)}to{transform:none}}',
    '@keyframes me-fade{from{opacity:0;translate:0 16px}to{opacity:1;translate:0 0}}',
    '@keyframes me-open{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}',
    '@keyframes me-zoom{from{scale:1.16}to{scale:1}}',
    '.me[data-motion=on] .me-code span>span{animation:me-rise 1.1s var(--e) backwards}',
    '.me[data-motion=on] .me-code span:nth-child(2)>span{animation-delay:.08s}',
    '.me[data-motion=on] .me-code span:nth-child(3)>span{animation-delay:.16s}',
    '.me[data-motion=on] .me-copy>*:not(.me-code){animation:me-fade .9s var(--e) .35s backwards}',
    '.me[data-motion=on] .me-arch{animation:me-open 1.4s var(--e) .2s backwards}',
    '.me[data-motion=on] .me-arch img{animation:me-zoom 2s var(--e) .2s backwards}',
    '@container (max-width:1000px){.me-wrap{padding:28px 32px 96px}.me-grid{grid-template-columns:minmax(0,1fr)}.me-arch{width:min(100%,460px);max-height:none}}',
    '@container (max-width:600px){.me-wrap{padding:20px 20px 80px}.me-code{font-size:42cqi}.me h1{font-size:32px}.me-text{font-size:16px}.me-act .me-b{flex:1 1 100%;justify-content:space-between}}',
    '@media (prefers-reduced-motion:reduce){.me *{animation:none!important;transition-duration:.01ms!important}}',
].join("\n")

interface Props {
    code?: Code
    defaultLang?: Lang
    homeUrl?: string
    contactUrl?: string
    servicesUrl?: string
    realisationsUrl?: string
    style?: React.CSSProperties
}

/**
 * Mosa Cucina — error pages (404, 502, 505) in the site’s olive and stone look.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaErrorLuxury(props: Props) {
    const {
        code = "404",
        defaultLang = "fr",
        homeUrl = ROUTES.home,
        contactUrl = ROUTES.contact,
        servicesUrl = ROUTES.services,
        realisationsUrl = ROUTES.realisations,
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    useSiteLang(setLang)
    const t = T[lang]
    const [title, text] = t.msg[code] || t.msg["404"]
    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion("on")
    }, [isCanvas])
    const choose = (l: Lang) => {
        setLang(l)
        try {
            setSiteLang(l)
        } catch (e) {}
    }
    const urls = [servicesUrl, realisationsUrl, contactUrl]
    return (
        <section className="me" data-motion={motion} lang={lang} style={style}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="me-wrap">
                <div className="me-grid">
                    <div className="me-copy">
                        <div className="me-code" aria-label={code}>
                            {code.split("").map((d, i) => (
                                <span key={i} aria-hidden="true"><span>{d}</span></span>
                            ))}
                        </div>
                        <h1>{title}</h1>
                        <p className="me-text">{text}</p>
                        <div className="me-act">
                            <a className="me-b me-b1" href={homeUrl}>{t.home} <i aria-hidden="true">→</i></a>
                            <a className="me-b me-b2" href={contactUrl}>{t.contact} <i aria-hidden="true">↗</i></a>
                        </div>
                        <nav className="me-more" aria-label={t.or}>
                            <p>{t.or}</p>
                            {t.links.map((l, i) => (
                                <a key={l} href={urls[i]}>{l} <i aria-hidden="true">→</i></a>
                            ))}
                        </nav>
                    </div>
                    <div className="me-arch"><img src={IMG[code] || IMG["404"]} alt={t.alt} loading="eager" decoding="async" /></div>
                </div>
            </div>
        </section>
    )
}

addPropertyControls(MosaErrorLuxury, {
    code: { type: ControlType.Enum, title: "Code", options: ["404", "502", "505"], defaultValue: "404" },
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
    homeUrl: { type: ControlType.String, title: "Accueil", defaultValue: ROUTES.home },
    contactUrl: { type: ControlType.String, title: "Contact", defaultValue: ROUTES.contact },
    servicesUrl: { type: ControlType.String, title: "Services", defaultValue: ROUTES.services },
    realisationsUrl: { type: ControlType.String, title: "Réalisations", defaultValue: ROUTES.realisations },
})
