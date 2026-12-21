import * as React from "react"

// Mosa Cucina's team as a wall of portrait panels: the TAM site's team section
// (components/tam/v2/T2Equipe.tsx) with Mosa's people and colours.
// Shared by the Home and À propos pages; the page gives the language and keeps its own heading.
// Only React is imported, so the same file works on the new site and in Framer.

type Lang = "fr" | "en"
type Member = {
    n: string
    photo?: string
    li?: string
    tags: string[]
    fr: [string, string, string]
    en: [string, string, string]
}

export const MOSA_TEAM: Member[] = [
    { n: "Youssef Mosa", tags: ["Mosa Cucina", "Groupe TAM"], fr: ["Direction", "Responsable de Mosa Cucina", "Suit chaque cuisine, chaque dressing, du premier croquis à la pose."], en: ["Management", "Head of Mosa Cucina", "Follows every kitchen and wardrobe, from the first sketch to the fitting."] },
    { n: "Hamza", tags: ["Mosa Cucina"], fr: ["Conseil", "Conseiller Mosa Cucina", "Vous aide à choisir la disposition, les façades et les finitions."], en: ["Advice", "Mosa Cucina advisor", "Helps you choose the layout, the fronts and the finishes."] },
    { n: "Hicham", photo: "https://framerusercontent.com/images/5I8tSadu0sw1ftJAZtbw4glWJEw.png", tags: ["Mosa Cucina", "Groupe TAM"], fr: ["Conseil", "Directeur commercial", "Reçoit votre premier message et vous oriente vers le bon conseiller."], en: ["Advice", "Sales director", "Reads your first message and puts you in touch with the right advisor."] },
    { n: "Mustapha Boualim", photo: "https://framerusercontent.com/images/jHnp6USEGIe6YxWHZ8E2rC7YjyQ.jpg", tags: ["Groupe TAM"], fr: ["Coulisses", "Commandes, chantiers et finances", "Gère les commandes auprès des fournisseurs et suit les chantiers et les finances du groupe TAM."], en: ["Behind the scenes", "Orders, sites and finance", "Handles orders with suppliers and follows the sites and the finances of the TAM group."] },
    { n: "Mohamed El Asri", tags: ["Groupe TAM"], fr: ["Coulisses", "Finance et validation", "Valide les devis et suit les factures."], en: ["Behind the scenes", "Finance and approval", "Approves quotes and follows the invoices."] },
    { n: "Abdelhakim Baalla", photo: "https://framerusercontent.com/images/DEdly7kaiXusS5ynSLvhQAZVzI.jpg", li: "https://www.linkedin.com/in/abdelhakimbaalla/", tags: ["Groupe TAM"], fr: ["Digital", "Tech lead et architecte des systèmes IA", "Dirige la technique du groupe et conçoit le système TAM et ses fonctions d’intelligence artificielle."], en: ["Digital", "Tech lead and AI systems architect", "Leads the group’s technology and designs the TAM system and its AI features."] },
    { n: "Ayman Elhamioui", photo: "https://framerusercontent.com/images/58DBu8aiLZ2nPWNrMfewfdAcbB4.jpg", li: "https://www.linkedin.com/in/ayman-elhamioui/", tags: ["Groupe TAM"], fr: ["Digital", "Développeur web et mobile", "Développe les applications web et mobiles du système TAM et les sites du groupe."], en: ["Digital", "Web and mobile developer", "Builds the web and mobile apps of the TAM system and the group’s websites."] },
    { n: "Abdellatif Taouil", photo: "https://framerusercontent.com/images/sERW5f4LSXyixBUXJ6pMmjMSvMA.webp", li: "https://www.linkedin.com/in/abdellatif-taouil/", tags: ["Groupe TAM"], fr: ["Digital", "Développeur web et mobile", "Développe les sites et les outils en ligne du groupe, dont celui de Mosa Cucina."], en: ["Digital", "Web and mobile developer", "Builds the group’s websites and online tools, including Mosa Cucina’s."] },
]

const TAG_EN: Record<string, string> = { "Groupe TAM": "TAM group" }
const WORDS = {
    fr: { portrait: "Portrait de ", li: "Profil LinkedIn de ", list: "L’équipe Mosa Cucina" },
    en: { portrait: "Portrait of ", li: "LinkedIn profile of ", list: "The Mosa Cucina team" },
}

