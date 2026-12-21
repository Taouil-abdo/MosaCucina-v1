import * as React from "react"
import { ROUTES } from "@/lib/routes"

const WA =
    "https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20je%20souhaite%20parler%20d'un%20projet."
const IG = "https://www.instagram.com/mosa.cucina/"
const B = "https://images.unsplash.com/photo-"
const chips = [
    {
        name: "Noyer",
        bg:
            "url(" +
            B +
            "1611600700192-d87eaeed4f81?auto=format&fit=crop&q=70&w=600) center/cover",
    },
    {
        name: "Marbre",
        bg:
            "url(" +
            B +
            "1762304817469-1d6c808324ee?auto=format&fit=crop&q=70&w=600) center/cover",
    },
    {
        name: "Laiton",
        bg:
            "url(" +
            B +
            "1645743754938-98b77f7524bd?auto=format&fit=crop&q=70&w=600) center/cover",
    },
    { name: "Olive", bg: "#4B5B30" }, // material colours, kept
    { name: "Graphite", bg: "#3A3B3D" },
]
const cols: [string, [string, string][]][] = [
    [
        "Votre projet",
        [
            ["Studio 3D", ROUTES.studio],
            ["Mon espace", ROUTES.space],
            ["Décrire mon projet", ROUTES.contact],
            ["Support", ROUTES.support],
        ],
    ],
    [
        "Nos métiers",
        [
            ["Services", ROUTES.services],
            ["Cuisines", ROUTES.services + "#cuisines"],
            ["Dressings", ROUTES.services + "#dressings"],
            ["Ameublement", ROUTES.services + "#mobilier"],
        ],
    ],
    [
        "À découvrir",
        [
            ["Accueil", ROUTES.home],
            ["Réalisations", ROUTES.realisations],
            ["À propos", ROUTES.about],
        ],
    ],
    [
        "Nous écrire",
        [
            ["WhatsApp · +212 6 62 58 58 97", WA],
            ["Instagram · @mosa.cucina", IG],
        ],
    ],
]

