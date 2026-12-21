import * as React from "react"
import { setSiteLang, useSiteLang } from "@/lib/lang"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type M = { n: string; r: string; t: string; d: string; photo?: string; tags?: string[]; li?: string }

// Copied from the TAM site's team section (components/tam/v2/T2Equipe.tsx), restyled for Mosa Cucina.
const TEAM: M[] = [
    {
        n: "Larbi El Asri",
        photo: "https://framerusercontent.com/images/8S6ukBstibZxhwv97ZxkE0Al9Zo.png",
        r: "Direction du groupe",
        t: "Direction",
        d: "Dirige ELF Bâtiment et co-dirige TAM.",
        tags: ["Les 5 sociétés"],
    },
    {
        n: "Youssef Mosa",
        r: "Direction du groupe",
        t: "Direction",
        d: "Cofondateur d’ELF Bâtiment, dirige TAM et co-dirige Mosa Cucina.",
        tags: ["Mosa Cucina", "Les 5 sociétés"],
    },
    {
        n: "Mohamed El Asri",
        r: "Finance et validation",
        t: "Finance",
        d: "Valide les devis et suit les factures et les encaissements du groupe.",
        tags: ["Les 5 sociétés"],
    },
    {
        n: "Mustapha Boualim",
        r: "Commandes, chantiers et finances",
        t: "Finance",
        d: "Gère les commandes entre les fournisseurs et les chantiers, et suit les finances du groupe TAM.",
        tags: ["Les 5 sociétés"],
        photo: "https://framerusercontent.com/images/jHnp6USEGIe6YxWHZ8E2rC7YjyQ.jpg",
    },
    {
        n: "Hicham",
        photo: "https://framerusercontent.com/images/5I8tSadu0sw1ftJAZtbw4glWJEw.png",
        r: "Directeur commercial",
        t: "Commercial",
        d: "Reçoit le premier contact, qualifie le projet et l’oriente vers la bonne société.",
        tags: ["Les 5 sociétés"],
    },
    {
        n: "Hamza",
        r: "Commercial Mosa Cucina",
        t: "Commercial",
        d: "Accompagne les projets de cuisine, de dressing et d’ameublement.",
        tags: ["Mosa Cucina"],
    },
    {
        n: "Nadia",
        r: "Direction Agadir Sensation",
        t: "Sociétés",
        d: "Dirige les excursions et les locations d’Agadir Sensation.",
        tags: ["Agadir Sensation"],
    },
    {
        n: "Chaker",
        r: "Direction Maroc Digimarket",
        t: "Sociétés",
        d: "Pilote le marketing et le digital pour les sociétés du groupe.",
        tags: ["Maroc Digimarket"],
    },
    {
        n: "Abdelhakim Baalla",
        r: "Tech lead et architecte des systèmes IA",
        t: "Développement",
        d: "Dirige la technique du groupe et conçoit le système TAM et ses fonctions d’intelligence artificielle.",
        photo: "https://framerusercontent.com/images/DEdly7kaiXusS5ynSLvhQAZVzI.jpg",
        li: "https://www.linkedin.com/in/abdelhakimbaalla/",
        tags: ["Les 5 sociétés"],
    },
    {
        n: "Ayman Elhamioui",
        r: "Développeur web et mobile",
        t: "Développement",
        d: "Développe les applications web et mobiles du système TAM et les sites du groupe.",
        photo: "https://framerusercontent.com/images/58DBu8aiLZ2nPWNrMfewfdAcbB4.jpg",
        li: "https://www.linkedin.com/in/ayman-elhamioui/",
        tags: ["Les 5 sociétés"],
    },
    {
        n: "Abdellatif Taouil",
        r: "Développeur web et mobile",
        t: "Développement",
        d: "Développe les sites et les outils en ligne du groupe, dont celui de Mosa Cucina.",
        photo: "https://framerusercontent.com/images/sERW5f4LSXyixBUXJ6pMmjMSvMA.webp",
        li: "https://www.linkedin.com/in/abdellatif-taouil/",
        tags: ["Les 5 sociétés"],
    },
]