// Each site's dark ground: the new site is ink and blue, the Framer pages ink and olive.
const PALETTES = {
    blue: { "--bg": "#111219", "--surface": "#1B1C26", "--stone": "#F0F0F7", "--mist": "#E2E2EB", "--accent": "#2E3BFF", "--soft": "#8FA0FF", "--muted": "#A2A3B0", "--ini": "#343546", "--body": "#2A2B36" },
    olive: { "--bg": "#1C2417", "--surface": "#263020", "--stone": "#EFEDE6", "--mist": "#E3DFD4", "--accent": "#4B5B30", "--soft": "#B9C49A", "--muted": "#A9B09A", "--ini": "#3E4B33", "--body": "#2E3527" }, // Framer olive look, kept: the Framer pages still use it
}

const initials = (n: string) =>
    n
        .split(" ")
        .filter((w) => w.length > 0)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")

// A host page may style every link and paragraph inside it (Framer’s À propos has .mc a and .mc p),
// so the wall’s link and paragraph rules repeat its class to win.
const css = [
    ".mtw{--e:cubic-bezier(.23,1,.32,1);--ih:34%;width:100%;container-type:inline-size;color:var(--stone);font-family:inherit;-webkit-font-smoothing:antialiased}",
    ".mtw *{box-sizing:border-box}",
    ".mtw-row{--rh:clamp(520px,48cqi,680px);display:flex;gap:6px;height:var(--rh);margin:0;padding:0;list-style:none}",
    ".mtw-pn{position:relative;flex:1 1 0;min-width:0;overflow:hidden;background:var(--surface);cursor:pointer;outline:none;transition:flex .7s var(--e)}",
    ".mtw-pn[data-on=true]{flex:0 0 calc(var(--rh) * .8);cursor:default}",
    ".mtw-pn:focus-visible{outline:2px solid var(--soft);outline-offset:3px}",
    ".mtw-pn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 14%;filter:grayscale(1) brightness(.72);transform:scale(1.04);transition:filter .7s var(--e),transform 1.2s var(--e)}",
    ".mtw-pn[data-on=true] img{filter:none;height:calc(100% - var(--ih));object-position:50% 16%;transform:scale(1.06);transform-origin:50% 30%}",
    ".mtw-ini{position:absolute;inset:0;display:grid;place-items:center;font-weight:600;font-size:clamp(40px,4cqi,64px);letter-spacing:-.05em;color:var(--ini);transition:font-size .6s var(--e)}",
    ".mtw-pn[data-on=true] .mtw-ini{bottom:var(--ih);font-size:clamp(80px,9cqi,150px)}",
    ".mtw-v{position:absolute;left:0;bottom:0;padding:18px 0;width:100%;display:flex;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-weight:600;font-size:18px;letter-spacing:.01em;color:var(--stone);white-space:nowrap;transition:opacity .35s var(--e)}",
    ".mtw-v small{font-weight:500;font-size:14px;color:var(--soft);margin-top:10px}",
    ".mtw-pn[data-on=true] .mtw-v{opacity:0}",
    ".mtw-info{position:absolute;left:0;right:0;bottom:0;padding:18px 22px 20px;min-height:var(--ih);display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;background:var(--stone);color:var(--bg);opacity:0;transform:translateY(16px);transition:opacity .3s var(--e),transform .45s var(--e);pointer-events:none}",
    ".mtw-pn[data-on=true] .mtw-info{opacity:1;transform:none;transition-delay:.25s;pointer-events:auto}",
    ".mtw-info small{display:inline-block;margin-bottom:10px;padding:4px 10px;background:var(--bg);color:var(--stone);font-weight:600;font-size:13px;letter-spacing:.02em}",
    ".mtw-info b{display:block;font-weight:700;font-size:clamp(26px,2.6cqi,40px);letter-spacing:-.03em;line-height:1}",
    ".mtw-info span{display:block;margin-top:6px;font-weight:600;font-size:16px;color:var(--accent)}",
    ".mtw .mtw-info p{margin:8px 0 0;font-size:15px;line-height:1.5;max-width:46ch;color:var(--body)}",
    ".mtw .mtw-info a.mtw-li{display:inline-flex;align-items:center;min-height:44px;margin-top:10px;padding:0 14px;background:var(--bg);color:var(--stone);font-weight:600;font-size:14px;text-decoration:none;transition:background-color .2s var(--e),transform .15s var(--e)}",
    "@media (hover:hover){.mtw .mtw-info a.mtw-li:hover{background:var(--accent)}}",
    ".mtw .mtw-info a.mtw-li:active{transform:scale(.97)}.mtw .mtw-info a.mtw-li:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
    ".mtw-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:12px}",
    ".mtw-tags em{font-style:normal;padding:4px 9px;background:var(--mist);font-size:13px;font-weight:600;color:var(--bg)}",
    ".mtw p.mtw-leg{display:flex;flex-wrap:wrap;gap:6px 18px;margin:20px 0 0;font-size:15px;color:var(--muted)}",
    ".mtw-leg b{color:var(--stone);font-weight:600}",
    "@container (max-width:800px){.mtw-row{flex-direction:column;height:auto}.mtw-pn{flex:none;height:76px;transition:height .6s var(--e)}.mtw-pn img{object-position:50% 30%}.mtw-pn[data-on=true]{flex:none;height:auto;min-height:360px}.mtw-pn[data-on=true] img{position:relative;display:block;height:auto;aspect-ratio:1/1.08;object-position:50% 18%;transform:none}.mtw-pn[data-on=true] .mtw-ini{position:relative;inset:auto;height:220px;bottom:auto}.mtw-pn[data-on=true] .mtw-info{position:relative;min-height:0}.mtw-v{writing-mode:horizontal-tb;transform:none;justify-content:flex-start;gap:10px;padding:0 18px;height:100%;align-items:center}.mtw-v small{margin:0}.mtw-pn:not([data-on=true]) .mtw-ini{font-size:28px;justify-content:end;padding-right:18px}}",
    "@media (prefers-reduced-motion:reduce){.mtw *{transition:none!important}}",
]

