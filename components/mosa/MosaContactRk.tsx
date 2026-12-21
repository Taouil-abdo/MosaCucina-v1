import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { type Lang, readLang, useSiteLang } from "@/lib/lang"
import { RK_BASE } from "./rkBase"

// The Contact page, in the Services look (Inter, #F0F0F7 / #111219 / #2E3BFF).
// The site's top bar comes from the layout. Texts are those of the previous
// Contact page; the form keeps its logic: it prepares a WhatsApp message the
// visitor re-reads and sends themself.

const U = (id: string, w = 1400) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w

const HERO_IMG = U("1663811397261-916af74a9363", 1600)
const OPT_IMGS = [U("1762304817469-1d6c808324ee", 1000), U("1659930087003-2d64e33181f7", 1000), U("1560562125-ab512e4d9d29", 1000)]

const CITIES = ["Agadir", "Casablanca", "Marrakech", "Rabat", "Tanger", "Autre"]
const CITIES_EN = ["Agadir", "Casablanca", "Marrakech", "Rabat", "Tangier", "Other"]

const MAIL = "bonjour@mosacucina.ma"
const PHONE = "+212 662 585 897"
const INSTA = "@mosa.cucina"

const T = {
    fr: {
        aria: "Contact Mosa Cucina",
        heroLab: "Contact — Mosa Cucina",
        h1: ["Parlons de", "votre projet."],
        lead: "Décrivez votre pièce, vos envies et le type d’aménagement souhaité. Le formulaire prépare un message WhatsApp que vous pouvez relire avant de l’envoyer.",
        start: "Écrire sur WhatsApp",
        meet: "Nous rencontrer",
        heroAlt: "Cuisine sombre avec îlot en marbre veiné",
        waHello: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
        fEye: "Votre projet",
        fTitle: ["Décrire", "mon projet."],
        fLead: "Quelques informations suffisent pour qu’un conseiller vous réponde avec les bonnes questions.",
        dEye: "Nous écrire directement",
        dTitle: ["Nous écrire", "directement."],
        dLead: "Le même numéro pour WhatsApp et les appels. Nous répondons en français ou en darija.",
        direct: [
            ["WhatsApp", PHONE],
            ["Appeler", PHONE],
            ["E-mail", MAIL],
            ["Suivre", INSTA],
        ],
        cities: ["Villes", "Casablanca · Marrakech · Rabat"],
        aEye: "Après votre message",
        aTitle: ["Ce qui se passe", "ensuite."],
        aLead: "Nous revenons vers vous avec les bonnes questions.",
        steps: [
            ["Nous lisons votre message", "Il arrive sur notre WhatsApp avec le type de projet, la ville et vos mots."],
            ["Un conseiller vous répond avec les bonnes questions", "Directement dans WhatsApp, en français ou en darija."],
            ["Visite et prise de mesures chez vous", "Un conseiller vient prendre les mesures chez vous, à l’heure qui vous convient."],
            ["Esquisse et devis", "Après le premier relevé, vous recevez un devis ferme, poste par poste : meubles, plans de travail, mécanismes et pose."],
        ],
        oTitle: "Venez voir, ou laissez-nous venir.",
        opt: [
            ["Visiter le showroom", "Touchez les marbres, les bois et les laitons avant de choisir.", "Prendre rendez-vous"],
            ["Mesures à domicile", "Un conseiller vient prendre les mesures chez vous, à l’heure qui vous convient.", "Demander une visite"],
            ["Voir les réalisations", "Cuisines, dressings et mobilier posés chez nos clients.", "Parcourir les projets"],
        ],
        qEye: "Questions",
        qTitle: ["Avant de", "nous écrire."],
        faq: [
            ["Comment se passe la réponse ?", "Votre message s’ouvre dans WhatsApp et reste à envoyer par vous. Un conseiller vous répond ensuite sur WhatsApp, en français ou en darija."],
            ["Dans quelles villes intervenez-vous ?", "Casablanca, Marrakech, Rabat et Tanger pour la prise de mesures et la pose. Le showroom est à Casablanca."],
            ["Venez-vous prendre les mesures chez moi ?", "Oui. Un conseiller vient prendre les mesures chez vous, à l’heure qui vous convient. Une première idée suffit pour commencer : les dimensions précises s’ajoutent au fil de l’échange."],
            ["Puis-je préparer mon projet dans le Studio 3D ?", "Oui. Le Studio 3D vous permet de dessiner une première implantation et d’explorer les meubles dans la pièce. C’est une esquisse de travail qui aide à expliquer vos choix avant de les affiner avec l’équipe."],
        ],
        cEye: "Encore un mot ?",
        cTitle: ["Tout commence", "par une", "conversation."],
        cLead: "Une pièce, une maison, un plan d’architecte. Dites-nous où vous en êtes : nous revenons vers vous avec les bonnes questions.",
        cStart: "Démarrer un projet",
        cWa: "Écrire sur WhatsApp",
        cFoot: ["Mosa Cucina — Cuisines et mobilier sur mesure, faits main chez vous", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Retour en haut",
    },
    en: {
        aria: "Contact Mosa Cucina",
        heroLab: "Contact — Mosa Cucina",
        h1: ["Let’s talk", "about your", "project."],
        lead: "Describe your room, your wishes and the layout you have in mind. The form prepares a WhatsApp message you can re-read before sending.",
        start: "Message on WhatsApp",
        meet: "Meet us",
        heroAlt: "Dark kitchen with a veined marble island",
        waHello: "Hello Mosa Cucina, I would like to talk about a project.",
        fEye: "Your project",
        fTitle: ["Describe", "my project."],
        fLead: "A few details are enough for an advisor to reply with the right questions.",
        dEye: "Write to us directly",
        dTitle: ["Write to us", "directly."],
        dLead: "The same number for WhatsApp and calls. We reply in French or Darija.",
        direct: [
            ["WhatsApp", PHONE],
            ["Call", PHONE],
            ["E-mail", MAIL],
            ["Follow", INSTA],
        ],
        cities: ["Cities", "Casablanca · Marrakech · Rabat"],
        aEye: "After your message",
        aTitle: ["What happens", "next."],
        aLead: "We come back to you with the right questions.",
        steps: [
            ["We read your message", "It reaches our WhatsApp with the type of project, the city and your words."],
            ["An advisor replies with the right questions", "Directly in WhatsApp, in French or Darija."],
            ["A visit and measurements at your home", "An advisor comes to measure at your place, at a time that suits you."],
            ["Sketch and quote", "After the first measurement, you receive a fixed quote, line by line: furniture, worktops, hardware and installation."],
        ],
        oTitle: "Come and see, or let us come to you.",
        opt: [
            ["Visit the showroom", "Touch the marbles, woods and brasses before choosing.", "Book a visit"],
            ["Measurements at home", "An advisor comes to measure at your place, at a time that suits you.", "Request a visit"],
            ["See the work", "Kitchens, wardrobes and furniture installed in our clients’ homes.", "Browse the projects"],
        ],
        qEye: "Questions",
        qTitle: ["Before you", "write to us."],
        faq: [
            ["How do you reply?", "Your message opens in WhatsApp and stays yours to send. An advisor then replies on WhatsApp, in French or Darija."],
            ["Which cities do you work in?", "Casablanca, Marrakech, Rabat and Tangier for measurements and installation. The showroom is in Casablanca."],
            ["Do you come to measure at my home?", "Yes. An advisor comes to measure at your place, at a time that suits you. A first idea is enough to start: exact dimensions are added as we talk."],
            ["Can I prepare my project in the 3D Studio?", "Yes. The 3D Studio lets you draw a first layout and explore the furniture in the room. It is a working sketch that helps explain your choices before refining them with the team."],
        ],
        cEye: "One last word?",
        cTitle: ["It all starts", "with a", "conversation."],
        cLead: "A room, a house, an architect’s plan. Tell us where you are: we come back with the right questions.",
        cStart: "Start a project",
        cWa: "Message on WhatsApp",
        cFoot: ["Mosa Cucina — Kitchens and bespoke furniture, handmade in your home", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Back to top",
    },
}

const CSS = String.raw`
/* hero */
.rkc-hero{padding:calc(var(--site-bar-h) + clamp(28px,4cqw,64px)) 0 clamp(56px,7cqw,110px)}
.rkc-hero-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(28px,5cqw,90px);align-items:end}
.rkc-hero h1{font-size:clamp(44px,6.4cqw,104px);margin:clamp(18px,2.4cqw,36px) 0 clamp(18px,2.4cqw,32px)}
.rkc-lead{font-size:clamp(14px,1.25cqw,18px);line-height:1.65;color:var(--mut);max-width:50ch;text-wrap:pretty}
.rkc-acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:clamp(24px,3cqw,44px)}
.rkc-hero-ph{position:relative;height:min(calc(100svh - var(--site-bar-h) - 140px),620px);min-height:360px;border-radius:clamp(14px,1.6cqw,26px);overflow:hidden;background:#E4E4EE}
.rkc-hero-ph img{width:100%;height:100%;object-fit:cover;transform:scale(1.06);transition:transform 1.6s var(--e)}
.rk-in .rkc-hero-ph img,.rkc-hero-ph:hover img{transform:scale(1)}

/* form */
.rkc-form{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(16px,2.2cqw,32px);align-items:start}
.rkc-card{display:grid;gap:clamp(18px,2cqw,26px);background:var(--card);border:1px solid var(--line);border-radius:clamp(14px,1.6cqw,24px);padding:clamp(20px,2.6cqw,40px)}
.rkc-flabel,.rkc-field>span{display:block;font-size:clamp(10px,.8cqw,12px);letter-spacing:.18em;text-transform:uppercase;color:var(--mut);font-weight:500}
.rkc-flabel{margin-bottom:12px}
.rkc-chips{display:flex;gap:8px;flex-wrap:wrap}
.rkc-chips button{height:44px;padding:0 20px;border-radius:999px;border:1px solid var(--line);font-size:15px;transition:border-color .2s,background-color .2s,color .2s}
.rkc-chips button:hover{border-color:var(--ink)}
.rkc-chips button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}
.rkc-chips button:active{transform:scale(.97)}
.rkc-field{display:grid;gap:9px}
.rkc-field input,.rkc-field select,.rkc-field textarea{width:100%;font:inherit;font-size:16px;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:13px 16px;outline:none;transition:border-color .2s,box-shadow .2s;-webkit-appearance:none;appearance:none}
.rkc-field select{padding-right:42px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' fill='none' stroke='%23111219' stroke-width='1.6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center}
.rkc-field textarea{resize:vertical;min-height:132px;line-height:1.55}
.rkc-field ::placeholder{color:var(--mut2)}
.rkc-field :is(input,select,textarea):hover{border-color:#C9CAD6}
.rkc-field :is(input,select,textarea):focus-visible{border-color:var(--ink);box-shadow:0 0 0 3px rgba(17,18,25,.12)}
.rkc-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.rkc-prev{position:sticky;top:calc(var(--site-bar-h) + 20px);background:var(--ink);color:var(--bg);border-radius:clamp(14px,1.6cqw,24px);padding:clamp(20px,2.6cqw,36px)}
.rkc-prev-head{display:flex;justify-content:space-between;gap:12px;font-size:clamp(10px,.8cqw,12px);letter-spacing:.18em;text-transform:uppercase;color:var(--mut2)}
.rkc-prev-head b{font-weight:500;color:#8FA0FF;letter-spacing:.08em}
.rkc-bubble{margin:18px 0 24px;min-height:150px;background:#1B1C26;border-radius:18px 18px 18px 4px;padding:18px 20px;font:inherit;font-size:15px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;color:#F5F5FA}
.rkc-prev .rk-btn{width:100%;justify-content:center}
.rkc-prev p{font-size:13px;line-height:1.6;color:var(--mut2);margin-top:16px}

/* direct */
.rkc-list{border-top:1px solid var(--line)}
.rkc-li{display:grid;grid-template-columns:clamp(40px,6cqw,96px) minmax(0,.6fr) minmax(0,1.6fr) clamp(40px,3.4cqw,48px);align-items:center;gap:clamp(12px,2cqw,32px);padding:clamp(18px,2.4cqw,36px) 0;border-bottom:1px solid var(--line);transition:padding .4s var(--e)}
a.rkc-li:hover{padding-left:1.2cqw}
.rkc-li .no{font-size:clamp(10px,.85cqw,13px);letter-spacing:.24cqw;color:var(--accent);font-weight:600}
.rkc-li .k{font-size:clamp(10px,.8cqw,12px);letter-spacing:.18em;text-transform:uppercase;color:var(--mut)}
.rkc-li .v{font-size:clamp(22px,3.4cqw,54px);font-weight:500;letter-spacing:-.03em;line-height:1.1;overflow-wrap:anywhere}
.rkc-li .go{width:clamp(40px,3.4cqw,48px);height:clamp(40px,3.4cqw,48px);border:1px solid var(--line);border-radius:50%;display:grid;place-items:center;transition:background-color .3s,border-color .3s,color .3s}
a.rkc-li:hover .go{background:var(--accent);border-color:var(--accent);color:#fff}
.rkc-li .go svg{width:16px;height:16px}

/* meeting options */
.rkc-meet{margin-top:clamp(56px,8cqw,130px)}
.rkc-meet h3{font-size:clamp(28px,4cqw,64px);font-weight:500;letter-spacing:-.03em;line-height:1.04;max-width:18ch;margin-bottom:clamp(24px,3.4cqw,52px)}
.rkc-opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2cqw,28px)}
.rkc-opt{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:clamp(14px,1.6cqw,22px);overflow:hidden;transition:transform .3s var(--e),box-shadow .3s var(--e)}
.rkc-opt:hover{transform:translateY(-2px);box-shadow:0 20px 44px rgba(17,18,25,.08)}
.rkc-opt .ph{aspect-ratio:4/3;overflow:hidden;background:#E4E4EE}
.rkc-opt img{width:100%;height:100%;object-fit:cover;transition:transform .9s var(--e)}
.rkc-opt:hover img{transform:scale(1.03)}
.rkc-opt-b{display:flex;flex-direction:column;gap:10px;flex:1;padding:clamp(18px,2cqw,28px)}
.rkc-opt h4{font-size:clamp(20px,1.7cqw,26px);font-weight:500;letter-spacing:-.02em}
.rkc-opt p{font-size:15px;line-height:1.6;color:var(--mut)}
.rkc-opt .lk{margin-top:auto;padding-top:12px;display:inline-flex;gap:10px;align-items:center;font-size:13px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;transition:color .25s,gap .3s var(--e)}
.rkc-opt:hover .lk{color:var(--accent);gap:14px}

.rk :focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.rk-contact :focus-visible{outline-color:#8FA0FF}

@media (max-width:900px){
.rkc-hero-grid,.rkc-form{grid-template-columns:1fr}
.rkc-hero-ph{height:auto;min-height:0;aspect-ratio:4/3}
.rkc-prev{position:static}
.rkc-opts{grid-template-columns:1fr}
.rk-sec-head{flex-direction:column;align-items:flex-start}
}
@media (max-width:700px){
.rkc-two{grid-template-columns:1fr}
.rkc-li{grid-template-columns:auto minmax(0,1fr) auto;row-gap:6px}
.rkc-li .no{grid-row:1;grid-column:1}
.rkc-li .k{grid-row:1;grid-column:2}
.rkc-li .go{grid-row:1/3;grid-column:3}
.rkc-li .v{grid-row:2;grid-column:1/3}
.rkc-acts .rk-btn,.rk-contact-acts .rk-btn{flex:1 1 100%;justify-content:center}
}
@media (prefers-reduced-motion:reduce){
.rk-line>span,.rk-rv,.rkc-hero-ph img,.rkc-opt,.rkc-opt img,.rkc-li{transition:none!important}
.rk-line>span,.rk-rv{transform:none!important;opacity:1!important}
}
`

function Reveal(props: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "span" }) {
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

const Arrow = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17 17 7M8 7h9v9" />
    </svg>
)

function ContactForm(props: { lang: Lang; wa: string }) {
    const fr = props.lang === "fr"
    const [kind, setKind] = React.useState(fr ? "Cuisine" : "Kitchen")
    const [name, setName] = React.useState("")
    const [city, setCity] = React.useState((fr ? CITIES : CITIES_EN)[1])
    const [budget, setBudget] = React.useState("")
    const [msg, setMsg] = React.useState("")
    const kinds = fr ? ["Cuisine", "Dressing", "Ameublement"] : ["Kitchen", "Wardrobe", "Furniture"]

    // When the language changes, keep the same choices in the other language.
    const prevLang = React.useRef(props.lang)
    React.useEffect(() => {
        if (prevLang.current === props.lang) return
        const from = props.lang === "fr" ? ["Kitchen", "Wardrobe", "Furniture"] : ["Cuisine", "Dressing", "Ameublement"]
        const fromCities = props.lang === "fr" ? CITIES_EN : CITIES
        setKind((k) => kinds[Math.max(0, from.indexOf(k))])
        setCity((c) => (fr ? CITIES : CITIES_EN)[Math.max(0, fromCities.indexOf(c))])
        prevLang.current = props.lang
    }, [props.lang])

    const lines = [fr ? "Bonjour Mosa Cucina," : "Hello Mosa Cucina,", (fr ? "Projet : " : "Project: ") + kind]
    if (name.trim()) lines.push((fr ? "Nom : " : "Name: ") + name.trim())
    lines.push((fr ? "Ville du projet : " : "Project city: ") + city)
    if (budget.trim()) lines.push((fr ? "Budget indicatif : " : "Indicative budget: ") + budget.trim())
    if (msg.trim()) lines.push(msg.trim())
    const text = lines.join("\n")
    const href = "https://wa.me/" + props.wa + "?text=" + encodeURIComponent(text)

    return (
        <div className="rkc-form">
            <form className="rkc-card" onSubmit={(e) => e.preventDefault()}>
                <div>
                    <span className="rkc-flabel">{fr ? "Votre projet" : "Your project"}</span>
                    <div className="rkc-chips" role="group" aria-label={fr ? "Type de projet" : "Project type"}>
                        {kinds.map((k) => (
                            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                                {k}
                            </button>
                        ))}
                    </div>
                </div>
                <label className="rkc-field">
                    <span>{fr ? "Nom et prénom" : "Name"}</span>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={fr ? "Votre nom" : "Your name"} autoComplete="name" />
                </label>
                <div className="rkc-two">
                    <label className="rkc-field">
                        <span>{fr ? "Pays de résidence" : "Country of residence"}</span>
                        <select defaultValue="Maroc">
                            <option>Maroc</option>
                            <option>France</option>
                            <option>Belgique</option>
                            <option>Suisse</option>
                            <option>Canada</option>
                            <option>{fr ? "Autre" : "Other"}</option>
                        </select>
                    </label>
                    <label className="rkc-field">
                        <span>{fr ? "Ville du projet" : "Project city"}</span>
                        <select value={city} onChange={(e) => setCity(e.target.value)}>
                            {(fr ? CITIES : CITIES_EN).map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
                <label className="rkc-field">
                    <span>{fr ? "Budget indicatif" : "Indicative budget"}</span>
                    <input type="text" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder={fr ? "Facultatif, en dirhams ou en euros" : "Optional, in dirhams or euros"} />
                </label>
                <label className="rkc-field">
                    <span>{fr ? "Quelques mots sur la pièce" : "A few words about the room"}</span>
                    <textarea rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={fr ? "Dimensions approximatives, style souhaité, délai…" : "Approximate dimensions, desired style, timeline…"} />
                </label>
            </form>
            <div className="rkc-prev" aria-live="polite">
                <div className="rkc-prev-head">
                    <span>{fr ? "Votre message" : "Your message"}</span>
                    <b>{PHONE}</b>
                </div>
                <pre className="rkc-bubble">{text}</pre>
                <a className="rk-btn rk-btn--w" href={href} target="_blank" rel="noreferrer">
                    {fr ? "Envoyer sur WhatsApp" : "Send on WhatsApp"} <span aria-hidden="true">↗</span>
                </a>
                <p>
                    {fr
                        ? "Le message s’ouvre dans WhatsApp, prêt à être envoyé. Rien ne part avant que vous appuyiez sur Envoyer."
                        : "The message opens in WhatsApp, ready to send. Nothing goes out until you press Send."}
                </p>
            </div>
        </div>
    )
}

export default function MosaContactRk(props: { defaultLang?: Lang; whatsapp?: string }) {
    const defaultLang: Lang = props.defaultLang === "en" ? "en" : "fr"
    const wa = (props.whatsapp || "212662585897").replace(/[^0-9]/g, "")
    const [lang, setLang] = React.useState<Lang>(defaultLang)
    const [openFaq, setOpenFaq] = React.useState(0)
    useSiteLang(setLang)
    React.useEffect(() => setLang(readLang(defaultLang)), [defaultLang])
    const t = T[lang]
    const waHello = "https://wa.me/" + wa + "?text=" + encodeURIComponent(t.waHello)
    const directHref = ["https://wa.me/" + wa, "tel:+" + wa, "mailto:" + MAIL, "https://www.instagram.com/mosa.cucina/"]
    const optHref = [waHello, waHello, ROUTES.realisations]
    const goTo = (id: string) => (e: React.MouseEvent) => {
        const el = document.getElementById(id)
        if (!el) return
        e.preventDefault()
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
    }

    return (
        <div className="rk" lang={lang} aria-label={t.aria} id="top">
            <style dangerouslySetInnerHTML={{ __html: RK_BASE + CSS }} />
            <main>
                {/* 01 hero */}
                <section className="rkc-hero">
                    <div className="rk-wrap rkc-hero-grid">
                        <div>
                            <Reveal>
                                <Label n="01" text={t.heroLab} />
                                <h1 className="rk-disp">
                                    <Lines lines={t.h1} />
                                </h1>
                            </Reveal>
                            <Reveal delay={120}>
                                <p className="rkc-lead">{t.lead}</p>
                                <div className="rkc-acts">
                                    <a className="rk-btn" href={waHello} target="_blank" rel="noreferrer">
                                        {t.start} <span aria-hidden="true">↗</span>
                                    </a>
                                    <a className="rk-btn rk-btn--ghost" href="#rencontrer" onClick={goTo("rencontrer")}>
                                        {t.meet} <span aria-hidden="true">↓</span>
                                    </a>
                                </div>
                            </Reveal>
                        </div>
                        <Reveal delay={200}>
                            <div className="rkc-hero-ph">
                                <img src={HERO_IMG} alt={t.heroAlt} fetchPriority="high" />
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* 02 form */}
                <section className="rk-sec" id="projet" style={{ paddingTop: 0, scrollMarginTop: "var(--site-bar-h)" }}>
                    <div className="rk-wrap">
                        <Reveal>
                            <Label n="02" text={t.fEye} />
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                            <Reveal delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.fTitle} />
                                </h2>
                            </Reveal>
                            <Reveal delay={160} className="rk-sec-side">
                                {t.fLead}
                            </Reveal>
                        </div>
                        <ContactForm lang={lang} wa={wa} />
                    </div>
                </section>

                {/* 03 direct */}
                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <Reveal>
                            <Label n="03" text={t.dEye} />
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                            <Reveal delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.dTitle} />
                                </h2>
                            </Reveal>
                            <Reveal delay={160} className="rk-sec-side">
                                {t.dLead}
                            </Reveal>
                        </div>
                        <div className="rkc-list">
                            {t.direct.map(([k, v], i) => (
                                <a key={k} className="rkc-li" href={directHref[i]} {...(i === 0 || i === 3 ? { target: "_blank", rel: "noreferrer" } : {})}>
                                    <span className="no">{String(i + 1).padStart(2, "0")}</span>
                                    <span className="k">{k}</span>
                                    <span className="v">{v}</span>
                                    <span className="go">
                                        <Arrow />
                                    </span>
                                </a>
                            ))}
                            <div className="rkc-li">
                                <span className="no">05</span>
                                <span className="k">{t.cities[0]}</span>
                                <span className="v">{t.cities[1]}</span>
                                <span />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 04 after your message */}
                <section className="rk-sec" id="rencontrer" style={{ paddingTop: 0, scrollMarginTop: "var(--site-bar-h)" }}>
                    <div className="rk-wrap">
                        <Reveal>
                            <Label n="04" text={t.aEye} />
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                            <Reveal delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.aTitle} />
                                </h2>
                            </Reveal>
                            <Reveal delay={160} className="rk-sec-side">
                                {t.aLead}
                            </Reveal>
                        </div>
                        <ol className="rk-acts" style={{ listStyle: "none" }}>
                            {t.steps.map(([h, p], i) => (
                                <li className="rk-act" key={h}>
                                    <span className="no">{String(i + 1).padStart(2, "0")}</span>
                                    <div>
                                        <h3>{h}</h3>
                                        <p>{p}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="rkc-meet">
                            <h3>{t.oTitle}</h3>
                            <div className="rkc-opts">
                                {t.opt.map((o, i) => (
                                    <a className="rkc-opt" key={o[0]} href={optHref[i]} {...(i < 2 ? { target: "_blank", rel: "noreferrer" } : {})}>
                                        <div className="ph">
                                            <img src={OPT_IMGS[i]} alt="" loading="lazy" />
                                        </div>
                                        <div className="rkc-opt-b">
                                            <h4>{o[0]}</h4>
                                            <p>{o[1]}</p>
                                            <span className="lk">
                                                {o[2]} <span aria-hidden="true">{i < 2 ? "↗" : "→"}</span>
                                            </span>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 05 FAQ */}
                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <Reveal>
                            <Label n="05" text={t.qEye} />
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                            <Reveal delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.qTitle} />
                                </h2>
                            </Reveal>
                        </div>
                        <div className="rk-faq">
                            {t.faq.map((f, i) => (
                                <div className={"rk-faq-item" + (openFaq === i ? " open" : "")} key={f[0]}>
                                    <button className="rk-faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} aria-controls={"rkc-faq-" + i}>
                                        <span className="no">{String(i + 1).padStart(2, "0")}</span>
                                        <h3>{f[0]}</h3>
                                        <span className="rk-faq-ic" aria-hidden="true" />
                                    </button>
                                    <div className="rk-faq-a" id={"rkc-faq-" + i}>
                                        <div>
                                            <p>{f[1]}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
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
                            <a className="rk-btn rk-btn--w" href="#projet" onClick={goTo("projet")}>
                                {t.cStart} <span aria-hidden="true">↑</span>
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
                                <a href="#top" onClick={goTo("top")}>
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