const EN: Record<string, [string, string]> = {
    "Larbi El Asri": [
        "Group management",
        "Runs ELF Bâtiment and co-runs TAM."
    ],
    "Youssef Mosa": [
        "Group management",
        "Co-founder of ELF Bâtiment, runs TAM and co-runs Mosa Cucina."
    ],
    "Mohamed El Asri": [
        "Finance and approvals",
        "Approves quotes and follows the group's invoices and payments."
    ],
    "Mustapha Boualim": [
        "Orders, sites and finance",
        "Manages orders between suppliers and sites, and follows the TAM group's finances."
    ],
    "Hicham": [
        "Sales director",
        "Takes the first call, qualifies the project and sends it to the right company."
    ],
    "Hamza": [
        "Mosa Cucina sales",
        "Guides kitchen, wardrobe and furniture projects."
    ],
    "Nadia": [
        "Head of Agadir Sensation",
        "Runs Agadir Sensation's excursions and rentals."
    ],
    "Chaker": [
        "Head of Maroc Digimarket",
        "Leads marketing and digital for the group's companies."
    ],
    "Abdelhakim Baalla": [
        "Tech lead and AI systems architect",
        "Leads the group's technology and designs the TAM system and its AI features."
    ],
    "Ayman Elhamioui": [
        "Web and mobile developer",
        "Builds the TAM system's web and mobile apps and the group's websites."
    ],
    "Abdellatif Taouil": [
        "Web and mobile developer",
        "Builds the group's websites and online tools, including Mosa Cucina's."
    ]
}
const TEAM_EN: Record<string, string> = { Direction: "Management", Finance: "Finance", Commercial: "Sales", "Sociétés": "Companies", "Développement": "Development" }
const TAG_EN: Record<string, string> = { "Les 5 sociétés": "All 5 companies" }

const T = {
    fr: {
        h: "Une équipe, cinq sociétés.",
        lead: "Direction, commercial, finance et développement : les personnes qui font avancer les projets du groupe. Choisissez un portrait.",
        portrait: "Portrait de ",
    },
    en: {
        h: "One team, five companies.",
        lead: "Management, sales, finance and development: the people who move the group's projects forward. Choose a portrait.",
        portrait: "Portrait of ",
    },
}