/**
 * Footer as the last sheet of the set: a statement, the monogram as a seal, the sections, and the sample strip.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function MosaFooter({ style }: { style?: React.CSSProperties }) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [seen, setSeen] = React.useState(false)
    React.useEffect(() => {
        // Site pages load ahead of the click, so moving between them feels instant.
        try {
            if (document.querySelector("script[data-mosa-spec]")) return
            const S: any = HTMLScriptElement
            if (!S.supports || !S.supports("speculationrules")) return
            const s = document.createElement("script")
            s.type = "speculationrules"
            s.setAttribute("data-mosa-spec", "")
            s.textContent = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: ROUTES.studio + "*" } }] }, eagerness: "moderate" }], prefetch: [{ where: { href_matches: ROUTES.studio + "*" }, eagerness: "moderate" }] })
            document.head.appendChild(s)
        } catch (e) {}
    }, [])
    React.useEffect(() => {
        const el = ref.current
        if (!el) {
            setSeen(true)
            return
        }
        const check = () => {
            const r = el.getBoundingClientRect()
            if (r.top < window.innerHeight * 0.85 && r.bottom > 0) {
                setSeen(true)
                window.removeEventListener("scroll", check)
            }
        }
        check()
        window.addEventListener("scroll", check, { passive: true })
        return () => window.removeEventListener("scroll", check)
    }, [])
    const top = (e: React.MouseEvent) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: "smooth" })
    }
    return (
        <footer className="mf2" style={style} ref={ref} data-seen={seen}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <div className="mf2-strip" aria-label="Exemples de finitions">
                {chips.map((c, i) => (
                    <div
                        key={c.name}
                        className="mf2-chip"
                        style={{ ["--i" as any]: i }}
                    >
                        <span className="mf2-sw" style={{ background: c.bg }} />
                        <span className="mf2-cn">{c.name}</span>
                    </div>
                ))}
            </div>
            <div className="mf2-in">
                <div className="mf2-hero">
                    <div className="mf2-say">
                        <p className="mf2-h">
                            Tout commence par une conversation.
                        </p>
                        <div className="mf2-act">
                            <a
                                className="mf2-btn"
                                href={WA}
                                target="_blank"
                                rel="noopener"
                            >
                                Écrire à un conseiller
                            </a>
                            <span className="mf2-note">
                                En français ou en darija.
                            </span>
                        </div>
                    </div>
                    <a
                        className="mf2-seal"
                        href={ROUTES.home}
                        onClick={top}
                        aria-label="Revenir en haut de la page"
                    >
                        <span className="mf2-m" aria-hidden="true">
                            <span className="mf2-mi">MC</span>
                        </span>
                        <span className="mf2-up">Revenir en haut</span>
                    </a>
                </div>
                <div className="mf2-cols">
                    {cols.map(([h, items]) => (
                        <div key={h} className="mf2-col">
                            <p className="mf2-ch">{h}</p>
                            <ul>
                                {items.map(([t, href]) => (
                                    <li key={t}>
                                        <a
                                            href={href}
                                            target={
                                                href.startsWith("http")
                                                    ? "_blank"
                                                    : undefined
                                            }
                                            rel={
                                                href.startsWith("http")
                                                    ? "noopener"
                                                    : undefined
                                            }
                                        >
                                            {t}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div className="mf2-col">
                        <p className="mf2-ch">Le groupe</p>
                        <p className="mf2-tam">
                            Mosa Cucina est une société du groupe TAM — Ton
                            Avenir au Maroc.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mf2-legal">
                <span>© 2026 Mosa Cucina</span>
                <div className="mf2-legal-links"><a href={ROUTES.privacy}>Confidentialité</a><a href={ROUTES.legal}>Mentions légales</a><a href={ROUTES.cookies}>Cookies</a></div>
            </div>
        </footer>
    )
}

const ease = "cubic-bezier(.23,1,.32,1)"
const css = [
    "@view-transition{navigation:auto}",
    "::view-transition-old(root){animation:.22s ease-out both mosa-vt-out}",
    "::view-transition-new(root){animation:.42s cubic-bezier(.23,1,.32,1) both mosa-vt-in}",
    "@keyframes mosa-vt-out{to{opacity:0}}",
    "@keyframes mosa-vt-in{from{opacity:0}}",
    "@media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none !important}}",
    ".mf2{box-sizing:border-box;width:100%;background:#F0F0F7;color:#111219;font-family:'Inter',Helvetica,sans-serif;container-type:inline-size;overflow:hidden}",
    ".mf2 *{box-sizing:border-box}.mf2 p{margin:0}.mf2 ul{list-style:none;margin:0;padding:0}",
    ".mf2-in{max-width:1360px;margin:0 auto;padding:64px 40px 40px}",
    ".mf2-hero{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);align-items:end;gap:40px;padding-bottom:48px}",
    ".mf2-h{font:500 64px/1.04 'Inter',Helvetica,sans-serif;letter-spacing:-.03em;max-width:16ch;text-wrap:balance;opacity:0;transform:translateY(24px);transition:opacity .9s " +
        ease +
        ",transform .9s " +
        ease +
        "}",
    ".mf2[data-seen=true] .mf2-h{opacity:1;transform:none}",
    ".mf2-act{display:flex;align-items:center;gap:24px;margin-top:28px;flex-wrap:wrap}",
    ".mf2-btn{display:inline-flex;align-items:center;height:56px;padding:0 28px;background:#111219;color:#FFFFFF;text-decoration:none;font:500 16px/1 'Inter',Helvetica,sans-serif;transition:background .2s ease,transform .14s " +
        ease +
        "}",
    ".mf2-btn:hover{background:#2E3BFF}.mf2-btn:active{transform:scale(.97)}",
    ".mf2-note{font-size:15px;color:#2E3BFF}",
    ".mf2-seal{justify-self:end;position:relative;display:block;text-decoration:none;color:#2E3BFF;line-height:.8}",
    ".mf2-m{display:flex;width:clamp(170px,16cqi,224px);aspect-ratio:3/4;padding:14px 14px 0;background:#F5F5FA;border-radius:999px 999px 0 0;clip-path:inset(100% 0 0 0);transition:clip-path 1.2s " +
        ease +
        " .1s}",
    ".mf2-mi{flex:1;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16%;background:#111219;border-radius:999px 999px 0 0;color:#F0F0F7;font:500 clamp(88px,8.4cqi,120px)/.8 'Inter',Helvetica,sans-serif;letter-spacing:-.04em;transform:translateY(24px);transition:transform 1.2s " +
        ease +
        " .25s,background-color .2s ease}",
    ".mf2[data-seen=true] .mf2-m{clip-path:inset(0 0 0 0)}.mf2[data-seen=true] .mf2-mi{transform:none}",
    ".mf2-up{position:absolute;right:0;bottom:-36px;font:500 15px 'Inter',Helvetica,sans-serif;color:#111219;opacity:0;transform:translateY(4px);transition:opacity .2s ease,transform .2s " +
        ease +
        "}",
    ".mf2-seal:hover .mf2-mi,.mf2-seal:focus-visible .mf2-mi{background:#111219}.mf2-seal:hover .mf2-up,.mf2-seal:focus-visible .mf2-up{opacity:1;transform:none}",
    ".mf2-cols{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:28px;padding-top:8px}",
    ".mf2-ch{font-size:15px;color:#2E3BFF;margin-bottom:14px!important}",
    ".mf2-col li{margin:0 0 8px}",
    ".mf2-col a{font:400 18px/1.5 'Inter',Helvetica,sans-serif;color:#111219;text-decoration:underline;text-decoration-color:transparent;text-underline-offset:5px;text-decoration-thickness:1px;transition:text-decoration-color .22s ease,color .18s ease}",
    ".mf2-col a:hover{color:#2E3BFF;text-decoration-color:#2E3BFF}",
    ".mf2-tam{font-size:18px;line-height:1.55;max-width:26ch}",
    ".mf2 a:focus-visible{outline:2px solid #2E3BFF;outline-offset:3px}",
    ".mf2-strip{display:grid;grid-template-columns:repeat(5,1fr);height:60px}",
    ".mf2-chip{position:relative;overflow:hidden}",
    ".mf2-sw{position:absolute;inset:0;transform:translateY(101%);transition:transform .9s " +
        ease +
        ";transition-delay:calc(var(--i) * 70ms)}",
    ".mf2[data-seen=true] .mf2-sw{transform:none}",
    ".mf2-chip:hover .mf2-sw{transform:translateY(-6px)!important;transition-delay:0s;transition-duration:.22s}",
    ".mf2-cn{position:absolute;left:20px;bottom:0;padding:6px 10px;background:#F0F0F7;font:500 15px 'Inter',Helvetica,sans-serif}",
    ".mf2-legal{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;max-width:1360px;margin:0 auto;padding:0 40px 24px;font-size:15px;color:#2E3BFF}.mf2-legal-links{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.mf2-legal-links a{color:inherit;text-decoration:none;font-size:12px}.mf2-legal-links a:hover{text-decoration:underline;text-underline-offset:4px}",
    "@container (max-width:860px){.mf2-in{padding:48px 24px 32px}.mf2-hero{grid-template-columns:1fr;padding-bottom:32px}.mf2-h{font-size:40px}.mf2-seal{justify-self:start}.mf2-m{width:160px}.mf2-cols{grid-template-columns:1fr 1fr}.mf2-legal{padding:0 24px 20px}}",
    "@container (max-width:520px){.mf2-seal{display:none}.mf2-in{padding:40px 20px 28px}.mf2-h{font-size:36px}.mf2-btn{width:100%;justify-content:center}.mf2-cols{grid-template-columns:1fr 1fr;gap:24px 16px}.mf2-strip{height:44px}.mf2-cn{display:none}.mf2-legal{flex-direction:column;padding:0 20px 20px}}",
    "@media (prefers-reduced-motion:reduce){.mf2 *{transition:none!important}.mf2-h,.mf2-mi{opacity:1;transform:none}.mf2-m{clip-path:none}.mf2-sw{transform:none}}",
].join("\n")
