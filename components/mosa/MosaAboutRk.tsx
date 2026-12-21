import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { type Lang, readLang, useSiteLang } from "@/lib/lang"
import { RK_BASE } from "./rkBase"
import MosaTeamWall from "./MosaTeamWall.tsx"

// The À propos page, in the Services look (Inter, #F0F0F7 / #111219 / #2E3BFF).
// The site's top bar comes from the layout. Texts, team and commitments are
// those of the previous À propos page.

const U = (id: string, w = 1400) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w

const HERO_IMG = "https://images.unsplash.com/photo-1772567732969-c1506edf80a0?auto=format&fit=crop&q=80&w=2400"
const CRAFT_IMGS = [U("1547609434-b732edfee020", 1400), U("1765766601532-90e9b96320c8", 900)]

const VALUES: { img: string; fr: string[]; en: string[] }[] = [
    { img: U("1701422052139-e72ee5e67249", 900), fr: ["Le vrai sur-mesure", "Chaque meuble est dessiné pour votre pièce, ses dimensions et vos usages."], en: ["True bespoke", "Every piece is drawn for your room, its dimensions and your habits."] },
    { img: U("1762304817469-1d6c808324ee", 900), fr: ["Des matières qu’on touche", "Noyer, marbre, laiton : vous voyez et touchez chaque matière au showroom avant de décider."], en: ["Materials you touch", "Walnut, marble, brass: you see and touch every material in the showroom before deciding."] },
    { img: U("1609347744403-2306e8a9ae27", 900), fr: ["Un seul interlocuteur", "Votre conseiller dédié suit le projet du relevé des cotes jusqu’à la réception."], en: ["One single contact", "Your dedicated advisor follows the project from measurements to handover."] },
    { img: U("1772475385442-9e2c59cab288", 900), fr: ["Le geste juste", "Notre équipe travaille à la main, dans votre pièce, et ajuste chaque porte au millimètre sur vos murs."], en: ["The right gesture", "Our team works by hand, in your room, and adjusts every door to the millimetre on your walls."] },
]