const css = [
    ".mtq{--bg:#111219;--surface:#1B1C26;--stone:#F0F0F7;--mist:#E2E2EB;--olive:#2E3BFF;--sage:#8FA0FF;--muted:#A2A3B0;--ini:#1B1C26;--e:cubic-bezier(.23,1,.32,1);--m:40px;width:100%;container-type:inline-size;background:var(--bg);color:var(--stone);font-family:'Inter',system-ui,sans-serif;-webkit-font-smoothing:antialiased;font-kerning:normal}",
    ".mtq *{box-sizing:border-box}.mtq ::selection{background:var(--sage);color:var(--bg)}",
    "@container (max-width:600px){.mtq-in{--m:20px}}",
    ".mtq-in{padding:144px var(--m);max-width:1680px;margin:0 auto}",
    ".mtq-hd{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;margin-bottom:48px}",
    ".mtq h2{grid-column:1/8;margin:0;font-weight:600;font-size:clamp(40px,4.4cqi,72px);line-height:.98;letter-spacing:-.035em;color:var(--stone);text-wrap:balance}",
    ".mtq-hd p{grid-column:9/13;margin:0;font-size:17px;line-height:1.55;color:var(--muted);max-width:44ch}",
    ".mtq-row{--rh:clamp(520px,48cqi,680px);display:flex;gap:6px;height:var(--rh)}",
    ".mtq-pn{all:unset;cursor:pointer;position:relative;flex:1 1 0;min-width:0;overflow:hidden;background:var(--surface);transition:flex .7s var(--e)}",
    ".mtq-pn[data-on=true]{flex:0 0 calc(var(--rh) * .8);cursor:default}",
    ".mtq-pn:focus-visible{outline:2px solid var(--sage);outline-offset:3px}",
    ".mtq-pn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 14%;filter:grayscale(1) sepia(.18) brightness(.7);transform:scale(1.04);transition:filter .7s var(--e),transform 1.2s var(--e)}",
    ".mtq-pn[data-on=true] img{filter:none;height:calc(100% - var(--ih,34%));object-position:50% 16%;transform:scale(1.06);transform-origin:50% 30%}",
    ".mtq-ini{position:absolute;inset:0;display:grid;place-items:center;font-weight:700;font-size:clamp(80px,9cqi,150px);letter-spacing:-.05em;color:var(--ini);transition:opacity .5s var(--e)}",
    ".mtq-pn:not([data-on=true]) .mtq-ini{opacity:.7;font-size:clamp(40px,4cqi,64px)}",
    ".mtq-v{position:absolute;left:0;bottom:0;padding:18px 0;width:100%;display:flex;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-weight:600;font-size:18px;letter-spacing:.01em;color:var(--stone);white-space:nowrap;transition:opacity .35s var(--e)}",
    ".mtq-v small{font-weight:500;font-size:14px;color:var(--sage);margin-top:10px}",
    ".mtq-pn[data-on=true] .mtq-v{opacity:0}",
    ".mtq-info{position:absolute;left:0;right:0;bottom:0;padding:18px 22px 20px;min-height:var(--ih,34%);display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;background:var(--stone);color:var(--bg);opacity:0;transform:translateY(16px);transition:opacity .3s var(--e),transform .45s var(--e);pointer-events:none}",
    ".mtq-pn[data-on=true] .mtq-info{opacity:1;transform:none;transition-delay:.25s;pointer-events:auto}",
    ".mtq-info small{display:inline-block;margin-bottom:10px;padding:4px 10px;background:#111219;color:var(--stone);font-weight:600;font-size:13px;letter-spacing:.02em}",
    ".mtq-info b{display:block;font-weight:700;font-size:clamp(26px,2.6cqi,40px);letter-spacing:-.03em;line-height:1}",
    ".mtq-info span{display:block;margin-top:6px;font-weight:600;font-size:16px;color:var(--olive)}",
    ".mtq-info p{margin:8px 0 0;font-size:15px;line-height:1.5;max-width:46ch;color:#2A2B36}",
    ".mtq-li{display:inline-flex;align-items:center;min-height:36px;margin-top:10px;padding:7px 12px;background:var(--bg);color:var(--stone);font-weight:600;font-size:14px;text-decoration:none;pointer-events:auto;transition:background-color .2s var(--e),transform .15s var(--e)}",
    ".mtq-li:hover{background:#2E3BFF}.mtq-li:active{transform:scale(.97)}.mtq-li:focus-visible{outline:2px solid var(--olive);outline-offset:2px}",
    ".mtq-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:12px}",
    ".mtq-tags em{font-style:normal;padding:4px 9px;background:var(--mist);font-size:13px;font-weight:600;color:var(--bg)}",
    ".mtq-leg{display:flex;flex-wrap:wrap;gap:6px 18px;margin:20px 0 0;font-size:15px;color:var(--muted)}",
    ".mtq-leg b{color:var(--stone);font-weight:600}",
    "@container (max-width:800px){.mtq-in{padding:112px var(--m)}.mtq-hd{grid-template-columns:1fr;row-gap:16px}.mtq h2,.mtq-hd p{grid-column:1}.mtq-row{flex-direction:column;height:auto}.mtq-pn{flex:none;height:76px;transition:height .6s var(--e)}.mtq-pn img{object-position:50% 30%}.mtq-pn[data-on=true]{flex:none;height:auto;min-height:360px}.mtq-pn[data-on=true] img{position:relative;display:block;height:auto;aspect-ratio:1/1.08;object-position:50% 18%;transform:none}.mtq-pn[data-on=true] .mtq-info{position:relative;min-height:0}.mtq-v{writing-mode:horizontal-tb;transform:none;justify-content:flex-start;gap:10px;padding:0 18px;height:100%;align-items:center}.mtq-v small{margin:0}.mtq-pn:not([data-on=true]) .mtq-ini{font-size:32px;justify-content:end;padding-right:18px}}",
    "@media (prefers-reduced-motion:reduce){.mtq *{transition:none!important}}",
]