/**
 * Mosa Cucina's team as TAM's portrait wall. The chosen panel opens in colour.
 * The page gives the language (fr/en) and wraps the wall in its own dark section and heading.
 */
export default function MosaTeamWall({ lang = "fr", palette = "blue" }: { lang?: Lang; palette?: "blue" | "olive" }) {
    const first = Math.max(0, MOSA_TEAM.findIndex((m) => m.photo))
    const [on, setOn] = React.useState(first)
    const en = lang === "en"
    const w = WORDS[en ? "en" : "fr"]
    const depts: string[] = []
    MOSA_TEAM.forEach((m) => {
        const d = m[en ? "en" : "fr"][0]
        if (depts.indexOf(d) < 0) depts.push(d)
    })

    return (
        <div className="mtw" style={PALETTES[palette] as React.CSSProperties}>
            <style dangerouslySetInnerHTML={{ __html: css.join("\n") }} />
            <ul className="mtw-row" aria-label={w.list}>
                {MOSA_TEAM.map((m, i) => {
                    const x = m[en ? "en" : "fr"]
                    return (
                        <li
                            key={m.n}
                            className="mtw-pn"
                            data-on={on === i}
                            tabIndex={0}
                            aria-label={m.n + ", " + x[1]}
                            onPointerEnter={(e) => {
                                if (e.pointerType === "mouse") setOn(i)
                            }}
                            onClick={() => setOn(i)}
                            onFocus={() => setOn(i)}
                        >
                            {m.photo ? (
                                <img src={m.photo} alt={w.portrait + m.n} loading="lazy" decoding="async" />
                            ) : (
                                <div className="mtw-ini" aria-hidden="true">
                                    {initials(m.n)}
                                </div>
                            )}
                            <div className="mtw-v" aria-hidden="true">
                                {m.n}
                                <small>{x[0]}</small>
                            </div>
                            <div className="mtw-info">
                                <small>{x[0]}</small>
                                <b>{m.n}</b>
                                <span>{x[1]}</span>
                                <p>{x[2]}</p>
                                {m.li ? (
                                    <a className="mtw-li" href={m.li} target="_blank" rel="noopener" aria-label={w.li + m.n} onClick={(e) => e.stopPropagation()}>
                                        LinkedIn ↗
                                    </a>
                                ) : null}
                                <div className="mtw-tags">
                                    {m.tags.map((t) => (
                                        <em key={t}>{en ? TAG_EN[t] || t : t}</em>
                                    ))}
                                </div>
                            </div>
                        </li>
                    )
                })}
            </ul>
            <p className="mtw-leg">
                {depts.map((d) => (
                    <span key={d}>
                        <b>{d}</b> · {MOSA_TEAM.filter((m) => m[en ? "en" : "fr"][0] === d).length}
                    </span>
                ))}
            </p>
        </div>
    )
}
