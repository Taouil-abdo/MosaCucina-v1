import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type PageKind = "Realisations" | "Support" | "Confidentialite" | "Mentions" | "Cookies" | "EspaceClient"
type Project = { category: string; label: string; title: string; detail: string; image: string; alt: string }

const WA = "https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20j'ai%20une%20question%20sur%20mon%20projet."
const CONTACT = ROUTES.contact
const CONFIG = ROUTES.studio
const IMAGES = {
    kitchen: "https://images.unsplash.com/photo-1758565811438-23e44c7c65fa?auto=format&fit=crop&q=85&w=1600",
    dressing: "https://images.unsplash.com/photo-1611048268330-53de574cae3b?auto=format&fit=crop&q=85&w=1200",
    furniture: "https://images.unsplash.com/photo-1781032392300-ed3bdf78ef4c?auto=format&fit=crop&q=85&w=1200",
    kitchen2: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    kitchen3: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
    detail: "https://images.unsplash.com/photo-1757787697646-e84d5490add1?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400",
}
const projects: Project[] = [
    { category: "Cuisines", label: "CUISINE · MATIÈRES NATURELLES", title: "Le calme du noyer", detail: "Bois chaleureux, lignes sobres et lumière douce.", image: IMAGES.kitchen, alt: "Cuisine contemporaine aux façades bois et pierre claire" },
    { category: "Dressings", label: "DRESSING · RANGEMENTS", title: "Un espace à soi", detail: "Rangements ouverts et éclairage intégré.", image: IMAGES.dressing, alt: "Aménagement de dressing avec rangements sur mesure" },
    { category: "Ameublement", label: "AMEUBLEMENT · BOIS CLAIR", title: "La maison bien rangée", detail: "Une composition murale aux volumes légers.", image: IMAGES.furniture, alt: "Meuble mural en bois clair dans un intérieur lumineux" },
    { category: "Cuisines", label: "CUISINE · ÎLOT CENTRAL", title: "Le cœur de la pièce", detail: "Une implantation pensée pour les moments partagés.", image: IMAGES.kitchen2, alt: "Cuisine avec îlot central et finitions chaleureuses" },
    { category: "Cuisines", label: "CUISINE · LUMIÈRE", title: "La lumière en matière", detail: "La douceur des façades claires rencontre la chaleur du bois.", image: IMAGES.kitchen3, alt: "Cuisine lumineuse avec façades blanches et îlot en bois" },
    { category: "Ameublement", label: "DÉTAILS · FINITIONS", title: "Le soin du détail", detail: "La pierre, les poignées et la robinetterie composent un ensemble harmonieux.", image: IMAGES.detail, alt: "Évier et robinetterie noire sur un plan de travail en pierre claire" },
]
const filters = ["Tout", "Cuisines", "Dressings", "Ameublement"]
const faqs = [
    ["Par où commencer si je n’ai pas encore toutes les mesures ?", "Une première idée suffit. Partagez la pièce, vos envies et les questions que vous vous posez. Les dimensions précises pourront être ajoutées au fil de l’échange."],
    ["Quels espaces Mosa Cucina peut-elle aménager ?", "Mosa Cucina imagine des cuisines, des dressings et des rangements intégrés. Chaque proposition se construit autour de votre pièce, de vos usages et des finitions qui vous plaisent."],
    ["À quoi sert le configurateur 3D ?", "Il vous permet de dessiner une première implantation et d’explorer les meubles dans la pièce. C’est une esquisse de travail qui aide à expliquer vos choix avant de les affiner avec l’équipe."],
    ["Puis-je modifier les meubles dans la vue 3D ?", "Oui. Sélectionnez un élément pour consulter ses réglages, le déplacer, ajuster ses dimensions ou le supprimer. Vous pouvez aussi ajouter d’autres meubles et continuer à les repositionner."],
    ["Puis-je choisir les matières et les couleurs ?", "Oui. Vous pouvez comparer les finitions, les façades et les détails disponibles, puis préciser vos préférences lorsque vous décrivez le projet."],
    ["Comment demander un devis ?", "Décrivez votre projet sur la page Contact. Votre message s’ouvre dans WhatsApp et reste à envoyer par vous. L’équipe pourra ensuite échanger avec vous sur les prochaines étapes."],
]
const legalPages: Record<string, { eyebrow: string; title: string; lead: string; sections: [string, string[]][] }> = {
    Confidentialite: {
        eyebrow: "INFORMATIONS · VOS DONNÉES",
        title: "Confidentialité",
        lead: "Une explication claire de ce qui se passe lorsque vous préparez un projet avec Mosa Cucina.",
        sections: [
            ["Qui contacter ?", ["Mosa Cucina est une société du groupe TAM — Ton Avenir au Maroc. Pour toute question au sujet des informations échangées, vous pouvez écrire à Mohamed@tonaveniraumaroc.com ou contacter Mosa Cucina sur WhatsApp au +212 6 62 58 58 97."]],
            ["Les informations que vous choisissez de partager", ["Lorsque vous préparez une demande, vous pouvez saisir vos coordonnées et des informations utiles sur votre pièce ou votre projet. Le formulaire du site prépare un message dans WhatsApp ; il n’est envoyé qu’après votre action dans WhatsApp.", "Ne partagez que les détails utiles à votre demande."]],
            ["Votre esquisse dans le configurateur", ["Le configurateur conserve temporairement les données de l’esquisse dans le stockage de session de votre navigateur afin de pouvoir les relire pendant la conception. Ce stockage reste dans le navigateur de votre appareil et est distinct d’un cookie. Si vous choisissez de transmettre votre projet, vous décidez ensuite des informations à envoyer à Mosa Cucina."]],
            ["Services externes", ["Si vous envoyez votre message par WhatsApp ou consultez Instagram, ces services traitent votre utilisation selon leurs propres règles de confidentialité. Leurs liens ouvrent un service externe."]],
            ["Vos demandes", ["Pour demander une précision, une correction ou la suppression d’informations que vous avez communiquées à l’équipe, contactez-nous par WhatsApp ou par l’adresse e-mail du groupe indiquée sur cette page."]],
        ],
    },
    Mentions: {
        eyebrow: "INFORMATIONS · ÉDITEUR DU SITE",
        title: "Mentions légales",
        lead: "Les informations utiles sur Mosa Cucina et l’hébergement de ce site.",
        sections: [
            ["Éditeur du site", ["Mosa Cucina, société du groupe TAM — Ton Avenir au Maroc.", "Contact : +212 6 62 58 58 97 sur WhatsApp · Mohamed@tonaveniraumaroc.com."]],
            ["Informations administratives", ["Adresse du siège social : à compléter par l’éditeur.", "Registre du commerce, ICE et identifiant fiscal : à compléter par l’éditeur.", "Directeur ou directrice de la publication : à compléter par l’éditeur."]],
            ["Hébergement", ["Le site est hébergé par Framer B.V., Amsterdam, Pays-Bas."]],
            ["Contenus et visuels", ["Les textes et éléments graphiques originaux de Mosa Cucina sont présentés pour informer sur ses services. Les images de la page Réalisations sont des visuels d’inspiration et ne sont pas présentées comme des réalisations de Mosa Cucina. Toute réutilisation des contenus doit respecter les droits de leurs auteurs."]],
            ["Informations commerciales", ["Les exemples et esquisses du site sont fournis à titre indicatif. Les dimensions, matériaux, disponibilités et conditions d’un projet sont confirmés avec l’équipe avant toute commande."]],
        ],
    },
    Cookies: {
        eyebrow: "INFORMATIONS · NAVIGATION",
        title: "Cookies",
        lead: "Voici comment les cookies et le stockage du navigateur sont utilisés sur le site Mosa Cucina.",
        sections: [
            ["Les cookies du site", ["Les composants Mosa Cucina ne déposent pas de cookies publicitaires. L’hébergeur du site peut utiliser des cookies techniques nécessaires à son fonctionnement et, selon la configuration du projet, des mesures d’audience."]],
            ["Le configurateur 3D", ["Le configurateur utilise le stockage de session du navigateur pour conserver temporairement les données de l’esquisse pendant votre conception. Ce mécanisme n’est pas un cookie ; il reste sur votre appareil et est géré par votre navigateur."]],
            ["Liens vers des services externes", ["Les boutons WhatsApp et Instagram ouvrent des services tiers. Ceux-ci peuvent utiliser leurs propres cookies ou technologies selon leurs règles et vos réglages auprès de ces services."]],
            ["Vos réglages", ["Vous pouvez consulter, bloquer ou supprimer les cookies dans les paramètres de votre navigateur. Certaines fonctions fournies par l’hébergeur ou les services externes peuvent alors se comporter différemment."]],
        ],
    },
}
function Arrow({ light = false }: { light?: boolean }) {
    return <span className={light ? "mip-arrow mip-arrow-light" : "mip-arrow"} aria-hidden="true">↗</span>
}
function Eyebrow({ children }: { children: React.ReactNode }) {
    return null
}
function Button({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
    return <a className={secondary ? "mip-button mip-button-secondary" : "mip-button"} href={href}>{children}<Arrow /></a>
}
function Realisations({ style }: { style?: React.CSSProperties }) {
    const [active, setActive] = React.useState("Tout")
    const shown = active === "Tout" ? projects : projects.filter(p => p.category === active)
    return <main className="mip" style={style}>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <section className="mip-gallery-hero">
            <div className="mip-gallery-copy"><Eyebrow>CARNET D’INTÉRIEURS · 01—06</Eyebrow>
                <h1>Des espaces<br /><em>qui vous ressemblent.</em></h1>
                <p className="mip-lead">Des idées de cuisines, de dressings et de rangements dessinés autour de la vie de tous les jours.</p>
                <p className="mip-disclaimer">Une sélection de visuels d’inspiration pour imaginer votre projet. Les images ne représentent pas des réalisations de Mosa Cucina.</p>
                <div className="mip-actions"><Button href={CONTACT}>Parler de mon projet</Button><a className="mip-text-link" href="#mip-idees">Explorer les inspirations <span>↓</span></a></div>
            </div>
            <div className="mip-gallery-visual"><img src={IMAGES.kitchen} alt="Cuisine contemporaine aux façades bois et pierre claire" />
                <div className="mip-image-note"><span>MOODBOARD · 01</span><b>Le noyer<br />en lumière</b><i>matière · calme · contraste</i></div><div className="mip-gallery-orbit">MOSA<br />CUCINA</div>
            </div>
        </section>
        <section className="mip-gallery-section" id="mip-idees">
            <div className="mip-section-heading"><div><Eyebrow>MATIÈRES, LIGNES, USAGES</Eyebrow><h2>Une idée peut<br /><em>tout changer.</em></h2></div><p>Parcourez les ambiances, repérez un détail qui vous plaît, puis construisons ensemble une pièce adaptée à votre espace.</p></div>
            <div className="mip-filter-row" aria-label="Filtrer les inspirations"><span>PAR UNIVERS</span><div>{filters.map(f => <button type="button" key={f} aria-pressed={active === f} className={active === f ? "mip-filter active" : "mip-filter"} onClick={() => setActive(f)}>{f}</button>)}</div></div>
            <div className="mip-gallery-grid">{shown.map((p, i) => <article className={"mip-project" + (i === 0 && active === "Tout" ? " mip-project-featured" : "")} key={p.title}>
                <div className="mip-project-image"><img src={p.image} alt={p.alt} loading="lazy" /><span>INSPIRATION</span></div><div className="mip-project-meta"><span>{p.label}</span><Arrow /></div><h3>{p.title}</h3><p>{p.detail}</p>
            </article>)}</div>
            <div className="mip-gallery-end"><span>Chaque pièce commence par une conversation.</span><Button href={CONTACT} secondary>Décrire mon projet</Button></div>
        </section>
    </main>
}
function Support({ style }: { style?: React.CSSProperties }) {
    const [open, setOpen] = React.useState(0)
    return <main className="mip mip-support" style={style}>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <section className="mip-support-hero"><div><Eyebrow>CONSEILS · ACCOMPAGNEMENT</Eyebrow><h1>On avance<br /><em>avec vous.</em></h1><p className="mip-lead">Une première question, une idée encore floue ou un meuble à ajuster en 3D ? Nous sommes là pour vous aider à y voir clair.</p><div className="mip-actions"><Button href={WA}>Écrire sur WhatsApp</Button><span className="mip-small-note">Votre message reste à envoyer par vous.</span></div></div>
            <div className="mip-help-card"><img className="mip-support-cover" src={IMAGES.detail} alt="Détail d’une cuisine et de son plan de travail" fetchPriority="high"/><div className="mip-help-mark">M.</div><span>UN CONSEIL À LA FOIS</span><h2>Votre projet,<br /><em>à votre rythme.</em></h2><p>Expliquez-nous ce qui vous bloque. Nous reprendrons les étapes avec vous, une à une.</p><a href={CONTACT}>Décrire mon besoin <Arrow /></a></div>
        </section>
        <section className="mip-faq-section"><div className="mip-faq-intro"><Eyebrow>QUESTIONS FRÉQUENTES</Eyebrow><h2>Un peu plus<br /><em>de clarté.</em></h2><p>Retrouvez des réponses pour la conception, les meubles et le configurateur.</p><div className="mip-faq-index"><a href="#mip-faq">Toutes les questions <span>↓</span></a><a href={CONFIG}>Ouvrir le configurateur <Arrow /></a></div></div>
            <div className="mip-faq-list" id="mip-faq">{faqs.map((item, i) => <div className={open === i ? "mip-faq-item is-open" : "mip-faq-item"} key={item[0]}><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span className="mip-faq-number">0{i + 1}</span><span>{item[0]}</span><b aria-hidden="true">{open === i ? "−" : "+"}</b></button>{open === i && <p>{item[1]}</p>}</div>)}</div>
        </section>
        <section className="mip-support-bottom"><div><Eyebrow>ON EN PARLE ?</Eyebrow><h2>Votre question mérite<br /><em>une vraie réponse.</em></h2></div><Button href={WA}>Contacter l’équipe</Button></section>
    </main>
}
const clientCss = [
    ".mip-client{padding:0 clamp(20px,5cqi,76px)}",
    ".mip-client-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(320px,.9fr);align-items:center;gap:clamp(36px,6cqi,88px);padding:clamp(50px,7cqi,92px) 0 70px}",
    ".mip-client-copy h1{max-width:13ch}",
    ".mip-client-actions{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:30px}",
    ".mip-client-card{border:1px solid var(--line);border-radius:22px;background:#F7F7FB;padding:28px;box-shadow:0 18px 42px rgba(17,18,25,.07)}",
    ".mip-client-card-head{display:flex;justify-content:space-between;align-items:center;padding-bottom:17px;border-bottom:1px solid var(--line);font-size:10px;letter-spacing:.14em;color:var(--brown);font-weight:600}",
    ".mip-client-card-head b{font:400 14px 'Inter',system-ui,sans-serif;letter-spacing:0;color:#6F707D}",
    ".mip-client-steps{display:grid;gap:0;padding-top:8px}",
    ".mip-client-step{display:grid;grid-template-columns:38px 1fr auto;gap:14px;align-items:start;padding:19px 0;border-bottom:1px solid rgba(17,18,25,.1)}",
    ".mip-client-step:last-child{border-bottom:0}",
    ".mip-client-step-num{font:italic 22px 'Inter',system-ui,sans-serif;color:#2E3BFF}",
    ".mip-client-step-copy b{display:block;font-size:15px;font-weight:600;margin:0 0 4px}",
    ".mip-client-step-copy p{font-size:12px;line-height:1.55;color:var(--muted);margin:0}",
    ".mip-client-step-tag{font-size:9px;letter-spacing:.09em;color:#6F707D;text-transform:uppercase;white-space:nowrap;padding-top:3px}",
    ".mip-client-card-note{font-size:11px;line-height:1.5;color:#6F707D;margin:15px 0 0}",
    ".mip-client-tools{border-top:1px solid var(--line);padding:52px 0 68px;display:grid;grid-template-columns:minmax(200px,.7fr) minmax(0,1.3fr);gap:42px;align-items:start}",
    ".mip-client-tools h2{font-size:clamp(36px,4.4cqi,56px)}",
    ".mip-client-tool-list{display:grid;grid-template-columns:1fr 1fr;gap:12px}",
    ".mip-client-tool{min-height:158px;border:1px solid var(--line);border-radius:16px;padding:20px;background:rgba(255,255,255,.34);display:flex;flex-direction:column;justify-content:space-between;text-decoration:none!important;transition:transform .22s ease,background .22s ease,border-color .22s ease}",
    ".mip-client-tool:hover{transform:translateY(-3px);background:#F7F7FB;border-color:rgba(46,59,255,.45)}",
    ".mip-client-tool-top{display:flex;justify-content:space-between;color:#2E3BFF;font:italic 18px 'Inter',system-ui,sans-serif}",
    ".mip-client-tool b{display:block;font-size:16px;margin:20px 0 7px}",
    ".mip-client-tool p{font-size:12px;line-height:1.55;color:var(--muted);margin:0;max-width:34ch}",
    ".mip-client-close{display:flex;align-items:center;justify-content:space-between;gap:24px;background:#111219;color:#F0F0F7;border-radius:18px;padding:28px 32px;margin-bottom:48px}",
    ".mip-client-close .mip-eyebrow{color:#8FA0FF;margin-bottom:10px}",
    ".mip-client-close h2{font-size:clamp(28px,3.4cqi,40px);margin:0 0 6px}",
    ".mip-client-close p{font-size:13px;color:rgba(240,240,247,.72);margin:0;line-height:1.6}",
    ".mip-client-close .mip-button{background:#F0F0F7;color:#111219!important;white-space:nowrap}",
    "@container (max-width:820px){.mip-client-hero{grid-template-columns:1fr;gap:34px;padding:50px 0}.mip-client-tools{grid-template-columns:1fr;gap:25px;padding:38px 0 48px}}",
    "@container (max-width:560px){.mip-client{padding:0 20px}.mip-client-hero{padding:40px 0;gap:26px}.mip-client-card{padding:20px;border-radius:16px}.mip-client-step{grid-template-columns:30px 1fr;gap:10px}.mip-client-step-tag{grid-column:2}.mip-client-tool-list{grid-template-columns:1fr}.mip-client-tool{min-height:135px}.mip-client-close{align-items:flex-start;flex-direction:column;padding:23px 20px}.mip-client-close .mip-button{width:100%;justify-content:center}}",
    ".mip-client-inspiration{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:clamp(36px,6cqi,82px);align-items:center;border-top:1px solid var(--line);padding:62px 0 76px}",
    ".mip-client-inspiration-copy h2{font-size:clamp(38px,5.2cqi,64px);line-height:1.02;letter-spacing:-.055em;margin:0 0 17px}",
    ".mip-client-inspiration-copy>p{max-width:42ch;color:var(--muted);font-size:14px;line-height:1.7;margin:0}",
    ".mip-client-space-detail{margin-top:28px;padding:17px 0 0;border-top:1px solid var(--line)}",
    ".mip-client-space-detail>span{font-size:9px;letter-spacing:.14em;color:#6F707D;font-weight:600}",
    ".mip-client-space-detail>p{max-width:42ch;margin:9px 0 13px;font-size:14px;line-height:1.65;color:#6F707D}",
    ".mip-client-space-detail>a{display:inline-flex;align-items:center;gap:16px;font-size:12px;font-weight:600;text-decoration:none;border-bottom:1px solid rgba(17,18,25,.25);padding-bottom:7px}",
    ".mip-client-gallery-main{position:relative;aspect-ratio:1.2;overflow:hidden;border-top-right-radius:104px;background:#E2E2EB}",
    ".mip-client-gallery-main img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:mip-client-photo-in .45s ease both}",
    "@keyframes mip-client-photo-in{from{opacity:.45;transform:scale(1.03)}to{opacity:1;transform:scale(1)}}",
    ".mip-client-gallery-caption{position:absolute;left:18px;bottom:18px;min-width:160px;padding:13px 16px;background:rgba(240,240,247,.93);color:var(--ink)}",
    ".mip-client-gallery-caption span{display:block;margin-bottom:7px;color:#6F707D;font-size:8px;letter-spacing:.14em}",
    ".mip-client-gallery-caption b{font:400 22px/1 'Inter',system-ui,sans-serif}",
    ".mip-client-gallery-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:10px}",
    ".mip-client-gallery-tabs button{position:relative;aspect-ratio:1.65;overflow:hidden;border:1px solid transparent;padding:0;background:#E2E2EB;color:#fff;text-align:left;cursor:pointer}",
    ".mip-client-gallery-tabs button[aria-selected=true]{border:2px solid #2E3BFF}",
    ".mip-client-gallery-tabs img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.68;transition:opacity .25s,transform .45s}",
    ".mip-client-gallery-tabs button:hover img,.mip-client-gallery-tabs button[aria-selected=true] img{opacity:1;transform:scale(1.05)}",
    ".mip-client-gallery-tabs button span{position:absolute;left:9px;bottom:7px;font-size:10px;font-weight:600;text-shadow:0 1px 5px rgba(0,0,0,.55)}",
    ".mip-client-gallery-tabs button b{position:absolute;top:7px;left:9px;font-size:8px;letter-spacing:.1em;text-shadow:0 1px 5px rgba(0,0,0,.55)}",
    "@container (max-width:820px){.mip-client-inspiration{grid-template-columns:1fr;gap:26px;padding:44px 0 56px}.mip-client-inspiration-copy h2 br{display:none}}",
    "@container (max-width:560px){.mip-client-inspiration{gap:22px;padding:38px 0 48px}.mip-client-inspiration-copy h2{font-size:clamp(36px,10vw,50px)}.mip-client-gallery-main{aspect-ratio:1.03;border-top-right-radius:78px}.mip-client-gallery-tabs{gap:6px}.mip-client-gallery-tabs button{aspect-ratio:1.15}.mip-client-gallery-tabs button span{left:6px;bottom:6px;font-size:9px}.mip-client-gallery-tabs button b{left:6px;top:6px}.mip-client-gallery-caption{left:11px;bottom:11px;padding:11px 12px}}",
].join("")
const clientSpaces = [
    { number: "01", name: "Cuisine", label: "LE CŒUR DE LA MAISON", image: IMAGES.kitchen, alt: "Cuisine contemporaine en bois avec îlot et rangements intégrés", description: "Imaginez un espace fluide pour cuisiner, recevoir et partager au quotidien.", href: ROUTES.services + "#cuisines" },
    { number: "02", name: "Dressing", label: "CHAQUE CHOSE À SA PLACE", image: IMAGES.dressing, alt: "Dressing ouvert avec rangements et éclairage intégré", description: "Explorez des rangements conçus autour de vos vêtements, de vos habitudes et de votre pièce.", href: ROUTES.services + "#dressings" },
    { number: "03", name: "Ameublement", label: "UN INTÉRIEUR COHÉRENT", image: IMAGES.furniture, alt: "Meuble mural et rangements intégrés dans un intérieur lumineux", description: "Prolongez l’harmonie de votre intérieur avec des bibliothèques et meubles intégrés.", href: ROUTES.services + "#mobilier" },
]


function ClientDiscover() {
 const [category,setCategory]=React.useState("Tout")
 const [saved,setSaved]=React.useState<number[]>([])
 const [material,setMaterial]=React.useState(0)
 const materials=[
 {name:"Bois chaleureux",image:IMAGES.kitchen,title:"La chaleur du bois.",text:"Des veinages vivants, des tons naturels et une présence chaleureuse. Une piste à explorer avec votre conseiller.",alt:"Cuisine aux façades en bois naturel"},
 {name:"Pierre & contraste",image:IMAGES.detail,title:"Le détail fait la différence.",text:"Un plan minéral, une robinetterie affirmée et des lignes précises. Composez les contrastes qui vous ressemblent.",alt:"Plan de travail clair et robinetterie noire"},
 {name:"Clarté naturelle",image:IMAGES.kitchen3,title:"Place à la lumière.",text:"Des façades claires et des matières douces pour laisser respirer votre pièce. Les finitions restent à confirmer ensemble.",alt:"Cuisine blanche lumineuse et îlot en bois"}
 ]
 const m=materials[material]
 return <div className="mcd">
 <section className="mcd-board">
  <div className="mcd-heading"><div><Eyebrow>VOTRE CARNET D’ENVIES</Eyebrow><h2>Repérez ce qui<br/><em>vous ressemble.</em></h2></div><p>Parcourez les ambiances et sélectionnez vos coups de cœur pour préparer votre échange. Votre sélection reste disponible pendant cette visite.</p></div>
  <div className="mcd-toolbar"><div role="group" aria-label="Filtrer les inspirations">{filters.map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><span aria-live="polite">{saved.length} inspiration{saved.length>1?"s":""} sélectionnée{saved.length>1?"s":""}</span></div>
  <div className="mcd-grid">{projects.map((p,i)=>category!=="Tout"&&p.category!==category?null:<article key={p.title}><div className="mcd-photo"><img src={p.image} alt={p.alt} loading="lazy"/><button type="button" aria-pressed={saved.includes(i)} aria-label={(saved.includes(i)?"Retirer : ":"Sélectionner : ")+p.title} onClick={()=>setSaved(v=>v.includes(i)?v.filter(n=>n!==i):[...v,i])}>{saved.includes(i)?"Sélectionnée":"Sélectionner"}</button></div><span>{p.label}</span><h3>{p.title}</h3><p>{p.detail}</p></article>)}</div>
  <p className="mcd-note">Visuels d’inspiration : ils ne représentent pas des réalisations de Mosa Cucina.</p>
 </section>
 <section className="mcd-material"><div className="mcd-material-image"><img key={m.name} src={m.image} alt={m.alt} loading="lazy"/><span>LE CARNET DES MATIÈRES · 0{material+1}</span></div><div className="mcd-material-copy"><Eyebrow>TOUCHER, ASSOCIER, IMAGINER</Eyebrow><h2>Une ambiance,<br/><em>mille possibilités.</em></h2><div className="mcd-tabs" role="group" aria-label="Explorer les matières">{materials.map((item,i)=><button key={item.name} type="button" aria-pressed={material===i} onClick={()=>setMaterial(i)}>{item.name}</button>)}</div><div aria-live="polite"><h3>{m.title}</h3><p>{m.text}</p></div><Button href={CONFIG}>Essayer dans mon plan</Button></div></section>
 <section className="mcd-prepare"><div><Eyebrow>AVANT NOTRE ÉCHANGE</Eyebrow><h2>Quelques images.<br/><em>Des idées plus claires.</em></h2><p>Pas besoin d’un dossier parfait. Ces trois repères nous aideront à comprendre votre espace.</p><Button href={CONTACT}>Préparer mon échange</Button></div><div className="mcd-prep-grid">{[{image:IMAGES.kitchen2,title:"01 · Votre pièce",text:"Photographiez la pièce depuis plusieurs angles, avec ses ouvertures."},{image:IMAGES.detail,title:"02 · Vos détails préférés",text:"Gardez des exemples de poignées, de matières ou de rangements."},{image:IMAGES.furniture,title:"03 · Votre quotidien",text:"Notez ce que vous souhaitez ranger et les habitudes à préserver."}].map(p=><article key={p.title}><img src={p.image} alt="" loading="lazy"/><h3>{p.title}</h3><p>{p.text}</p></article>)}</div></section>
 </div>
}

function EspaceClient({ style }: { style?: React.CSSProperties }) {
    const [selectedSpace, setSelectedSpace] = React.useState(0)
    const space = clientSpaces[selectedSpace]
    return <main className="mip mip-client" style={style}>
        <style dangerouslySetInnerHTML={{ __html: css + clientCss }} />
        <section className="mip-client-hero">
            <div className="mip-client-copy">
                <Eyebrow>ESPACE CLIENT · MOSA CUCINA</Eyebrow>
                <h1>Votre projet,<br /><em>à portée de main.</em></h1>
                <p className="mip-lead">Retrouvez ici les outils et les bons contacts pour faire avancer votre projet, reprendre votre configuration et échanger avec l’équipe Mosa.</p>
                <div className="mip-client-actions">
                    <Button href={CONFIG}>Ouvrir le configurateur</Button>
                    <Button href={ROUTES.support} secondary>Centre d’aide</Button>
                </div>
            </div>
            <div className="mip-client-hero-photo"><img src={IMAGES.kitchen2} alt="Un intérieur lumineux ouvert sur la cuisine" fetchPriority="high"/><span>MOSA CUCINA · VOTRE PROJET, NOTRE ATTENTION</span></div>
            <aside className="mip-client-card">
                <div className="mip-client-card-head"><span>LES REPÈRES DE VOTRE PROJET</span><b>01—04</b></div>
                <div className="mip-client-steps">
                    <div className="mip-client-step"><span className="mip-client-step-num">01</span><div className="mip-client-step-copy"><b>Imaginer</b><p>Posez vos idées et vos besoins dans le configurateur.</p></div><span className="mip-client-step-tag">À votre rythme</span></div>
                    <div className="mip-client-step"><span className="mip-client-step-num">02</span><div className="mip-client-step-copy"><b>Échanger</b><p>Partagez vos questions avec notre équipe.</p></div><span className="mip-client-step-tag">Avec Mosa</span></div>
                    <div className="mip-client-step"><span className="mip-client-step-num">03</span><div className="mip-client-step-copy"><b>Ajuster</b><p>Affinez les dimensions, matières et détails.</p></div><span className="mip-client-step-tag">Ensemble</span></div>
                    <div className="mip-client-step"><span className="mip-client-step-num">04</span><div className="mip-client-step-copy"><b>Valider</b><p>Confirmez les choix finaux pour votre projet.</p></div><span className="mip-client-step-tag">Prêt à avancer</span></div>
                </div>
                <p className="mip-client-card-note">Un accompagnement clair, de la première idée jusqu’aux finitions.</p>
            </aside>
        </section>
        <section className="mip-client-inspiration" aria-labelledby="mip-client-inspiration-title">
            <div className="mip-client-inspiration-copy">
                <Eyebrow>INSPIRATIONS POUR VOTRE PROJET</Eyebrow>
                <h2 id="mip-client-inspiration-title">Imaginez un intérieur<br /><em>à votre image.</em></h2>
                <p>Explorez différents univers, puis choisissez celui qui vous ressemble. Vous pourrez en parler avec l’équipe Mosa et affiner vos idées.</p>
                <div className="mip-client-space-detail">
                    <span>{space.number} · {space.label}</span>
                    <p>{space.description}</p>
                    <a href={space.href}>Découvrir cet univers <Arrow /></a>
                </div>
            </div>
            <div className="mip-client-gallery">
                <div className="mip-client-gallery-main" id="mip-client-space-panel" role="tabpanel" aria-labelledby={"mip-client-space-tab-" + selectedSpace}>
                    <img key={space.number} src={space.image} alt={space.alt} loading="lazy" decoding="async" />
                    <div className="mip-client-gallery-caption"><span>MOSA CUCINA · {space.number}—03</span><b>{space.name}<br />à votre façon.</b></div>
                </div>
                <div className="mip-client-gallery-tabs" role="tablist" aria-label="Choisir un univers d’inspiration">
                    {clientSpaces.map((item, index) => (
                        <button key={item.number} id={"mip-client-space-tab-" + index} type="button" role="tab" aria-selected={selectedSpace === index} aria-controls="mip-client-space-panel" onClick={() => setSelectedSpace(index)}>
                            <img src={item.image} alt="" loading="lazy" decoding="async" />
                            <span>{item.name}</span>
                            <b>{item.number}</b>
                        </button>
                    ))}
                </div>
            </div>
        </section>
        <ClientDiscover />
        <section className="mip-client-tools">
            <div>
                <Eyebrow>VOS OUTILS</Eyebrow>
                <h2>Tout pour<br /><em>avancer sereinement.</em></h2>
            </div>
            <div className="mip-client-tool-list">
                <a className="mip-client-tool" href={CONFIG}><div className="mip-client-tool-top"><span>01</span><Arrow /></div><div><b>Reprendre la conception</b><p>Ouvrez le studio pour travailler sur votre plan et vos choix.</p></div></a>
                <a className="mip-client-tool" href={ROUTES.support}><div className="mip-client-tool-top"><span>02</span><Arrow /></div><div><b>Consulter l’aide</b><p>Parcourez les réponses aux questions fréquentes.</p></div></a>
                <a className="mip-client-tool" href={CONTACT}><div className="mip-client-tool-top"><span>03</span><Arrow /></div><div><b>Demander un échange</b><p>Décrivez votre projet et convenez de la prochaine étape.</p></div></a>
                <a className="mip-client-tool" href={WA}><div className="mip-client-tool-top"><span>04</span><Arrow /></div><div><b>Écrire à l’équipe</b><p>Posez une question directement à Mosa Cucina.</p></div></a>
            </div>
        </section>
        <section className="mip-client-close">
            <div><Eyebrow>UN CONSEIL PERSONNALISÉ</Eyebrow><h2>On avance avec vous.</h2><p>Vous avez besoin d’un coup de main ? Parlez-nous de votre projet.</p></div>
            <Button href={WA}>Écrire à Mosa</Button>
        </section>
    </main>
}
function LegalPage({ page, style }: { page: string; style?: React.CSSProperties }) {
    const data = legalPages[page] || legalPages.Mentions
    const slug = page.toLowerCase()
    return <main className="mip mip-legal-page" style={style}>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <section className="mip-legal-head"><div><Eyebrow>{data.eyebrow}</Eyebrow><h1>{data.title}</h1><p className="mip-lead">{data.lead}</p></div><div className="mip-legal-actions"><Button href={WA}>Une question ?</Button><Button href={CONTACT} secondary>Contacter Mosa</Button></div></section>
        <div className="mip-legal-layout"><nav className="mip-legal-nav" aria-label="Sur cette page"><b>Sur cette page</b>{data.sections.map((section, i) => <a key={section[0]} href={"#mip-" + slug + "-" + i}>{section[0]}</a>)}</nav>
            <div className="mip-legal-copy">{data.sections.map((section, i) => <section id={"mip-" + slug + "-" + i} key={section[0]}><span className="mip-legal-count">0{i + 1}</span><div><h2>{section[0]}</h2>{section[1].map((text, j) => <p key={j}>{text}</p>)}</div></section>)}<p className="mip-date">Dernière mise à jour : 16 novembre 2026.</p></div>
        </div>
        <section className="mip-legal-related"><span>UN PROJET EN TÊTE ?</span><a href={ROUTES.realisations}>Découvrir les inspirations <Arrow /></a><a href={CONTACT}>Écrire à Mosa Cucina <Arrow /></a></section>
    </main>
}
const MOTION_CSS = [
    '[data-mipm] .mip>section>*{transition:opacity .9s cubic-bezier(.23,1,.32,1),translate .9s cubic-bezier(.23,1,.32,1)}',
    '[data-mipm] .mip>section:not([data-in])>*{opacity:0;translate:0 28px}',
    '[data-mipm] .mip>section>*:nth-child(2){transition-delay:.08s}',
    '[data-mipm] .mip>section>*:nth-child(3){transition-delay:.16s}',
    '[data-mipm] .mip>section>*:nth-child(n+4){transition-delay:.22s}',
    '.mip a,.mip button{transition:transform .14s cubic-bezier(.23,1,.32,1),background-color .2s,color .2s,box-shadow .2s}',
    '.mip a:active,.mip button:active{transform:scale(.98)}',
    '@media (prefers-reduced-motion:reduce){[data-mipm] .mip *{transition:none!important;opacity:1!important;translate:none!important}}',
].join("\n")

export default function MosaInfoPages({ page = "Realisations", style }: { page?: PageKind; style?: React.CSSProperties }) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [on, setOn] = React.useState(false)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    React.useLayoutEffect(() => {
        if (isCanvas || typeof window === "undefined") return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        if (!("IntersectionObserver" in window)) return
        setOn(true)
    }, [isCanvas])
    React.useEffect(() => {
        const el = ref.current
        if (!on || !el) return
        const sections = Array.from(el.querySelectorAll(".mip > section"))
        const io = new IntersectionObserver(
            (es) => es.forEach((x) => {
                if (x.isIntersecting) {
                    x.target.setAttribute("data-in", "")
                    io.unobserve(x.target)
                }
            }),
            { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
        )
        sections.forEach((x) => io.observe(x))
        return () => io.disconnect()
    }, [on, page])
    let body: React.ReactNode
    if (page === "Realisations") body = <Realisations style={style} />
    else if (page === "Support") body = <Support style={style} />
    else if (page === "EspaceClient") body = <EspaceClient style={style} />
    else body = <LegalPage page={page} style={style} />
    return (
        <div ref={ref} data-mipm={on ? "" : undefined} style={{ display: "contents" }}>
            <style dangerouslySetInnerHTML={{ __html: MOTION_CSS }} />
            {body}
        </div>
    )
}

addPropertyControls(MosaInfoPages, {
    page: { type: ControlType.Enum, title: "Page", options: ["Realisations", "Support", "Confidentialite", "Mentions", "Cookies", "EspaceClient"], optionTitles: ["Réalisations", "Support", "Confidentialité", "Mentions légales", "Cookies", "Espace client"], defaultValue: "Realisations" },
})
const css = [
    ".mip{--paper:#F0F0F7;--ink:#111219;--muted:#6F707D;--brown:#2E3BFF;--sand:#8FA0FF;--line:rgba(17,18,25,.18);box-sizing:border-box;width:100%;background:var(--paper);color:var(--ink);font-family:'Inter',Arial,sans-serif;container-type:inline-size;overflow:hidden;-webkit-font-smoothing:antialiased}",
    ".mip *{box-sizing:border-box}.mip h1,.mip h2,.mip h3,.mip p{margin-top:0}.mip a{color:inherit}.mip img{display:block;width:100%;height:100%;object-fit:cover}.mip em{font-family:inherit;font-weight:inherit;font-style:normal;color:#2E3BFF}",
    ".mip-eyebrow{display:flex;align-items:center;gap:9px;margin:0 0 24px;color:var(--brown);font-size:11px;letter-spacing:.16em;font-weight:600}.mip-eyebrow span{width:7px;height:7px;border-radius:50%;background:#2E3BFF;box-shadow:0 0 0 5px rgba(46,59,255,.13)}",
    ".mip h1{font-size:clamp(52px,7.4cqi,98px);font-weight:400;line-height:.94;letter-spacing:-.06em;margin:0 0 26px}.mip h2{font-size:clamp(38px,5cqi,62px);font-weight:400;line-height:1;letter-spacing:-.05em;margin:0}.mip-lead{font-size:clamp(17px,1.6cqi,20px);line-height:1.65;color:#6F707D;max-width:52ch;margin:0 0 17px}.mip-disclaimer{font-size:12px;line-height:1.6;color:#6F707D;max-width:48ch;margin:0 0 26px}",
    ".mip-actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:28px}.mip-button{min-height:54px;padding:0 21px;display:inline-flex;align-items:center;justify-content:space-between;gap:28px;text-decoration:none;background:var(--ink);color:#F7F7FB!important;font-size:14px;font-weight:600;transition:transform .25s cubic-bezier(.23,1,.32,1),background .25s}.mip-button:hover{transform:translateY(-3px);background:#2E3BFF}.mip-button-secondary{background:#E2E2EB;color:var(--ink)!important}.mip-button-secondary:hover{background:#8FA0FF}.mip-arrow{font-size:18px;line-height:1;color:var(--brown)}.mip-button .mip-arrow{color:inherit}.mip-text-link{font-size:13px;color:var(--ink);text-decoration:none;border-bottom:1px solid var(--line);padding:0 0 8px}.mip-text-link span{margin-left:10px;color:var(--brown)}.mip-small-note{font-size:12px;color:var(--muted)}",
    ".mip-gallery-hero{max-width:1440px;margin:0 auto;display:grid;grid-template-columns:minmax(0,.9fr) minmax(440px,1.1fr);gap:clamp(40px,7cqi,96px);align-items:center;padding:clamp(64px,8cqi,112px) clamp(24px,5cqi,72px) clamp(72px,9cqi,128px)}.mip-gallery-copy{padding-left:clamp(0px,2cqi,24px)}.mip-gallery-copy h1{max-width:none;font-size:clamp(48px,6cqi,80px)}.mip-gallery-visual{height:clamp(410px,48cqi,620px);position:relative;padding:0 12% 12% 0}.mip-gallery-visual>img{border-radius:8px 190px 8px 8px;box-shadow:0 24px 55px rgba(17,18,25,.12)}.mip-image-note{position:absolute;left:-9%;bottom:2%;width:230px;padding:20px 22px;background:#E4E4EE;box-shadow:0 18px 48px rgba(17,18,25,.12);display:flex;flex-direction:column;gap:12px}.mip-image-note span,.mip-image-note i{font-size:9px;letter-spacing:.13em;font-style:normal;color:#6F707D}.mip-image-note b{font-size:25px;line-height:1.03;font-weight:500;letter-spacing:-.04em}.mip-gallery-orbit{position:absolute;right:2%;bottom:2%;width:94px;height:94px;border:1px solid rgba(17,18,25,.45);border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:10px;letter-spacing:.12em;line-height:1.5;color:#2E3BFF;transform:rotate(12deg)}",
    ".mip-gallery-section{max-width:1440px;margin:0 auto;padding:0 clamp(24px,5cqi,72px) clamp(76px,10cqi,128px)}.mip-section-heading{display:grid;grid-template-columns:1fr .6fr;align-items:end;gap:48px;padding-bottom:48px}.mip-section-heading h2{max-width:12ch}.mip-section-heading>p{font-size:15px;line-height:1.7;color:var(--muted);max-width:40ch;margin:0 0 6px}.mip-filter-row{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:20px}.mip-filter-row>span{font-size:10px;letter-spacing:.15em;color:var(--muted);font-weight:600}.mip-filter-row>div{display:flex;gap:8px;flex-wrap:wrap}.mip-filter{border:1px solid var(--line);border-radius:30px;background:transparent;padding:9px 15px;font:500 12px 'Inter',Arial,sans-serif;color:var(--ink);cursor:pointer;transition:background .2s,color .2s,border .2s}.mip-filter:hover,.mip-filter.active{background:var(--ink);color:#F7F7FB;border-color:var(--ink)}.mip-gallery-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:34px 16px}.mip-project{min-width:0}.mip-project-featured{grid-column:span 2}.mip-project-image{height:clamp(220px,25cqi,340px);position:relative;overflow:hidden;background:#E2E2EB}.mip-project-featured .mip-project-image{height:clamp(320px,38cqi,500px)}.mip-project-image img{transition:transform .6s cubic-bezier(.23,1,.32,1)}.mip-project:hover .mip-project-image img{transform:scale(1.035)}.mip-project-image>span{position:absolute;left:14px;top:14px;background:rgba(240,240,247,.94);padding:8px 10px;font-size:9px;letter-spacing:.12em;color:var(--brown)}.mip-project-meta{display:flex;justify-content:space-between;align-items:center;margin-top:15px}.mip-project-meta>span{font-size:9px;letter-spacing:.13em;color:var(--brown);font-weight:600}.mip-project h3{font-size:clamp(22px,2.4cqi,30px);letter-spacing:-.04em;font-weight:500;margin:9px 0 5px}.mip-project>p{font-size:13px;line-height:1.55;color:var(--muted);margin:0}.mip-gallery-end{margin-top:60px;padding:22px 0;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:20px;font-family:'Inter',system-ui,sans-serif;font-style:italic;font-size:clamp(24px,3cqi,36px)}",
    ".mip-support-hero{max-width:1320px;margin:0 auto;padding:clamp(64px,8cqi,112px) clamp(24px,5cqi,72px) 84px;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,.85fr);align-items:center;gap:clamp(48px,9cqi,120px)}.mip-support-hero>div:first-child h1{max-width:8ch}.mip-help-card{background:#E4E4EE;padding:clamp(28px,4cqi,48px);min-height:350px;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;position:relative;overflow:hidden}.mip-help-mark{position:absolute;right:-22px;top:-50px;width:180px;height:180px;border:1px solid rgba(46,59,255,.25);border-radius:50%;display:grid;place-items:center;font:italic 70px 'Inter',system-ui,sans-serif;color:rgba(46,59,255,.4)}.mip-help-card>span{font-size:10px;letter-spacing:.13em;color:var(--brown);margin-bottom:18px}.mip-help-card h2{font-size:38px;margin-bottom:16px}.mip-help-card>p{font-size:14px;line-height:1.7;color:var(--muted);max-width:34ch;margin:0 0 24px}.mip-help-card>a{font-size:13px;text-decoration:none;border-bottom:1px solid rgba(17,18,25,.25);padding-bottom:10px;display:flex;justify-content:space-between;gap:50px;width:100%}.mip-faq-section{max-width:1320px;margin:0 auto;padding:0 clamp(24px,5cqi,72px) clamp(76px,10cqi,128px);display:grid;grid-template-columns:minmax(240px,.65fr) minmax(0,1.35fr);gap:clamp(48px,9cqi,120px)}.mip-faq-intro h2{margin:0 0 18px}.mip-faq-intro>p{font-size:14px;line-height:1.65;color:var(--muted);max-width:28ch}.mip-faq-index{display:flex;flex-direction:column;gap:14px;margin-top:30px}.mip-faq-index a{display:flex;align-items:center;justify-content:space-between;text-decoration:none;font-size:12px;border-bottom:1px solid var(--line);padding-bottom:12px}.mip-faq-index a span{font-size:17px}.mip-faq-list{border-top:1px solid var(--line)}.mip-faq-item{border-bottom:1px solid var(--line)}.mip-faq-item button{width:100%;border:0;background:transparent;display:grid;grid-template-columns:44px 1fr 25px;align-items:center;gap:14px;padding:22px 0;text-align:left;color:var(--ink);font:500 17px 'Inter',Arial,sans-serif;cursor:pointer}.mip-faq-item button b{font-size:20px;font-weight:400;text-align:right;color:var(--brown)}.mip-faq-number{font-size:10px;letter-spacing:.1em;color:#A2A3B0}.mip-faq-item>p{font-size:14px;line-height:1.7;color:var(--muted);max-width:65ch;margin:0 45px 24px 58px}.mip-support-bottom{background:var(--ink);color:#F7F7FB;padding:clamp(40px,6cqi,76px) clamp(24px,5cqi,72px);display:flex;align-items:flex-end;justify-content:space-between;gap:28px}.mip-support-bottom .mip-eyebrow{color:#8FA0FF}.mip-support-bottom h2{font-size:clamp(36px,5cqi,62px)}.mip-support-bottom h2 em{color:#8FA0FF}.mip-support-bottom .mip-button{background:#8FA0FF;color:var(--ink)!important}",
    ".mip-legal-head{max-width:1440px;margin:0 auto;padding:clamp(60px,7cqi,96px) clamp(24px,5cqi,72px) 54px;display:flex;justify-content:space-between;align-items:flex-end;gap:36px}.mip-legal-head h1{font-size:clamp(52px,7cqi,90px);margin-bottom:16px}.mip-legal-head .mip-lead{max-width:55ch;margin:0}.mip-legal-actions{display:flex;gap:8px;flex-wrap:wrap}.mip-legal-actions .mip-button{min-height:48px;padding:0 16px;gap:15px;font-size:12px}.mip-legal-layout{max-width:1440px;margin:0 auto;padding:20px clamp(24px,5cqi,72px) clamp(80px,10cqi,128px);display:grid;grid-template-columns:minmax(190px,.65fr) minmax(0,1.35fr);gap:clamp(48px,8cqi,112px)}.mip-legal-nav{position:sticky;top:112px;align-self:start;display:flex;flex-direction:column;gap:13px;padding:16px 0}.mip-legal-nav>b{font-size:13px;font-weight:600;margin-bottom:8px}.mip-legal-nav>a{font-size:13px;color:#6F707D;text-decoration:none;line-height:1.4;transition:color .2s}.mip-legal-nav>a:hover{color:var(--brown);text-decoration:underline;text-underline-offset:4px}.mip-legal-copy>section{scroll-margin-top:110px;display:grid;grid-template-columns:42px 1fr;gap:15px;border-top:1px solid var(--ink);padding:26px 0 32px}.mip-legal-count{font-size:10px;letter-spacing:.1em;color:#A2A3B0;padding-top:6px}.mip-legal-copy h2{font-size:clamp(21px,2.4cqi,30px);font-weight:600;letter-spacing:-.03em;margin:0 0 14px}.mip-legal-copy p{font-size:15px;line-height:1.75;color:#3B3C48;max-width:68ch;margin:0 0 11px}.mip-legal-copy p:last-child{margin-bottom:0}.mip-date{color:#6F707D!important;font-size:13px!important;margin-top:18px!important}.mip-legal-related{border-top:1px solid var(--line);padding:24px clamp(24px,5cqi,72px);display:flex;align-items:center;gap:30px;max-width:1440px;margin:0 auto}.mip-legal-related>span{font-size:10px;letter-spacing:.12em;color:var(--muted);margin-right:auto}.mip-legal-related>a{display:flex;gap:16px;align-items:center;font-size:12px;text-decoration:none}",
    ".mip a:focus-visible,.mip button:focus-visible{outline:2px solid #2E3BFF;outline-offset:4px}.mip-filter:focus-visible{border-radius:30px}",
    "@container (max-width:900px){.mip-gallery-hero{grid-template-columns:1fr minmax(300px,.9fr);gap:30px}.mip-gallery-visual{height:460px}.mip-section-heading{grid-template-columns:1fr .8fr}.mip-gallery-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.mip-project-featured{grid-column:span 2}.mip-support-hero{gap:40px}.mip-legal-head{align-items:flex-start;flex-direction:column}.mip-legal-actions{margin-top:8px}}",
    "@container (max-width:650px){.mip-gallery-hero{grid-template-columns:1fr;padding-top:58px;padding-bottom:72px}.mip-gallery-copy h1{font-size:clamp(52px,13cqi,76px)}.mip-gallery-visual{height:clamp(330px,100cqi,460px);margin-left:8%;padding-right:10%}.mip-image-note{left:-8%;width:185px;padding:16px}.mip-image-note b{font-size:22px}.mip-gallery-orbit{width:70px;height:70px;font-size:8px}.mip-section-heading{grid-template-columns:1fr;gap:22px;padding-bottom:30px}.mip-section-heading h2{font-size:clamp(40px,10cqi,56px)}.mip-filter-row{align-items:flex-start;flex-direction:column}.mip-gallery-grid{grid-template-columns:1fr;gap:30px}.mip-project-featured{grid-column:auto}.mip-project-image,.mip-project-featured .mip-project-image{height:clamp(250px,72cqi,370px)}.mip-gallery-end{align-items:flex-start;flex-direction:column}.mip-support-hero{grid-template-columns:1fr;padding-top:58px}.mip-support-hero>div:first-child h1{font-size:clamp(52px,13cqi,76px)}.mip-help-card{min-height:300px}.mip-faq-section{grid-template-columns:1fr;gap:38px}.mip-faq-intro h2{font-size:clamp(40px,10cqi,56px)}.mip-faq-item button{grid-template-columns:34px 1fr 24px;font-size:15px;padding:20px 0;gap:10px}.mip-faq-item>p{margin-left:44px;margin-right:20px}.mip-support-bottom{align-items:flex-start;flex-direction:column}.mip-support-bottom h2{font-size:clamp(36px,9cqi,52px)}.mip-legal-head{padding-top:58px;padding-bottom:36px}.mip-legal-head h1{font-size:clamp(48px,12cqi,70px)}.mip-legal-layout{grid-template-columns:1fr;gap:22px;padding-top:4px}.mip-legal-nav{position:relative;top:auto;display:flex;flex-direction:row;overflow-x:auto;gap:10px;border-bottom:1px solid var(--line);padding:10px 0 15px;scrollbar-width:none}.mip-legal-nav>b{display:none}.mip-legal-nav>a{white-space:nowrap;padding:8px 12px;background:#E2E2EB;border-radius:20px;font-size:11px}.mip-legal-copy>section{grid-template-columns:28px 1fr;gap:8px;padding:22px 0}.mip-legal-copy p{font-size:14px}.mip-legal-related{align-items:flex-start;flex-direction:column;gap:15px}.mip-legal-related>span{margin:0 0 5px}}",
"\n.mip:has(.mip-support-hero){--paper:#F0F0F7;--ink:#111219;--brown:#2E3BFF;--muted:#6F707D;--sand:#F5F5FA}\n.mip-support-hero .mip-lead{color:#111219}\n.mip-support-hero .mip-eyebrow span,.mip-faq-section .mip-eyebrow span{background:#111219;box-shadow:0 0 0 5px rgba(46,59,255,.13)}\n.mip-help-card{background:#F5F5FA}\n.mip-help-mark{border-color:rgba(46,59,255,.25);color:rgba(46,59,255,.4)}\n.mip-faq-number{color:#2E3BFF}\n.mip-support-hero .mip-button{background:#111219;color:#F5F5FA!important}\n.mip-support-hero .mip-button:hover{background:#2E3BFF}\n.mip-support-bottom{background:#111219;color:#F5F5FA}\n.mip-support-bottom .mip-eyebrow,.mip-support-bottom h2 em{color:#F5F5FA}\n.mip-support-bottom .mip-button{background:#F5F5FA;color:#111219!important}\n@container (max-width:1199px){.mip:has(.mip-support-hero){--paper:#F5F5FA}.mip-help-card{background:#F0F0F7}}\n",
"\n.mip:has(.mip-gallery-hero){--paper:#F0F0F7;--ink:#111219;--brown:#2E3BFF;--muted:#6F707D;--sand:#F5F5FA}\n.mip-gallery-hero .mip-lead{color:#111219}\n.mip-gallery-hero .mip-eyebrow span{background:#111219;box-shadow:0 0 0 5px rgba(46,59,255,.13)}\n.mip-gallery-hero .mip-button{background:#111219;color:#F5F5FA!important}\n.mip-gallery-hero .mip-button:hover{background:#2E3BFF}\n.mip-image-note{background:#F5F5FA}\n.mip-image-note span,.mip-image-note i,.mip-gallery-orbit{color:#2E3BFF}\n.mip-gallery-orbit{border-color:rgba(46,59,255,.45)}\n.mip-gallery-section .mip-filter:hover,.mip-gallery-section .mip-filter.active{background:#111219;border-color:#2E3BFF;color:#F5F5FA}\n.mip-gallery-section .mip-project-image{background:#F5F5FA}\n@container (max-width:1199px){.mip:has(.mip-gallery-hero){--paper:#F5F5FA}.mip-image-note{background:#F0F0F7}}\n",
"\n.mip.mip-client{--paper:#F0F0F7;--ink:#111219;--brown:#2E3BFF;--muted:#6F707D;--sand:#F5F5FA}\n.mip-client .mip-lead{color:#111219}\n.mip-client .mip-eyebrow span{background:#111219;box-shadow:0 0 0 5px rgba(46,59,255,.13)}\n.mip-client-actions .mip-button{background:#111219;color:#F5F5FA!important}\n.mip-client-actions .mip-button:hover{background:#2E3BFF}\n.mip-client-actions .mip-button-secondary{background:#F5F5FA;color:#111219!important}\n.mip-client-card,.mip-client-tool{background:#F5F5FA}\n.mip-client-card-head b,.mip-client-step-num,.mip-client-step-tag,.mip-client-card-note,.mip-client-tool-top,.mip-client-space-detail>span,.mip-client-gallery-caption span{color:#2E3BFF}\n.mip-client-space-detail>p{color:#111219}\n.mip-client-tool:hover{background:#F0F0F7;border-color:#2E3BFF}\n.mip-client-close{background:#111219;color:#F5F5FA}\n.mip-client-close .mip-eyebrow{color:#F5F5FA}\n.mip-client-close .mip-button{background:#F5F5FA;color:#111219!important}\n@container (max-width:1199px){.mip.mip-client{--paper:#F5F5FA}.mip-client-card,.mip-client-tool{background:#F0F0F7}}\n",
"\n.mcd{color:#111219}.mcd section{padding:64px 0;border-top:1px solid rgba(17,18,25,.18)}.mcd h2{font-size:clamp(38px,5cqi,62px)}.mcd h3{font-size:22px;font-weight:500;letter-spacing:-.03em;margin:12px 0 8px}.mcd p{font-size:14px;line-height:1.7;margin:0;color:#2E3BFF}.mcd .mip-button{background:#111219;color:#F5F5FA!important;margin-top:26px}.mcd .mip-button:hover{background:#2E3BFF}.mcd-heading{display:grid;grid-template-columns:1fr .65fr;align-items:end;gap:48px;margin-bottom:34px}.mcd-toolbar{display:flex;justify-content:space-between;align-items:center;gap:20px;border-top:1px solid rgba(17,18,25,.18);border-bottom:1px solid rgba(17,18,25,.18);padding:16px 0;margin-bottom:28px}.mcd-toolbar>div,.mcd-tabs{display:flex;gap:8px;flex-wrap:wrap}.mcd-toolbar button,.mcd-tabs button{border:1px solid rgba(17,18,25,.25);background:transparent;color:#111219;padding:11px 16px;border-radius:24px;font:inherit;font-size:12px;cursor:pointer;transition:background .2s,color .2s}.mcd button[aria-pressed=true],.mcd-toolbar button:hover,.mcd-tabs button:hover{background:#111219;color:#F5F5FA;border-color:#2E3BFF}.mcd button:active{transform:scale(.97)}.mcd button:focus-visible{outline:2px solid #2E3BFF;outline-offset:4px}.mcd-toolbar>span{font-size:11px;color:#2E3BFF}.mcd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px 18px}.mcd-photo{position:relative;aspect-ratio:.88;overflow:hidden;border-radius:4px 64px 4px 4px}.mcd-photo img{transition:transform .5s}.mcd-photo:hover img{transform:scale(1.04)}.mcd-photo button{position:absolute;bottom:14px;left:14px;right:14px;padding:12px 16px;border:1px solid rgba(17,18,25,.18);background:#F5F5FA;color:#111219;cursor:pointer;font:inherit;font-size:12px}.mcd-grid article>span{display:block;margin-top:16px;font-size:9px;letter-spacing:.12em;color:#2E3BFF}.mcd .mcd-note{font-size:11px;margin-top:26px}.mcd-material{display:grid;grid-template-columns:1.1fr 1fr;gap:48px;align-items:center}.mcd-material-image{position:relative;aspect-ratio:.9;overflow:hidden;border-radius:100px 4px 4px 4px}.mcd-material-image>span{position:absolute;bottom:20px;left:20px;background:#F5F5FA;padding:13px 16px;font-size:9px;letter-spacing:.1em}.mcd-tabs{margin:28px 0}.mcd-material-copy>div[aria-live]{min-height:140px}.mcd-prepare{display:grid;grid-template-columns:.8fr 1.2fr;gap:48px;align-items:center}.mcd-prepare>div>p{margin-top:24px}.mcd-prep-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px 18px}.mcd-prep-grid article:first-child{grid-column:span 2}.mcd-prep-grid img{aspect-ratio:1.6;height:auto;object-fit:cover}.mcd-prep-grid h3{font-size:17px}.mcd-prep-grid p{font-size:12px}\n@container(max-width:900px){.mcd-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.mcd-material,.mcd-prepare{grid-template-columns:1fr;gap:28px}.mcd-material-image{aspect-ratio:1.4}.mcd-heading{grid-template-columns:1fr;gap:24px}.mcd-toolbar{align-items:start;flex-direction:column}}\n@container(max-width:560px){.mcd section{padding:40px 0}.mcd-grid{grid-template-columns:1fr;gap:30px}.mcd-photo{aspect-ratio:1.1}.mcd-material-image{aspect-ratio:1}.mcd-prep-grid{grid-template-columns:1fr}.mcd-prep-grid article:first-child{grid-column:auto}.mcd-heading{margin-bottom:26px}.mcd-material-copy>div[aria-live]{min-height:0}.mcd h3{font-size:21px}}\n@media(prefers-reduced-motion:reduce){.mcd *{transition:none!important;animation:none!important}}\n",
"\n.mip-client-hero{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px 48px;padding-top:64px;align-items:center}\n.mip-client-copy h1{font-size:clamp(48px,6.4cqi,82px);max-width:12ch}\n.mip-client-hero-photo{position:relative;height:570px;overflow:hidden;border-radius:140px 4px 4px 4px}\n.mip-client-hero-photo img{object-fit:cover}\n.mip-client-hero-photo>span{position:absolute;bottom:24px;left:24px;right:24px;padding:15px 18px;background:#F5F5FA;color:#2E3BFF;font-size:9px;letter-spacing:.12em}\n.mip-client-hero>.mip-client-card{grid-column:1/-1;border-radius:4px;box-shadow:none;background:#F5F5FA;padding:22px 28px}\n.mip-client-hero .mip-client-steps{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}\n.mip-client-hero .mip-client-step{display:block;border:0;padding:18px 0 8px}\n.mip-client-hero .mip-client-step-num{display:block;margin-bottom:12px;color:#2E3BFF}\n.mip-client-hero .mip-client-step-tag{display:block;margin-top:12px}\n.mip-gallery-hero{padding-top:64px;padding-bottom:96px;gap:64px;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}\n.mip-gallery-copy h1{font-size:clamp(50px,6.7cqi,86px)}\n.mip-gallery-visual{height:650px;padding:0 0 44px 0}\n.mip-gallery-visual>img{border-radius:160px 4px 4px 4px}\n.mip-image-note{left:-24px;bottom:0;background:#F5F5FA}\n.mip-support-hero{padding-top:64px;gap:64px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}\n.mip-support-hero>div:first-child h1{font-size:clamp(54px,7cqi,90px);max-width:9ch}\n.mip-help-card{padding:0 0 28px;min-height:0;border-radius:130px 4px 4px 4px;background:#F5F5FA}\n.mip-help-card .mip-support-cover{height:300px;object-fit:cover;margin-bottom:28px}\n.mip-help-card>span,.mip-help-card>h2,.mip-help-card>p,.mip-help-card>a{margin-left:28px;margin-right:28px}\n.mip-help-card>a{width:calc(100% - 56px)}\n.mip-help-mark{display:none}\n@container(max-width:900px){.mip-client-hero{gap:30px}.mip-client-hero-photo{height:460px}.mip-gallery-hero{gap:32px}.mip-gallery-visual{height:540px}.mip-support-hero{gap:32px}.mip-client-hero .mip-client-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@container(max-width:650px){.mip-client-hero,.mip-gallery-hero,.mip-support-hero{grid-template-columns:1fr;padding-top:40px;gap:30px}.mip-client-copy h1,.mip-gallery-copy h1,.mip-support-hero>div:first-child h1{font-size:clamp(44px,12cqi,66px)}.mip-client-hero-photo{height:370px;border-top-left-radius:100px}.mip-client-hero>.mip-client-card{padding:20px}.mip-client-hero .mip-client-steps{gap:18px}.mip-gallery-visual{height:430px;margin-left:0;padding-right:0}.mip-gallery-visual>img{border-top-left-radius:110px}.mip-image-note{left:12px;width:190px}.mip-gallery-orbit{right:8px}.mip-help-card .mip-support-cover{height:270px}.mip-support-hero{padding-bottom:56px}}\n",
].join(String.fromCharCode(10))