/**
 * The TAM group team (copied from the TAM site) in Mosa Cucina's colours: a wall of portrait panels; the chosen one opens in colour.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaTeamGroupe({ defaultLang = "fr", style }: { defaultLang?: Lang; style?: React.CSSProperties }) {
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    useSiteLang(setLang)
    const first = Math.max(0, TEAM.findIndex((m) => m.photo))
    const [on, setOn] = React.useState(first)
    const t = T[lang]
    const en = lang === "en"
    const teams = Array.from(new Set(TEAM.map((m) => m.t)))
    const tl = (x: string) => (en ? TEAM_EN[x] || x : x)

    // The page's own FR/EN switch stores the choice in localStorage; re-read it after any click so this section follows.
    React.useEffect(() => {
        if (isCanvas) return
        const read = () => {
            try {
                const s = window.localStorage.getItem("mosa-lang")
                if (s === "fr" || s === "en") setLang(s)
            } catch (e) {}
        }
        read()
        const onClick = () => window.setTimeout(read, 0)
        document.addEventListener("click", onClick, true)
        window.addEventListener("storage", read)
        return () => {
            document.removeEventListener("click", onClick, true)
            window.removeEventListener("storage", read)
        }
    }, [isCanvas])

    return (
        <section className="mtq" style={style} id="equipe-groupe" aria-labelledby="mtq-h" lang={lang}>
            <style dangerouslySetInnerHTML={{ __html: css.join("\n") }} />
            <div className="mtq-in">
                <div className="mtq-hd">
                    <h2 id="mtq-h">{t.h}</h2>
                    <p>{t.lead}</p>
                </div>
                <div className="mtq-row" role="list">
                    {TEAM.map((m, i) => {
                        const r = en && EN[m.n] ? EN[m.n][0] : m.r
                        const d = en && EN[m.n] ? EN[m.n][1] : m.d
                        return (
                            <div
                                key={m.n}
                                role="listitem"
                                className="mtq-pn"
                                data-on={on === i}
                                tabIndex={0}
                                aria-expanded={on === i}
                                aria-label={m.n + ", " + r}
                                onPointerEnter={(e) => {
                                    if (e.pointerType === "mouse") setOn(i)
                                }}
                                onClick={() => setOn(i)}
                                onFocus={() => setOn(i)}
                            >
                                {m.photo ? (
                                    <img src={m.photo} alt={t.portrait + m.n} loading="lazy" decoding="async" />
                                ) : (
                                    <div className="mtq-ini" aria-hidden="true">
                                        {m.n.slice(0, 1)}
                                    </div>
                                )}
                                <div className="mtq-v" aria-hidden="true">
                                    {m.n}
                                    <small>{tl(m.t)}</small>
                                </div>
                                <div className="mtq-info">
                                    <small>{tl(m.t)}</small>
                                    <b>{m.n}</b>
                                    <span>{r}</span>
                                    <p>{d}</p>
                                    {m.li ? (
                                        <a className="mtq-li" href={m.li} target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>
                                            LinkedIn ↗
                                        </a>
                                    ) : null}
                                    {m.tags && m.tags.length ? (
                                        <div className="mtq-tags">
                                            {m.tags.map((x) => (
                                                <em key={x}>{en ? TAG_EN[x] || x : x}</em>
                                            ))}
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        )
                    })}
                </div>
                <p className="mtq-leg">
                    {teams.map((x) => (
                        <span key={x}>
                            <b>{tl(x)}</b> · {TEAM.filter((m) => m.t === x).length}
                        </span>
                    ))}
                </p>
            </div>
        </section>
    )
}

addPropertyControls(MosaTeamGroupe, {
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
})