const T = {
    fr: {
        aria: "À propos de Mosa Cucina",
        heroLab: "À propos — Mosa Cucina",
        h1: ["Nous dessinons", "des intérieurs", "qui vous ressemblent."],
        lead: "Mosa Cucina dessine des cuisines, des dressings et du mobilier sur mesure, puis les réalise à la main, chez vous. Une société du groupe TAM — Ton Avenir au Maroc.",
        start: "Démarrer un projet",
        seeWork: "Voir les réalisations",
        heroAlt: "Cuisine sur mesure posée chez un client",
        manEye: "Ce que nous croyons",
        manTitle: "Une cuisine se dessine autour de vos gestes, de votre pièce et de vos envies.",
        manLead: "Chez Mosa Cucina, le même conseiller vous suit de la première esquisse à la pose, et notre équipe réalise chaque meuble à la main, sur place, chez vous.",
        facts: [
            ["Casablanca", "Notre showroom, où l’on touche les matières"],
            ["6–8 semaines", "Du devis signé à la pose"],
            ["10 ans", "De garantie sur la structure et les mécanismes"],
            ["3 métiers", "Cuisines, dressings et mobilier, une seule équipe"],
        ],
        vEye: "Ce qui nous guide",
        vTitle: ["Quatre engagements,", "sur chaque projet."],
        aEye: "Le savoir-faire",
        aTitle: ["Fait main,", "chez vous."],
        aText: "Notre équipe vient chez vous et réalise chaque meuble sur place, à la main, d’après le plan dessiné avec vous ou avec votre architecte. Chaque élément suit vos murs, vos angles et votre lumière. La maison reste protégée pendant le travail, et nous laissons la pièce propre.",
        aList: [
            "Matières choisies avec vous au showroom",
            "Réalisé sur place, d’après le plan validé",
            "10 ans de garantie sur la structure et les mécanismes",
        ],
        craftAlt: ["Meuble réalisé sur mesure, détail de façade", "Cuisine posée à Anfa, Casablanca"],
        tEye: "Notre équipe",
        tTitle: ["Les personnes", "derrière votre projet."],
        tLead: "Du premier message à la pose, voici qui vous accompagne : les visages de Mosa Cucina et du groupe TAM.",
        cEye: "Votre projet",
        cTitle: ["Tout commence", "par une", "conversation."],
        cLead: "Une pièce, une maison, un plan d’architecte. Dites-nous où vous en êtes : nous revenons vers vous avec les bonnes questions.",
        cStart: "Démarrer un projet",
        cWa: "Écrire sur WhatsApp",
        waHello: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
        cFoot: ["Mosa Cucina — Cuisines et mobilier sur mesure, faits main chez vous", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Retour en haut",
    },
    en: {
        aria: "About Mosa Cucina",
        heroLab: "About — Mosa Cucina",
        h1: ["We draw interiors", "that look", "like you."],
        lead: "Mosa Cucina draws bespoke kitchens, wardrobes and furniture, then builds them by hand, in your home. A TAM group company — Ton Avenir au Maroc.",
        start: "Start a project",
        seeWork: "See the work",
        heroAlt: "Bespoke kitchen installed in a client’s home",
        manEye: "What we believe",
        manTitle: "A kitchen is drawn around your gestures, your room and your wishes.",
        manLead: "At Mosa Cucina, the same advisor follows you from the first sketch to the install, and our team builds every piece by hand, on site, in your home.",
        facts: [
            ["Casablanca", "Our showroom, where materials are touched"],
            ["6–8 weeks", "From signed quote to installation"],
            ["10 years", "Warranty on the structure and hardware"],
            ["3 crafts", "Kitchens, wardrobes and furniture, one team"],
        ],
        vEye: "What guides us",
        vTitle: ["Four commitments,", "on every project."],
        aEye: "Craftsmanship",
        aTitle: ["Handmade,", "in your home."],
        aText: "Our team comes to you and builds every piece on site, by hand, from the plan drawn with you or your architect. Every element follows your walls, your angles and your light. The home stays protected while we work, and we leave the room clean.",
        aList: [
            "Materials chosen with you in the showroom",
            "Built on site, from the approved plan",
            "10-year warranty on structure and hardware",
        ],
        craftAlt: ["Bespoke piece, front detail", "Kitchen installed in Anfa, Casablanca"],
        tEye: "Our team",
        tTitle: ["The people", "behind your project."],
        tLead: "From the first message to the install, here is who stands beside you: the faces of Mosa Cucina and the TAM group.",
        cEye: "Your project",
        cTitle: ["It all starts", "with a", "conversation."],
        cLead: "A room, a house, an architect’s plan. Tell us where you are: we come back with the right questions.",
        cStart: "Start a project",
        cWa: "Message on WhatsApp",
        waHello: "Hello Mosa Cucina, I would like to talk about a project.",
        cFoot: ["Mosa Cucina — Kitchens and bespoke furniture, handmade in your home", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Back to top",
    },
}

const CSS = String.raw`
.rka .rk-sec-head h2{font-size:clamp(34px,5.6cqw,92px)}

/* hero */
.rka-hero{padding:calc(var(--site-bar-h) + clamp(28px,4cqw,64px)) 0 clamp(56px,7cqw,110px)}
.rka-hero h1{font-size:clamp(40px,7cqw,120px);margin-top:clamp(18px,2.4cqw,36px)}
.rka-sub{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:clamp(20px,4cqw,80px);align-items:end;margin-top:clamp(24px,3.4cqw,56px)}
.rka-lead{font-size:clamp(14px,1.25cqw,18px);line-height:1.65;color:var(--mut);max-width:52ch;text-wrap:pretty}
.rka-acts{display:flex;gap:12px;flex-wrap:wrap;justify-content:flex-end}
.rka-wide{margin-top:clamp(36px,5cqw,80px);border-radius:clamp(14px,1.6cqw,26px);overflow:hidden;aspect-ratio:21/9;background:#E4E4EE}
.rka-wide img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--e)}
.rka-wide:hover img{transform:scale(1.03)}

/* belief */
.rka-belief{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,.7fr);gap:clamp(24px,5cqw,90px);align-items:end;margin-top:clamp(16px,2cqw,32px)}
.rka-statement{font-size:clamp(28px,4.2cqw,68px);font-weight:500;letter-spacing:-.03em;line-height:1.08;text-wrap:balance}
.rka-belief p.side{font-size:clamp(13px,1.15cqw,17px);line-height:1.7;color:var(--mut);max-width:40ch}
.rka-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(16px,2.4cqw,36px);margin-top:clamp(48px,6cqw,96px);border-top:1px solid var(--line)}
.rka-facts>div{padding-top:clamp(18px,2cqw,28px)}
.rka-facts b{display:block;font-size:clamp(22px,2.6cqw,40px);font-weight:500;letter-spacing:-.03em;line-height:1.1}
.rka-facts span{display:block;margin-top:8px;font-size:clamp(12px,1cqw,15px);line-height:1.5;color:var(--mut);max-width:26ch}

/* commitments */
.rka-vals{list-style:none;border-top:1px solid var(--line)}
.rka-val{display:grid;grid-template-columns:clamp(40px,6cqw,96px) minmax(0,1fr) clamp(120px,14cqw,220px);gap:clamp(16px,3cqw,56px);align-items:center;padding:clamp(22px,3cqw,44px) 0;border-bottom:1px solid var(--line)}
.rka-val .no{font-size:clamp(10px,.85cqw,13px);letter-spacing:.24cqw;color:var(--accent);font-weight:600;align-self:start;padding-top:.8cqw}
.rka-val h3{font-size:clamp(22px,2.6cqw,42px);font-weight:500;letter-spacing:-.025em;line-height:1.1;margin-bottom:.7cqw}
.rka-val p{font-size:clamp(13px,1.1cqw,16px);line-height:1.7;color:var(--mut);max-width:58ch}
.rka-val .ph{aspect-ratio:4/3;border-radius:clamp(10px,1.2cqw,16px);overflow:hidden;background:#E4E4EE}
.rka-val .ph img{width:100%;height:100%;object-fit:cover;transition:transform .9s var(--e)}
.rka-val:hover .ph img{transform:scale(1.03)}

/* craft */
.rka-craft{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,6cqw,110px);align-items:center}
.rka-pair{position:relative;padding:0 14% 12% 0}
.rka-pair .a{border-radius:clamp(14px,1.6cqw,26px);overflow:hidden;aspect-ratio:4/5;background:#E4E4EE}
.rka-pair .b{position:absolute;right:0;bottom:0;width:46%;aspect-ratio:1/1;border-radius:clamp(12px,1.4cqw,22px);overflow:hidden;background:#E4E4EE;border:clamp(4px,.6cqw,8px) solid var(--bg)}
.rka-pair img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--e)}
.rka-pair .a:hover img,.rka-pair .b:hover img{transform:scale(1.03)}
.rka-craft h2{font-size:clamp(34px,5.6cqw,92px);margin:clamp(16px,2cqw,32px) 0 clamp(18px,2.2cqw,32px)}
.rka-craft>div>p{font-size:clamp(14px,1.2cqw,17px);line-height:1.75;color:var(--mut);max-width:52ch}
.rka-points{list-style:none;display:flex;flex-direction:column;gap:clamp(10px,1cqw,14px);margin-top:clamp(22px,2.6cqw,40px);padding-top:clamp(18px,2cqw,28px);border-top:1px solid var(--line)}
.rka-points li{display:flex;gap:14px;align-items:baseline;font-size:clamp(13px,1.1cqw,16px);line-height:1.55}
.rka-points li::before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:var(--accent);transform:translateY(-1px)}

/* team: the portrait wall sits on the ink ground */
.rka-teamsec{background:var(--ink);color:var(--bg)}
.rka-teamsec h2{color:#F5F5FA}
.rka-teamsec .rk-sec-side{color:var(--mut2)}
.rka-teamsec :focus-visible{outline-color:#8FA0FF}

.rk :focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.rk-contact :focus-visible{outline-color:#8FA0FF}

@media (max-width:1100px){.rka-facts{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:900px){
.rka-sub,.rka-belief,.rka-craft{grid-template-columns:1fr}
.rka-acts{justify-content:flex-start}
.rka-wide{aspect-ratio:4/3}
.rk-sec-head{flex-direction:column;align-items:flex-start}
.rka-val{grid-template-columns:auto minmax(0,1fr)}
.rka-val .ph{grid-column:1/-1;max-width:360px}
}
@media (max-width:600px){
.rka-acts .rk-btn,.rk-contact-acts .rk-btn{flex:1 1 100%;justify-content:center}
}
@media (prefers-reduced-motion:reduce){
.rk-line>span,.rk-rv,.rka-wide img,.rka-val .ph img,.rka-pair img{transition:none!important}
.rk-line>span,.rk-rv{transform:none!important;opacity:1!important}
}
`

function Reveal(props: { children: React.ReactNode; delay?: number; className?: string }) {
    const ref = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(
            (es) => {
                es.forEach((e) => {
                    if (e.isIntersecting) {
                        el.classList.add("rk-in")
                        io.disconnect()
                    }
                })
            },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])
    return (
        <div ref={ref} className={"rk-rv " + (props.className || "")} style={{ transitionDelay: (props.delay || 0) + "ms" }}>
            {props.children}
        </div>
    )
}

function Lines(props: { lines: string[] }) {
    return (
        <span>
            {props.lines.map((l, i) => (
                <span className="rk-line" key={i}>
                    <span>{l}</span>
                </span>
            ))}
        </span>
    )
}

function Label(props: { n: string; text: string; inv?: boolean }) {
    return (
        <span className={"rk-lab" + (props.inv ? " rk-lab--inv" : "")}>
            <i>{props.n}</i> / {props.text}
        </span>
    )
}

function SecHead(props: { n: string; eye: string; title: string[]; side?: string; inv?: boolean }) {
    return (
        <>
            <Reveal>
                <Label n={props.n} text={props.eye} inv={props.inv} />
            </Reveal>
            <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                <Reveal delay={80}>
                    <h2 className="rk-disp">
                        <Lines lines={props.title} />
                    </h2>
                </Reveal>
                {props.side ? (
                    <Reveal delay={160} className="rk-sec-side">
                        {props.side}
                    </Reveal>
                ) : null}
            </div>
        </>
    )
}

export default function MosaAboutRk(props: { defaultLang?: Lang; whatsapp?: string }) {
    const defaultLang: Lang = props.defaultLang === "en" ? "en" : "fr"
    const wa = (props.whatsapp || "212662585897").replace(/[^0-9]/g, "")
    const [lang, setLang] = React.useState<Lang>(defaultLang)
    useSiteLang(setLang)
    React.useEffect(() => setLang(readLang(defaultLang)), [defaultLang])
    const t = T[lang]
    const waHello = "https://wa.me/" + wa + "?text=" + encodeURIComponent(t.waHello)
    const toTop = (e: React.MouseEvent) => {
        e.preventDefault()
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
    }

    return (
        <div className="rk rka" lang={lang} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: RK_BASE + CSS }} />
            <main>
                {/* 01 hero */}
                <section className="rka-hero">
                    <div className="rk-wrap">
                        <Reveal>
                            <Label n="01" text={t.heroLab} />
                            <h1 className="rk-disp rk-echo" data-echo={t.h1.join("\n")}>
                                <Lines lines={t.h1} />
                            </h1>
                        </Reveal>
                        <div className="rka-sub">
                            <Reveal delay={140}>
                                <p className="rka-lead">{t.lead}</p>
                            </Reveal>
                            <Reveal delay={220} className="rka-acts">
                                <a className="rk-btn" href={ROUTES.contact}>
                                    {t.start} <span aria-hidden="true">→</span>
                                </a>
                                <a className="rk-btn rk-btn--ghost" href={ROUTES.realisations}>
                                    {t.seeWork}
                                </a>
                            </Reveal>
                        </div>
                        <div className="rka-wide">
                            <img src={HERO_IMG} alt={t.heroAlt} fetchPriority="high" />
                        </div>
                    </div>
                </section>

                {/* 02 belief */}
                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <Reveal>
                            <Label n="02" text={t.manEye} />
                        </Reveal>
                        <div className="rka-belief">
                            <Reveal delay={80}>
                                <p className="rka-statement">{t.manTitle}</p>
                            </Reveal>
                            <Reveal delay={160}>
                                <p className="side">{t.manLead}</p>
                            </Reveal>
                        </div>
                        <div className="rka-facts">
                            {t.facts.map(([b, s]) => (
                                <div key={b}>
                                    <b>{b}</b>
                                    <span>{s}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 03 commitments */}
                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <SecHead n="03" eye={t.vEye} title={t.vTitle} />
                        <ol className="rka-vals">
                            {VALUES.map((v, i) => {
                                const x = v[lang]
                                return (
                                    <li className="rka-val" key={i}>
                                        <span className="no">{String(i + 1).padStart(2, "0")}</span>
                                        <div>
                                            <h3>{x[0]}</h3>
                                            <p>{x[1]}</p>
                                        </div>
                                        <div className="ph">
                                            <img src={v.img} alt="" loading="lazy" />
                                        </div>
                                    </li>
                                )
                            })}
                        </ol>
                    </div>
                </section>

                {/* 04 craft */}
                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap rka-craft">
                        <div className="rka-pair">
                            <div className="a">
                                <img src={CRAFT_IMGS[0]} alt={t.craftAlt[0]} loading="lazy" />
                            </div>
                            <div className="b">
                                <img src={CRAFT_IMGS[1]} alt={t.craftAlt[1]} loading="lazy" />
                            </div>
                        </div>
                        <div>
                            <Reveal>
                                <Label n="04" text={t.aEye} />
                            </Reveal>
                            <Reveal delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.aTitle} />
                                </h2>
                            </Reveal>
                            <p>{t.aText}</p>
                            <ul className="rka-points">
                                {t.aList.map((li) => (
                                    <li key={li}>{li}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* 05 team */}
                <section className="rk-sec rka-teamsec">
                    <div className="rk-wrap">
                        <SecHead n="05" eye={t.tEye} title={t.tTitle} side={t.tLead} inv />
                        <MosaTeamWall lang={lang} />
                    </div>
                </section>

                {/* 06 closing */}
                <section className="rk-contact" style={{ paddingTop: "clamp(70px,10cqw,160px)", paddingBottom: "clamp(40px,5cqw,80px)" }}>
                    <div className="rk-wrap" style={{ position: "relative" }}>
                        <Reveal>
                            <Label n="06" text={t.cEye} inv />
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)", marginBottom: 0 }}>
                            <Reveal delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.cTitle} />
                                </h2>
                            </Reveal>
                            <Reveal delay={160} className="rk-sec-side">
                                {t.cLead}
                            </Reveal>
                        </div>
                        <div className="rk-contact-acts">
                            <a className="rk-btn rk-btn--w" href={ROUTES.contact}>
                                {t.cStart} <span aria-hidden="true">→</span>
                            </a>
                            <a className="rk-btn rk-btn--inv" href={waHello} target="_blank" rel="noreferrer">
                                {t.cWa} <span aria-hidden="true">↗</span>
                            </a>
                        </div>
                        <div className="rk-foot">
                            <span>{t.cFoot[0]}</span>
                            <span>{t.cFoot[1]}</span>
                            <span>
                                {t.cLegal} ·{" "}
                                <a href="#" onClick={toTop}>
                                    {t.cTop} ↑
                                </a>
                            </span>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}
