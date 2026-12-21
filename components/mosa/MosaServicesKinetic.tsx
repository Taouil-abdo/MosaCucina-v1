import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { setSiteLang, useSiteLang } from "@/lib/lang"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"

const IMG = (id: string) => "https://framerusercontent.com/images/" + id + ".png"

const URLS = {
    home: ROUTES.home,
    services: ROUTES.services,
    realisations: ROUTES.realisations,
    about: ROUTES.about,
    contact: ROUTES.contact,
    studio: ROUTES.studio,
}

const GALLERY = [
    IMG("RXv1A7UbCNyxbJun5iZMj3fHik"),
    IMG("mOYX9yxSxMvyPkBzaOt6pdxPWY"),
    IMG("0dNzeaeSBST0cmXnrmSlklZA"),
    IMG("XCHNYtWCAkMW4qd1Nn7kKnR2YrA"),
    IMG("rwQxW4KeF0s2m7RSnJvhkF2aQ"),
    IMG("2xTK2ckfi8WE4feUxUcZ1oqiSVI"),
    IMG("fsouwLH9JzKML6huNPLuYPNNzG4"),
    IMG("7uj3dL9OOdVCUAY1rsMh7hTk8k"),
    IMG("G1rI61ULB9reWp76OgwPxwclPxI"),
    IMG("wNbGL6OJ4URHnbhfYjOhlN0WI"),
    IMG("KHboheavT0RowBhFTx1YTxS3yk"),
    IMG("GW04O40LxNtz8LiZTLI9wNnOao"),
]

type Ch = {
    name: string
    title: string
    text: string
    alt: string
    points: string[]
    specs: [string, string][]
    cta: string
}

const CHAPTERS: { img: string; fr: Ch; en: Ch }[] = [
    {
        img: IMG("EPIGA6u0DlpjxCwwiq5OJ4LXUk"),
        fr: {
            name: "Cuisines",
            title: "L’îlot sculptural, la précision invisible.",
            text: "Une cuisine pensée pour recevoir. Les volumes cachent les zones de préparation, les portes escamotables et des coulisses à fermeture amortie.",
            alt: "Cuisine sur mesure Mosa Cucina",
            points: [
                "Onglets à 45° et veinage continu sur les angles",
                "Îlots en marbre Calacatta, quartzite ou granit flammé",
                "Portes rentrantes sans emprise au sol",
                "Électroménager Gaggenau et Bora encastré à fleur",
            ],
            specs: [
                ["Structure", "Panneaux hydrofuges haute densité 19 mm"],
                ["Coulisses", "Blum Legrabox, acier brossé"],
                ["Plans", "Marbre de Carrare, Taj Mahal ou Dekton 20 mm"],
            ],
            cta: "Démarrer ma cuisine",
        },
        en: {
            name: "Kitchens",
            title: "The sculptural island, invisible precision.",
            text: "A kitchen designed for entertaining. The volumes hide the prep areas, the pocket doors and the soft-close runners.",
            alt: "Bespoke Mosa Cucina kitchen",
            points: [
                "45° mitred corners with continuous grain",
                "Islands in Calacatta marble, quartzite or flamed granite",
                "Pocket doors with no floor footprint",
                "Gaggenau and Bora appliances fitted flush",
            ],
            specs: [
                ["Structure", "High-density moisture-resistant 19 mm panels"],
                ["Runners", "Blum Legrabox, brushed steel"],
                ["Worktops", "Carrara, Taj Mahal or Dekton marble, 20 mm"],
            ],
            cta: "Start my kitchen",
        },
    },
    {
        img: IMG("GW04O40LxNtz8LiZTLI9wNnOao"),
        fr: {
            name: "Dressings",
            title: "Le dressing comme une pièce en soi.",
            text: "Un volume feutré, fermé comme un écrin. Verre fumé, laiton brossé et éclairage intégré dessinent une penderie où chaque chose a sa place.",
            alt: "Dressing sur mesure Mosa Cucina",
            points: [
                "Portes coulissantes et battantes en verre fumé",
                "Tiroirs amortis et éclairage LED intégré",
                "Penderies, étagères et niches pour accessoires",
                "Angles et renfoncements exploités au millimètre",
            ],
            specs: [
                ["Structure", "Panneaux 19 mm, finition mate ou laquée"],
                ["Coulisses", "Blum ou Häfele à fermeture amortie"],
                ["Éclairage", "LED intégrée, détecteur d’ouverture"],
            ],
            cta: "Démarrer mon dressing",
        },
        en: {
            name: "Wardrobes",
            title: "The wardrobe as a room of its own.",
            text: "A hushed volume, closed like a jewel box. Smoked glass, brushed brass and built-in lighting compose a wardrobe where everything has its place.",
            alt: "Bespoke Mosa Cucina wardrobe",
            points: [
                "Sliding and hinged doors in smoked glass",
                "Soft-close drawers and integrated LED lighting",
                "Hanging rails, shelves and niches for accessories",
                "Corners and recesses used to the millimetre",
            ],
            specs: [
                ["Structure", "19 mm panels, matte or lacquered finish"],
                ["Runners", "Blum or Häfele, soft-close"],
                ["Lighting", "Integrated LED, door-triggered"],
            ],
            cta: "Start my wardrobe",
        },
    },
    {
        img: IMG("Bm0BJJ43IDMfp7F6NpIXdlH0"),
        fr: {
            name: "Mobilier",
            title: "Bibliothèques, consoles et pièces uniques.",
            text: "Des meubles dessinés pour votre pièce et vos murs : bibliothèques, consoles, meubles TV et pièces uniques, sculptés dans le noyer ou le chêne massif.",
            alt: "Mobilier sur mesure Mosa Cucina",
            points: [
                "Bibliothèques et rangements muraux sur mesure",
                "Tables, consoles et meubles TV en noyer",
                "Chêne massif, placage noyer Canaletto ou laque mate",
                "Pièces uniques dessinées avec votre architecte",
            ],
            specs: [
                ["Bois", "Noyer Canaletto, chêne massif teinté"],
                ["Assemblage", "Tenons et queues d’aronde apparentes"],
                ["Finition", "Huile naturelle ou vernis mat"],
            ],
            cta: "Démarrer mon meuble",
        },
        en: {
            name: "Furniture",
            title: "Bookcases, consoles and one-off pieces.",
            text: "Furniture drawn for your room and your walls: bookcases, consoles, TV units and one-off pieces, carved in walnut or solid oak.",
            alt: "Bespoke Mosa Cucina furniture",
            points: [
                "Bespoke bookcases and wall storage",
                "Tables, consoles and TV units in walnut",
                "Solid oak, Canaletto walnut veneer or matte lacquer",
                "One-off pieces drawn with your architect",
            ],
            specs: [
                ["Wood", "Canaletto walnut, stained solid oak"],
                ["Joinery", "Visible tenons and dovetails"],
                ["Finish", "Natural oil or matte varnish"],
            ],
            cta: "Start my piece",
        },
    },
]

const T = {
    fr: {
        aria: "Services Mosa Cucina",
        langLabel: "Langue",
        menu: "Menu",
        close: "Fermer",
        nav: ["Services", "Réalisations", "À propos", "Contact"],
        navUrls: [URLS.services, URLS.realisations, URLS.about, URLS.contact],
        heroKicker: "01 / Services — Mosa Cucina",
        heroMeta: "Dessin & pose sur place\nCasablanca, Maroc",
        h1: ["Cuisines,", "dressings et", "mobilier sur mesure."],
        lead: "Trois métiers, une seule équipe. Chaque cuisine, chaque dressing et chaque meuble est dessiné avec vous, puis réalisé à la main et posé chez vous par la même équipe.",
        start: "Démarrer un projet",
        seeWork: "Voir les réalisations",
        scroll: "Faites défiler",
        heroImgCap: ["Îlot en marbre", "Façades en noyer", "Lumière en laiton"],
        marquee: ["Cuisines", "Dressings", "Mobilier", "Sur mesure", "Fait à la main", "Casablanca · Marrakech · Rabat"],
        sEye: "02 / Nos métiers",
        sTitle: ["Ce que comprend", "chaque métier."],
        sLead: "Du premier relevé à la pose, les mêmes mains vous suivent. Pas de sous-traitance opaque, pas de surprise sur la finition.",
        method: "Voir la méthode",
        pEye: "03 / Méthode",
        pTitle: ["Quatre semaines,", "un seul interlocuteur."],
        pLead: "La même équipe vous suit du premier relevé à la réception. Rien ne change de main, rien ne se perd en route.",
        acts: [
            ["01", "L’espace", "On écoute la pièce.", "Cotes, lumière, circulation : le projet part de chez vous, pas d’un catalogue."],
            ["02", "Le dessin", "On met la matière sur la table.", "Vous touchez les chants, les poignées, les pierres. On arrête la finition ensemble."],
            ["03", "La pose", "On assemble, on règle, on nettoie.", "Chaque caisson est assemblé, posé et réglé sur place, chez vous."],
        ],
        pScroll: "Défilez pour explorer",
        matEye: "04 / Matières",
        matTitle: ["Ce que la main", "reconnaît."],
        matLead: "Les matières que vous touchez au showroom avant de choisir. Pas d’échantillon plastique, pas de rendu approximatif.",
        matImgCap: "Nuancier des finitions",
        matBand: ["Noyer", "Marbre", "Laiton brossé", "Verre fumé", "Coulisses Blum", "Fait main au Maroc"],
        galEye: "05 / En images",
        galTitle: ["Chez nos clients,", "en images."],
        faqEye: "06 / Questions fréquentes",
        faqTitle: ["Vos questions,", "nos réponses."],
        faq: [
            ["Combien coûte un projet sur mesure ?", "Après le premier relevé, vous recevez un devis ferme, poste par poste : meubles, plans de travail, mécanismes et pose. Aucun supplément surprise en cours de chantier."],
            ["Combien de temps faut-il ?", "Comptez 6 à 8 semaines entre le devis signé et la pose, selon la pièce et les finitions choisies. Le planning vous est donné dès la validation du plan."],
            ["Que couvre la garantie ?", "10 ans sur la structure et les mécanismes, coulisses Blum comprises. Si quelque chose bouge, nous revenons régler."],
            ["Dans quelles villes intervenez-vous ?", "Casablanca, Marrakech, Rabat et Tanger pour la prise de mesures et la pose. Le showroom est à Casablanca."],
            ["Puis-je voir les matières avant de choisir ?", "Oui — c’est même le principe. Noyer, marbre, laiton brossé et verre fumé se touchent au showroom avant que la finition soit arrêtée."],
            ["Travaillez-vous avec mon architecte ?", "Régulièrement. Nous dessinons d’après ses plans ou avec lui en direct, et nous calons chaque implantation sur vos murs et vos angles."],
        ],
        cEye: "07 / Votre prochain projet",
        cTitle: ["Créons-la", "ensemble."],
        cLead: "Une pièce, une maison, un plan d’architecte. Dites-nous où vous en êtes : nous revenons vers vous avec les bonnes questions.",
        cStart: "Démarrer un projet",
        cWa: "Écrire sur WhatsApp",
        cLabels: ["Écrire", "Appeler", "Suivre"],
        cMail: "bonjour@mosacucina.ma",
        cPhone: "+212 662 585 897",
        cInsta: "@mosa.cucina",
        cFoot: ["Mosa Cucina — Cuisines et mobilier sur mesure, faits main chez vous", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Retour en haut",
        basedIn: "Basé à Casablanca, Maroc",
        menuTitle: "Navigation",
        menuContact: "Démarrer un projet",
    },
    en: {
        aria: "Mosa Cucina services",
        langLabel: "Language",
        menu: "Menu",
        close: "Close",
        nav: ["Services", "Work", "About", "Contact"],
        navUrls: [URLS.services, URLS.realisations, URLS.about, URLS.contact],
        heroKicker: "01 / Services — Mosa Cucina",
        heroMeta: "Design & build\nCasablanca, Morocco",
        h1: ["Kitchens,", "wardrobes and", "bespoke furniture."],
        lead: "Three crafts, one team. Every kitchen, wardrobe and piece of furniture is drawn with you, then built by hand and installed in your home by the same team.",
        start: "Start a project",
        seeWork: "See the work",
        scroll: "Scroll",
        heroImgCap: ["Marble island", "Walnut fronts", "Brass light"],
        marquee: ["Kitchens", "Wardrobes", "Furniture", "Bespoke", "Handmade", "Casablanca · Marrakech · Rabat"],
        sEye: "02 / Our crafts",
        sTitle: ["What each craft", "includes."],
        sLead: "From the first measurement to the install, the same hands follow you. No opaque subcontracting, no surprise on the finish.",
        method: "See the method",
        pEye: "03 / Method",
        pTitle: ["One team,", "from sketch to key."],
        pLead: "The same team follows you from the first measurement to the handover. Nothing changes hands, nothing gets lost on the way.",
        acts: [
            ["01", "Space", "We listen to the room.", "Measurements, light, circulation: the project starts in your home, not in a catalogue."],
            ["02", "Drawing", "We put the material on the table.", "You touch the edges, the handles, the stone. We settle the finish together."],
            ["03", "Install", "We assemble, adjust, clean.", "Every unit is assembled, installed and adjusted on site, in your home."],
        ],
        pScroll: "Scroll to explore",
        matEye: "04 / Materials",
        matTitle: ["What the hand", "recognises."],
        matLead: "The materials you touch in the showroom before deciding. No plastic samples, no rough renders.",
        matImgCap: "Finish swatches",
        matBand: ["Walnut", "Marble", "Brushed brass", "Smoked glass", "Blum runners", "Handmade in Morocco"],
        galEye: "05 / In pictures",
        galTitle: ["In our clients’ homes,", "in pictures."],
        faqEye: "06 / Questions",
        faqTitle: ["Your questions,", "our answers."],
        faq: [
            ["How much does a bespoke project cost?", "After the first measurement, you receive a fixed quote, line by line: furniture, worktops, hardware and installation. No surprise extras midway."],
            ["How long does it take?", "Allow 6 to 8 weeks between the signed quote and installation, depending on the room and finishes. The schedule is set once the plan is approved."],
            ["What does the warranty cover?", "10 years on the structure and the hardware, Blum runners included. If anything moves, we come back to adjust it."],
            ["Which cities do you work in?", "Casablanca, Marrakech, Rabat and Tangier for measurements and installation. The showroom is in Casablanca."],
            ["Can I see the materials before deciding?", "Yes — that is the point. Walnut, marble, brushed brass and smoked glass are touched in the showroom before the finish is settled."],
            ["Do you work with my architect?", "Regularly. We draw from their plans or directly with them, and set every layout on your walls and angles."],
        ],
        cEye: "07 / Your next project",
        cTitle: ["Let’s build", "it together."],
        cLead: "A room, a house, an architect’s plan. Tell us where you are: we come back with the right questions.",
        cStart: "Start a project",
        cWa: "Message on WhatsApp",
        cLabels: ["Write", "Call", "Follow"],
        cMail: "bonjour@mosacucina.ma",
        cPhone: "+212 662 585 897",
        cInsta: "@mosa.cucina",
        cFoot: ["Mosa Cucina — Kitchens and bespoke furniture, handmade in your home", "Casablanca · Marrakech · Rabat"],
        cLegal: "© 2026 Mosa Cucina",
        cTop: "Back to top",
        basedIn: "Based in Casablanca, Morocco",
        menuTitle: "Navigation",
        menuContact: "Start a project",
    },
}

const CSS = String.raw`
.rk{--bg:#F0F0F7;--ink:#111219;--accent:#2E3BFF;--mut:#6F707D;--mut2:#A2A3B0;--line:#E2E2EB;--card:#FFFFFF;--e:cubic-bezier(.22,1,.36,1);container-type:inline-size;position:relative;width:100%;background:var(--bg);color:var(--ink);font-family:"Inter",system-ui,-apple-system,sans-serif;font-weight:400;-webkit-font-smoothing:antialiased;overflow-x:clip}
.rk *{box-sizing:border-box;margin:0;padding:0}
:where(.rk) a{color:inherit;text-decoration:none}
.rk img{display:block;max-width:100%}
.rk ::selection{background:var(--accent);color:#fff}
.rk button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
.rk-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:clamp(20px,4cqw,64px);padding-right:clamp(20px,4cqw,64px)}

/* ---------- micro label ---------- */
.rk-lab{display:flex;align-items:center;gap:1.2cqw;font-size:clamp(9px,0.72cqw,11px);letter-spacing:.32cqw;text-transform:uppercase;color:var(--mut);font-weight:500;white-space:nowrap}
.rk-lab i{font-style:normal;color:var(--accent)}
.rk-lab--inv{color:var(--mut2)}
.rk-lab--inv i{color:#8FA0FF}

/* ---------- display type ---------- */
.rk-disp{font-weight:500;letter-spacing:-.035em;line-height:.98;text-transform:none}
.rk-line{display:block;overflow:hidden;padding-bottom:.06em;margin-bottom:-.06em}
.rk-line>span{display:block;transform:translateY(115%);transition:transform 1s var(--e)}
.rk-in .rk-line>span,.rk-static .rk-line>span{transform:none}
.rk-echo{position:relative}
.rk-echo::after{content:attr(data-echo);position:absolute;inset:0;color:transparent;-webkit-text-stroke:1px rgba(17,18,25,.14);transform:translate(2.5%,3.5%);pointer-events:none;user-select:none;white-space:pre-wrap}

/* ---------- reveal ---------- */
.rk-rv{opacity:0;transform:translateY(28px);transition:opacity .9s var(--e),transform .9s var(--e)}
.rk-in.rk-rv,.rk-static .rk-rv{opacity:1;transform:none}

/* ---------- image clip reveal ---------- */
.rk-clip .ph{clip-path:inset(0 0 100% 0);transition:clip-path 1.1s var(--e)}
.rk-clip.rk-in .ph{clip-path:inset(0 0 0% 0)}
.rk-clip .ph img{transform:scale(1.18);transition:transform 1.4s var(--e)}
.rk-clip.rk-in .ph img{transform:scale(1)}
.rk-static .rk-clip .ph{clip-path:none}
.rk-static .rk-clip .ph img{transform:none}

/* ---------- grain ---------- */
.rk-grain{position:fixed;inset:-50%;width:200%;height:200%;pointer-events:none;z-index:90;opacity:.05;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");animation:rkGrain 8s steps(10) infinite}
@keyframes rkGrain{0%,100%{transform:translate(0,0)}10%{transform:translate(-5%,-8%)}30%{transform:translate(3%,-12%)}50%{transform:translate(8%,4%)}70%{transform:translate(-9%,6%)}90%{transform:translate(4%,10%)}}

/* ---------- custom cursor ---------- */
.rk-cur{position:fixed;left:0;top:0;width:34px;height:34px;border:1px solid rgba(46,59,255,.55);border-radius:50%;pointer-events:none;z-index:120;transition:width .3s var(--e),height .3s var(--e),background-color .3s var(--e),border-color .3s var(--e);mix-blend-mode:multiply}
.rk-cur.on{width:64px;height:64px;background:rgba(46,59,255,.08);border-color:var(--accent)}
.rk-cur.hide{opacity:0;transition:opacity .3s}
@media (pointer:coarse){.rk-cur{display:none}}

/* ---------- preloader ---------- */
.rk-boot{position:fixed;inset:0;z-index:1300;background:var(--bg);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(20px,4cqw,56px);transition:transform 1s var(--e)}
.rk-boot.out{transform:translateY(-101%)}
.rk-boot-top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
.rk-boot-word{font-size:clamp(28px,5cqw,72px);font-weight:500;letter-spacing:-.03em;line-height:1}
.rk-boot-meta{font-size:clamp(9px,.8cqw,11px);letter-spacing:.3cqw;text-transform:uppercase;color:var(--mut)}
.rk-boot-bar{height:1px;background:var(--line);position:relative;overflow:hidden}
.rk-boot-bar i{position:absolute;inset:0;background:var(--accent);transform-origin:left;transform:scaleX(0)}
.rk-boot-count{font-size:clamp(10px,.85cqw,12px);letter-spacing:.25cqw;color:var(--mut);font-variant-numeric:tabular-nums}

/* ---------- header ---------- */
.rk-head{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:clamp(14px,2cqw,26px) clamp(20px,4cqw,64px);transition:background-color .4s var(--e),backdrop-filter .4s var(--e)}
.rk-head.scrolled{background:rgba(240,240,247,.78);-webkit-backdrop-filter:blur(16px) saturate(140%);backdrop-filter:blur(16px) saturate(140%);border-bottom:1px solid var(--line)}
.rk-brand{font-size:clamp(13px,1.05cqw,16px);font-weight:600;letter-spacing:-.01em;display:flex;align-items:baseline;gap:.6cqw}
.rk-brand em{font-style:normal;font-weight:400;color:var(--mut)}
.rk-head-r{display:flex;align-items:center;gap:clamp(10px,1.4cqw,20px)}
.rk-navlinks{display:flex;gap:clamp(12px,1.8cqw,28px)}
.rk-navlinks a{font-size:clamp(10px,.85cqw,12.5px);letter-spacing:.14cqw;text-transform:uppercase;color:var(--ink);opacity:.72;transition:opacity .25s}
.rk-navlinks a:hover{opacity:1}
.rk-menu-btn{display:inline-flex;align-items:center;gap:.7cqw;font-size:clamp(10px,.85cqw,12.5px);letter-spacing:.18cqw;text-transform:uppercase;padding:.7cqw 1.4cqw;border:1px solid var(--ink);border-radius:999px;transition:background-color .3s,color .3s,border-color .3s}
.rk-menu-btn:hover{background:var(--ink);color:var(--bg)}
.rk-lang{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden}
.rk-lang button{font-size:clamp(9px,.75cqw,11px);letter-spacing:.1cqw;padding:.5cqw .9cqw;color:var(--mut);transition:background-color .25s,color .25s}
.rk-lang button.on{background:var(--ink);color:var(--bg)}
@media (max-width:900px){.rk-navlinks{display:none}}

/* ---------- menu overlay ---------- */
.rk-menu{position:fixed;inset:0;z-index:150;background:var(--ink);color:var(--bg);display:flex;flex-direction:column;justify-content:space-between;padding:clamp(20px,4cqw,56px);clip-path:inset(0 0 100% 0);transition:clip-path .8s var(--e),visibility 0s .8s;visibility:hidden}
.rk-menu.open{clip-path:inset(0 0 0% 0);visibility:visible;transition:clip-path .8s var(--e)}
.rk-menu-top{display:flex;justify-content:space-between;align-items:center}
.rk-menu-close{font-size:clamp(10px,.85cqw,12.5px);letter-spacing:.18cqw;text-transform:uppercase;border:1px solid rgba(240,240,247,.4);border-radius:999px;padding:.7cqw 1.4cqw;transition:border-color .3s}
.rk-menu-close:hover{border-color:var(--bg)}
.rk-menu-links{display:flex;flex-direction:column}
.rk-menu-links a{font-size:clamp(34px,7.5cqw,110px);font-weight:500;letter-spacing:-.03em;line-height:1.08;display:flex;align-items:baseline;gap:2cqw;padding:.35cqw 0;opacity:0;transform:translateY(40px);transition:opacity .7s var(--e),transform .7s var(--e),color .3s;transition-delay:0ms}
.rk-menu.open .rk-menu-links a{opacity:1;transform:none}
.rk-menu-links a small{font-size:clamp(9px,.8cqw,12px);letter-spacing:.3cqw;color:var(--mut2);font-weight:400}
.rk-menu-links a:hover{color:#8FA0FF}
.rk-menu-bot{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap}
.rk-menu-mail{font-size:clamp(14px,1.6cqw,22px);letter-spacing:-.01em}
.rk-menu-mail a:hover{color:#8FA0FF}
.rk-menu-note{font-size:clamp(9px,.8cqw,11px);letter-spacing:.28cqw;text-transform:uppercase;color:var(--mut2)}

/* ---------- hero ---------- */
.rk-hero{min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(96px,13cqw,170px) 0 clamp(24px,3cqw,44px);position:relative}
.rk-hero-top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;margin-bottom:auto;padding-top:clamp(10px,4cqw,60px)}
.rk-hero-meta{font-size:clamp(9px,.8cqw,11px);letter-spacing:.26cqw;text-transform:uppercase;color:var(--mut);line-height:1.9;text-align:right;white-space:pre-line}
.rk-hero h1{font-size:clamp(46px,10.5cqw,170px)}
.rk-hero-sub{display:grid;grid-template-columns:1.2fr .8fr;gap:clamp(20px,4cqw,80px);align-items:end;margin-top:clamp(28px,4cqw,64px)}
.rk-hero-lead{font-size:clamp(13px,1.25cqw,18px);line-height:1.65;color:var(--mut);max-width:52ch;text-wrap:pretty}
.rk-hero-acts{display:flex;gap:12px;flex-wrap:wrap}
.rk-btn{display:inline-flex;align-items:center;gap:.8cqw;height:clamp(46px,4.4cqw,58px);padding:0 clamp(18px,2cqw,30px);border-radius:999px;background:var(--ink);color:var(--bg);font-size:clamp(11px,.95cqw,14px);letter-spacing:.08cqw;font-weight:500;transition:background-color .3s,color .3s,transform .15s var(--e);white-space:nowrap}
.rk-btn:hover{background:var(--accent)}
.rk-btn:active{transform:scale(.97)}
.rk-btn--ghost{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px rgba(17,18,25,.35)}
.rk-btn--ghost:hover{background:rgba(17,18,25,.05);color:var(--ink)}
.rk-hero-scroll{display:flex;align-items:center;gap:1cqw;font-size:clamp(9px,.8cqw,11px);letter-spacing:.3cqw;text-transform:uppercase;color:var(--mut2)}
.rk-hero-scroll i{display:block;width:1px;height:clamp(30px,3.4cqw,48px);background:linear-gradient(var(--mut2),transparent);animation:rkDrop 1.8s var(--e) infinite}
@keyframes rkDrop{0%{transform:scaleY(0);transform-origin:top}45%{transform:scaleY(1);transform-origin:top}55%{transform:scaleY(1);transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
.rk-hero-img{margin-top:clamp(28px,4cqw,56px);position:relative}
.rk-hero-img .ph{position:relative;border-radius:clamp(12px,1.4cqw,22px);overflow:hidden;aspect-ratio:21/9;background:#E4E4EE}
.rk-hero-img img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--e)}
.rk-hero-img:hover img{transform:scale(1.03)}
.rk-hero-img .cap{position:absolute;left:clamp(12px,1.6cqw,24px);bottom:clamp(12px,1.6cqw,24px);z-index:90;display:flex;gap:clamp(10px,1.6cqw,24px);flex-wrap:wrap}
.rk-hero-img .cap span{font-size:clamp(9px,.75cqw,11px);letter-spacing:.24cqw;text-transform:uppercase;color:#fff;background:rgba(17,18,25,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.7cqw 1.2cqw;border-radius:999px}
@media (max-width:900px){.rk-hero-sub{grid-template-columns:1fr}.rk-hero-scroll{align-items:flex-start}}

/* ---------- hero 3D stage ---------- */
.rk-hero3d{position:absolute;z-index:5;right:clamp(8px,4cqw,72px);top:clamp(88px,11cqw,150px);width:clamp(300px,42cqw,620px);height:clamp(300px,50svh,540px);perspective:1600px;pointer-events:none;display:none}
@media (min-width:901px){.rk:not(.rk-static) .rk-hero3d{display:block}.rk:not(.rk-static) .rk-hero-img{display:none}}
.rk-h3d-card{position:absolute;border-radius:clamp(12px,1.4cqw,20px);overflow:hidden;background:var(--card);border:1px solid var(--line);box-shadow:0 30px 80px -24px rgba(17,18,25,.35);will-change:transform;backface-visibility:hidden}
.rk-h3d-card img{width:100%;height:100%;object-fit:cover}
.rk-h3d-card .ph{position:absolute;inset:0}
.rk-h3d-a{left:36%;top:2%;width:58%;aspect-ratio:4/3}
.rk-h3d-b{left:-4%;top:50%;width:46%;aspect-ratio:3/4}
.rk-h3d-c{left:58%;top:54%;width:40%;aspect-ratio:1/1}
.rk-h3d-spec{left:6%;top:6%;width:30%;aspect-ratio:4/5;background:var(--ink);color:var(--bg);border-color:transparent;display:flex;flex-direction:column;justify-content:flex-end;padding:clamp(12px,1.4cqw,20px);box-shadow:0 24px 60px -20px rgba(17,18,25,.45)}
.rk-h3d-spec .sl{font-size:clamp(8px,.68cqw,10px);letter-spacing:.3cqw;text-transform:uppercase;color:var(--mut2);margin-bottom:.9cqw}
.rk-h3d-spec .st{font-size:clamp(11px,.95cqw,14px);font-weight:600;letter-spacing:-.01em;line-height:1.35}
.rk-h3d-spec .sn{font-size:clamp(8px,.7cqw,10.5px);letter-spacing:.18cqw;color:#8FA0FF;margin-top:.6cqw;text-transform:uppercase}
.rk-h3d-a .cap{position:absolute;left:clamp(10px,1.2cqw,16px);bottom:clamp(10px,1.2cqw,16px);display:flex;gap:clamp(8px,1cqw,14px);flex-wrap:wrap;z-index:3}
.rk-h3d-a .cap span{font-size:clamp(8px,.68cqw,10px);letter-spacing:.22cqw;text-transform:uppercase;color:#fff;background:rgba(17,18,25,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.6cqw 1cqw;border-radius:999px}
@media (prefers-reduced-motion:reduce){.rk-hero3d{display:none!important}.rk:not(.rk-static) .rk-hero-img{display:block!important}}

/* ---------- marquee ---------- */
.rk-mq{overflow:hidden;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:clamp(14px,2cqw,28px) 0;position:relative}
.rk-mq-in{display:flex;width:max-content;animation:rkMq 30s linear infinite}
.rk-mq-in>span{display:flex}
.rk-mq-in span{font-size:clamp(22px,3.4cqw,54px);font-weight:500;letter-spacing:-.02em;white-space:nowrap;padding-right:3cqw;color:var(--ink)}
.rk-mq-in span i{font-style:normal;color:var(--accent);padding:0 1.5cqw}
@keyframes rkMq{to{transform:translateX(-50%)}}

/* ---------- gallery marquee ---------- */
.rk-gal{overflow:hidden;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:clamp(18px,2.4cqw,36px) 0;position:relative}
.rk-gal-in{display:flex;gap:clamp(12px,1.6cqw,24px);width:max-content;animation:rkGal 55s linear infinite;will-change:transform}
.rk-gal:hover .rk-gal-in{animation-play-state:paused}
@keyframes rkGal{to{transform:translateX(-50%)}}
.rk-gal-it{position:relative;height:clamp(180px,30cqw,420px);aspect-ratio:4/3;border-radius:clamp(10px,1.2cqw,18px);overflow:hidden;background:#E4E4EE;flex:none}
.rk-gal-it img{width:100%;height:100%;object-fit:cover;transition:transform .8s var(--e)}
.rk-gal-it:hover img{transform:scale(1.06)}
.rk-gal-it i{position:absolute;left:clamp(10px,1.2cqw,16px);bottom:clamp(10px,1.2cqw,16px);font-style:normal;font-size:clamp(9px,.75cqw,11px);letter-spacing:.22cqw;color:#fff;background:rgba(17,18,25,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.6cqw 1.1cqw;border-radius:999px;font-variant-numeric:tabular-nums}

/* ---------- sections ---------- */
.rk-sec{padding:clamp(70px,10cqw,160px) 0;position:relative}
.rk-sec-head{display:flex;justify-content:space-between;align-items:flex-end;gap:clamp(20px,4cqw,80px);margin-bottom:clamp(36px,6cqw,96px)}
.rk-sec-head h2{font-size:clamp(36px,7.6cqw,120px)}
.rk-sec-side{max-width:34ch;font-size:clamp(12px,1.1cqw,16px);line-height:1.7;color:var(--mut);padding-bottom:.6cqw}

/* chapters */
.rk-chap{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(28px,5cqw,90px);align-items:center;padding:clamp(48px,7cqw,110px) 0;border-top:1px solid var(--line)}
.rk-chap:last-of-type{border-bottom:1px solid var(--line)}
.rk-chap--rev .rk-chap-media{order:2}
.rk-chap-media{position:relative}
.rk-chap-media .ph{position:relative;border-radius:clamp(14px,1.6cqw,26px);overflow:hidden;aspect-ratio:4/3;background:#E4E4EE}
.rk-chap-media img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--e)}
.rk-chap-media:hover img{transform:scale(1.045)}
.rk-chap-no{position:absolute;left:clamp(14px,1.8cqw,26px);top:clamp(14px,1.8cqw,26px);font-size:clamp(10px,.85cqw,13px);letter-spacing:.24cqw;color:#fff;background:rgba(17,18,25,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.6cqw 1.2cqw;border-radius:999px;font-variant-numeric:tabular-nums;z-index:2}
.rk-chap-body .rk-lab{margin-bottom:clamp(14px,2cqw,28px)}
.rk-chap-body h3{font-size:clamp(30px,4.4cqw,72px);font-weight:500;letter-spacing:-.03em;line-height:1.02;margin-bottom:clamp(14px,1.8cqw,26px)}
.rk-chap-body>p{font-size:clamp(13px,1.15cqw,17px);line-height:1.7;color:var(--mut);max-width:52ch;margin-bottom:clamp(20px,2.4cqw,36px)}
.rk-chap-points{list-style:none;display:flex;flex-direction:column;gap:clamp(8px,.9cqw,13px);margin-bottom:clamp(22px,2.6cqw,40px)}
.rk-chap-points li{display:flex;gap:clamp(10px,1.2cqw,18px);font-size:clamp(12px,1.05cqw,15px);line-height:1.55;color:var(--ink);align-items:baseline}
.rk-chap-points li::before{content:"";flex:none;width:7px;height:7px;border-radius:50%;background:var(--accent);transform:translateY(-1px)}
.rk-chap-specs{border-top:1px solid var(--line);margin-bottom:clamp(22px,2.6cqw,40px)}
.rk-chap-specs>div{display:flex;justify-content:space-between;gap:16px;padding:clamp(9px,1cqw,14px) 0;border-bottom:1px solid var(--line);font-size:clamp(11px,.95cqw,14px)}
.rk-chap-specs>div b{font-weight:600;letter-spacing:.04em;text-transform:uppercase;font-size:clamp(9px,.78cqw,12px);color:var(--mut);padding-top:2px}
.rk-chap-specs>div span{text-align:right;color:var(--ink)}
.rk-chap-cta{display:inline-flex;align-items:center;gap:.7cqw;font-size:clamp(11px,.95cqw,14px);letter-spacing:.1cqw;font-weight:600;text-transform:uppercase;transition:gap .3s var(--e),color .3s}
.rk-chap-cta:hover{gap:1.2cqw;color:var(--accent)}
@media (max-width:900px){.rk-chap{grid-template-columns:1fr}.rk-chap--rev .rk-chap-media{order:0}}

/* process */
.rk-proc{display:grid;grid-template-columns:auto 1fr;gap:clamp(30px,6cqw,120px);align-items:start}
.rk-vtext{writing-mode:vertical-rl;font-size:clamp(40px,7cqw,110px);font-weight:500;letter-spacing:-.02em;color:transparent;-webkit-text-stroke:1px rgba(17,18,25,.35);line-height:1;position:sticky;top:20vh;user-select:none}
.rk-acts{display:flex;flex-direction:column}
.rk-act{display:grid;grid-template-columns:auto 1fr;gap:clamp(20px,3cqw,60px);padding:clamp(26px,3.6cqw,56px) 0;border-top:1px solid var(--line)}
.rk-act:last-child{border-bottom:1px solid var(--line)}
.rk-act .no{font-size:clamp(11px,.9cqw,14px);letter-spacing:.24cqw;color:var(--accent);font-weight:600;padding-top:.6cqw}
.rk-act h3{font-size:clamp(22px,2.6cqw,42px);font-weight:500;letter-spacing:-.025em;margin-bottom:.6cqw}
.rk-act .lead2{font-size:clamp(13px,1.15cqw,17px);color:var(--ink);font-weight:500;margin-bottom:.5cqw}
.rk-act p{font-size:clamp(12px,1.05cqw,15px);line-height:1.7;color:var(--mut);max-width:58ch}
.rk-proc-foot{display:flex;justify-content:space-between;align-items:center;margin-top:clamp(26px,3cqw,48px);gap:20px;flex-wrap:wrap}
.rk-proc-count{font-size:clamp(10px,.85cqw,13px);letter-spacing:.26cqw;color:var(--mut2);font-variant-numeric:tabular-nums}
@media (max-width:900px){.rk-proc{grid-template-columns:1fr}.rk-vtext{position:static;writing-mode:horizontal-tb;-webkit-text-stroke:0;color:var(--mut2);font-size:clamp(28px,8cqw,54px)}}

/* materials */
.rk-mat{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5cqw,90px);align-items:center}
.rk-mat .ph{position:relative;border-radius:clamp(14px,1.6cqw,26px);overflow:hidden;aspect-ratio:4/3;background:#E4E4EE}
.rk-mat .ph img{width:100%;height:100%;object-fit:cover;transition:transform 1.1s var(--e)}
.rk-mat .ph:hover img{transform:scale(1.045)}
.rk-mat-cap{position:absolute;left:clamp(12px,1.6cqw,22px);bottom:clamp(12px,1.6cqw,22px);font-size:clamp(9px,.75cqw,11px);letter-spacing:.24cqw;text-transform:uppercase;color:#fff;background:rgba(17,18,25,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);padding:.7cqw 1.2cqw;border-radius:999px;z-index:2}
.rk-mat-body h2{font-size:clamp(34px,6cqw,100px);margin-bottom:clamp(14px,2cqw,28px)}
.rk-mat-body>p{font-size:clamp(13px,1.2cqw,17px);line-height:1.7;color:var(--mut);max-width:50ch;margin-bottom:clamp(24px,3cqw,48px)}
@media (max-width:900px){.rk-mat{grid-template-columns:1fr}}

/* tags */
.rk-tags{display:flex;gap:clamp(8px,1cqw,14px);flex-wrap:wrap}
.rk-tag{font-size:clamp(10px,.85cqw,13px);letter-spacing:.2cqw;text-transform:uppercase;padding:.9cqw 1.8cqw;border:1px solid var(--line);border-radius:999px;color:var(--mut);transition:border-color .3s,color .3s,background-color .3s}
.rk-tag:hover{border-color:var(--accent);color:var(--accent)}

/* faq */
.rk-faq{border-top:1px solid var(--line)}
.rk-faq-item{border-bottom:1px solid var(--line)}
.rk-faq-q{width:100%;display:grid;grid-template-columns:auto 1fr auto;gap:clamp(16px,3cqw,48px);align-items:baseline;text-align:left;padding:clamp(22px,3cqw,44px) 0;transition:padding-left .4s var(--e)}
.rk-faq-q:hover{padding-left:1.2cqw}
.rk-faq-q .no{font-size:clamp(10px,.85cqw,13px);letter-spacing:.24cqw;color:var(--accent);font-weight:600}
.rk-faq-q h3{font-size:clamp(18px,2.2cqw,36px);font-weight:500;letter-spacing:-.025em;line-height:1.15;transition:color .3s}
.rk-faq-item.open .rk-faq-q h3{color:var(--accent)}
.rk-faq-ic{width:clamp(34px,3.4cqw,48px);height:clamp(34px,3.4cqw,48px);border:1px solid var(--line);border-radius:50%;display:flex;align-items:center;justify-content:center;transition:transform .5s var(--e),background-color .3s,border-color .3s;flex:none;align-self:center}
.rk-faq-ic::before,.rk-faq-ic::after{content:"";position:absolute;width:12px;height:1px;background:currentColor;transition:transform .4s var(--e)}
.rk-faq-ic::after{transform:rotate(90deg)}
.rk-faq-item.open .rk-faq-ic{transform:rotate(135deg);background:var(--ink);color:var(--bg);border-color:var(--ink)}
.rk-faq-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s var(--e)}
.rk-faq-item.open .rk-faq-a{grid-template-rows:1fr}
.rk-faq-a>div{overflow:hidden}
.rk-faq-a p{font-size:clamp(13px,1.15cqw,16px);line-height:1.75;color:var(--mut);max-width:64ch;padding:0 0 clamp(26px,3.4cqw,52px) calc(clamp(10px,.85cqw,13px) + clamp(16px,3cqw,48px) + clamp(18px,2.2cqw,36px) + 1ch)}

/* contact — dark */
.rk-contact{background:var(--ink);color:var(--bg);position:relative;overflow:hidden}
.rk-contact::before{content:"";position:absolute;inset:0;background:radial-gradient(60cqw 40cqw at 80% 0%,rgba(46,59,255,.16),transparent 60%);pointer-events:none}
.rk-contact .rk-sec{padding-bottom:clamp(40px,5cqw,80px)}
.rk-contact h2{color:#F5F5FA}
.rk-contact .rk-sec-side{color:var(--mut2)}
.rk-contact-lead{font-size:clamp(14px,1.4cqw,20px);line-height:1.7;color:#C9CAD6;max-width:56ch;margin-top:clamp(14px,2cqw,24px)}
.rk-contact-acts{display:flex;gap:12px;flex-wrap:wrap;margin-top:clamp(28px,3.6cqw,52px)}
.rk-btn--w{background:var(--bg);color:var(--ink)}
.rk-btn--w:hover{background:var(--accent);color:#fff}
.rk-btn--inv{background:transparent;color:var(--bg);box-shadow:inset 0 0 0 1px rgba(240,240,247,.4)}
.rk-btn--inv:hover{background:rgba(240,240,247,.1);color:var(--bg)}
.rk-cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(18px,3cqw,48px);margin-top:clamp(50px,7cqw,110px);padding-top:clamp(28px,4cqw,56px);border-top:1px solid rgba(240,240,247,.14)}
.rk-cgrid b{display:block;font-size:clamp(9px,.78cqw,12px);letter-spacing:.28cqw;text-transform:uppercase;color:var(--mut2);font-weight:500;margin-bottom:clamp(8px,1cqw,14px)}
.rk-cgrid a{font-size:clamp(14px,1.5cqw,22px);letter-spacing:-.01em;transition:color .3s}
.rk-cgrid a:hover{color:#8FA0FF}
.rk-foot{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:clamp(40px,5cqw,80px);padding-top:clamp(20px,2.6cqw,36px);border-top:1px solid rgba(240,240,247,.14);font-size:clamp(9px,.8cqw,12px);letter-spacing:.2cqw;color:var(--mut2);text-transform:uppercase}
.rk-foot a{transition:color .3s}
.rk-foot a:hover{color:#fff}
@media (max-width:900px){.rk-cgrid{grid-template-columns:1fr;gap:22px}}

/* end strip */
.rk-end{padding:clamp(20px,3cqw,40px) 0;background:var(--bg);border-top:1px solid var(--line)}
.rk-end-in{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.rk-end-brand{font-size:clamp(11px,.95cqw,14px);font-weight:600;letter-spacing:-.01em}
.rk-end-note{font-size:clamp(9px,.78cqw,12px);letter-spacing:.22cqw;text-transform:uppercase;color:var(--mut2)}

/* wa float */
.rk-wa{position:fixed;right:clamp(14px,2cqw,28px);bottom:clamp(14px,2cqw,28px);z-index:95;width:clamp(48px,4.6cqw,60px);height:clamp(48px,4.6cqw,60px);border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 32px -8px rgba(37,211,102,.55);transition:transform .3s var(--e)}
.rk-wa:hover{transform:scale(1.08)}
.rk-wa svg{width:55%;height:55%}
@media (max-width:700px){.rk-wa{display:none}}

@media (prefers-reduced-motion:reduce){.rk-mq-in{animation:none}.rk-gal-in{animation:none}.rk-grain{animation:none}.rk-hero-scroll i{animation:none}.rk-clip .ph,.rk-clip .ph img{transition:none;clip-path:none;transform:none}}
`

const ss = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)
}

function Reveal(props: {
    children: React.ReactNode
    delay?: number
    className?: string
    style?: React.CSSProperties
    instant?: boolean
    clip?: boolean
}) {
    const ref = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        if (props.instant) return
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
    }, [props.instant])
    return (
        <div
            ref={ref}
            className={
                (props.clip ? "rk-clip " : "rk-rv ") +
                (props.instant ? "rk-in " : "") +
                (props.className ? props.className : "")
            }
            style={{ transitionDelay: (props.delay || 0) + "ms", ...props.style }}
        >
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

function Marquee(props: { items: string[]; instant?: boolean }) {
    const row = (key: string) => (
        <span key={key} aria-hidden={key === "b"}>
            {props.items.map((it, i) => (
                <React.Fragment key={i}>
                    {it}
                    <i>✦</i>
                </React.Fragment>
            ))}
        </span>
    )
    return (
        <div className={"rk-mq" + (props.instant ? " rk-static" : "")}>
            <div className="rk-mq-in">
                {row("a")}
                {row("b")}
            </div>
        </div>
    )
}

function Gallery(props: { instant?: boolean }) {
    const row = (key: string) => (
        <div key={key} aria-hidden={key === "b"} style={{ display: "flex", gap: "inherit" }}>
            {GALLERY.map((src, i) => (
                <div className="rk-gal-it" key={src + i}>
                    <img src={src} alt="" loading="lazy" />
                    <i>{String(i + 1).padStart(2, "0")}</i>
                </div>
            ))}
        </div>
    )
    return (
        <div className="rk-gal">
            <div className="rk-gal-in">
                {row("a")}
                {row("b")}
            </div>
        </div>
    )
}

/** @framerSupportedLayoutWidth any
 *  @framerSupportedLayoutHeight any */
export default function MosaServicesKinetic(props: {
    defaultLang?: "fr" | "en"
    heroImage?: string
    imgCuisine?: string
    imgDressing?: string
    imgMobilier?: string
    whatsapp?: string
    style?: React.CSSProperties
}) {
    const {
        defaultLang = "fr",
        heroImage = IMG("BLUhNhGfSryTEHm2odLV31VSY"),
        imgCuisine = IMG("EPIGA6u0DlpjxCwwiq5OJ4LXUk"),
        imgDressing = IMG("GW04O40LxNtz8LiZTLI9wNnOao"),
        imgMobilier = IMG("Bm0BJJ43IDMfp7F6NpIXdlH0"),
        whatsapp = "212662585897",
        style,
    } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    useSiteLang(setLang)
    const [motion, setMotion] = React.useState(false)
    const [menu, setMenu] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const [count, setCount] = React.useState(isCanvas ? 100 : 0)
    const [bootOut, setBootOut] = React.useState(isCanvas)
    const [openFaq, setOpenFaq] = React.useState(0)
    const t = T[lang]
    const wa = whatsapp.replace(/[^0-9]/g, "")
    const instant = isCanvas || !motion
    const heroImgRef = React.useRef<HTMLImageElement>(null)

    const chapterImgs = [imgCuisine, imgDressing, imgMobilier]

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (!reduce) setMotion(true)
    }, [isCanvas])

    /* preloader */
    React.useEffect(() => {
        if (isCanvas) return
        if (!motion) {
            setCount(100)
            setBootOut(true)
            return
        }
        let v = 0
        const t0 = performance.now()
        const dur = 1500
        let raf = 0
        const step = (now: number) => {
            v = Math.min(100, Math.round(((now - t0) / dur) * 100))
            setCount(v)
            if (v < 100) raf = requestAnimationFrame(step)
            else window.setTimeout(() => setBootOut(true), 350)
        }
        raf = requestAnimationFrame(step)
        return () => cancelAnimationFrame(raf)
    }, [isCanvas, motion])

    /* scroll state + hero parallax */
    React.useEffect(() => {
        if (isCanvas) return
        let raf = 0
        const onScroll = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                setScrolled(window.scrollY > 24)
                const im = heroImgRef.current
                if (im && motion) {
                    im.style.transform = "translateY(" + window.scrollY * 0.07 + "px) scale(1.08)"
                }
            })
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            window.removeEventListener("scroll", onScroll)
            cancelAnimationFrame(raf)
        }
    }, [isCanvas, motion])

    /* menu scroll lock */
    React.useEffect(() => {
        if (isCanvas) return
        document.body.style.overflow = menu ? "hidden" : ""
        return () => {
            document.body.style.overflow = ""
        }
    }, [menu, isCanvas])

    /* custom cursor */
    const curRef = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        if (isCanvas || !motion) return
        if (!window.matchMedia("(pointer:fine)").matches) return
        const el = curRef.current
        if (!el) return
        let x = -100, y = -100, tx = -100, ty = -100, raf = 0
        const move = (e: MouseEvent) => {
            tx = e.clientX
            ty = e.clientY
            el.classList.remove("hide")
        }
        const loop = () => {
            x += (tx - x) * 0.16
            y += (ty - y) * 0.16
            el.style.transform = "translate(" + (x - 17) + "px," + (y - 17) + "px)"
            raf = requestAnimationFrame(loop)
        }
        const over = (e: MouseEvent) => {
            const hot = (e.target as HTMLElement).closest("a,button,[data-hot]")
            el.classList.toggle("on", !!hot)
        }
        window.addEventListener("mousemove", move, { passive: true })
        window.addEventListener("mouseover", over, { passive: true })
        raf = requestAnimationFrame(loop)
        return () => {
            window.removeEventListener("mousemove", move)
            window.removeEventListener("mouseover", over)
            cancelAnimationFrame(raf)
        }
    }, [isCanvas, motion])

    /* hero 3D — pointer parallax, scroll drift, idle float */
    const stage3dRef = React.useRef<HTMLDivElement>(null)
    const h3dRefs = React.useRef<(HTMLDivElement | null)[]>([])
    React.useEffect(() => {
        if (isCanvas || !motion || instant) return
        const stage = stage3dRef.current
        if (!stage) return
        const cards = h3dRefs.current.filter(Boolean) as HTMLDivElement[]
        if (!cards.length) return
        const POSES = [
            { ry: -15, rx: 7, rz: -2, z: 130, px: 0.9, py: 0.8, ph: 0.0, sp: 0.9 },
            { ry: 11, rx: -6, rz: 3, z: 60, px: 1.25, py: 1.1, ph: 2.1, sp: 0.7 },
            { ry: -7, rx: 9, rz: -3, z: 180, px: 0.7, py: 0.9, ph: 4.2, sp: 1.1 },
            { ry: 16, rx: -10, rz: 2, z: 40, px: 1.4, py: 0.6, ph: 1.3, sp: 0.8 },
        ]
        let nx = 0, ny = 0, tx = 0, ty = 0, raf = 0
        const move = (e: MouseEvent) => {
            tx = (e.clientX / window.innerWidth) * 2 - 1
            ty = (e.clientY / window.innerHeight) * 2 - 1
        }
        window.addEventListener("mousemove", move, { passive: true })
        const loop = (now: number) => {
            nx += (tx - nx) * 0.055
            ny += (ty - ny) * 0.055
            const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85)))
            stage.style.transform =
                "rotateX(" + (ny * -5 + p * 10) + "deg) rotateY(" + (nx * 6 - p * 5) + "deg)"
            stage.style.opacity = String(1 - ss(0.5, 0.92, p))
            for (let i = 0; i < cards.length; i++) {
                const el = cards[i]
                const po = POSES[i] || POSES[0]
                const fx = Math.sin(now * 0.0008 * po.sp + po.ph) * 6 * po.py
                const fy = Math.cos(now * 0.0006 * po.sp + po.ph * 1.7) * 5 * po.px
                const px = nx * po.px * 26 + Math.cos(now * 0.0006 + po.ph) * 4 * po.px
                const py =
                    ny * po.py * 20 +
                    Math.sin(now * 0.0008 + po.ph) * 6 * po.py +
                    p * (46 + i * 26)
                el.style.transform =
                    "translate3d(" +
                    px +
                    "px," +
                    py +
                    "px," +
                    po.z +
                    "px)" +
                    " rotateX(" +
                    (po.rx + ny * po.py * 4 + fx * 0.4) +
                    "deg)" +
                    " rotateY(" +
                    (po.ry + nx * po.px * 7 + p * (i - 1.5) * 4) +
                    "deg)" +
                    " rotateZ(" +
                    (po.rz + Math.sin(now * 0.0005 + po.ph) * 2) +
                    "deg)"
            }
            raf = requestAnimationFrame(loop)
        }
        raf = requestAnimationFrame(loop)
        return () => {
            window.removeEventListener("mousemove", move)
            cancelAnimationFrame(raf)
        }
    }, [isCanvas, motion, instant])

    const choose = (l: Lang) => {
        setLang(l)
        try { setSiteLang(l) } catch (e) {}
    }

    const workIdx = (i: number) =>
        String(i + 1).padStart(2, "0") + " / " + String(CHAPTERS.length).padStart(2, "0")

    return (
        <section
            className={"rk" + (instant ? " rk-static" : "")}
            style={style}
            aria-label={t.aria}
        >
            <style dangerouslySetInnerHTML={{ __html: CSS }} />

            {/* preloader */}
            {!isCanvas && (
                <div className={"rk-boot" + (bootOut ? " out" : "")} aria-hidden={bootOut}>
                    <div className="rk-boot-top">
                        <div>
                            <div className="rk-boot-word">Mosa Cucina</div>
                            <div className="rk-boot-meta" style={{ marginTop: 10 }}>
                                Cuisines et mobilier sur mesure, faits main chez vous
                            </div>
                        </div>
                        <div className="rk-boot-meta" style={{ textAlign: "right" }}>
                            Dessin &amp; pose sur place
                            <br />
                            Casablanca, Maroc
                        </div>
                    </div>
                    <div>
                        <div className="rk-boot-bar">
                            <i style={{ transform: "scaleX(" + count / 100 + ")" }} />
                        </div>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                marginTop: 12,
                            }}
                        >
                            <span className="rk-boot-meta">Préchargeur — seq 001</span>
                            <span className="rk-boot-count">{String(count).padStart(3, "0")}%</span>
                        </div>
                    </div>
                </div>
            )}

            {/* grain + cursor */}
            <div className="rk-grain" aria-hidden="true" />
            {!isCanvas && motion && <div ref={curRef} className="rk-cur hide" aria-hidden="true" />}

            <main>
                {/* ============ HERO ============ */}
                <section className="rk-hero">
                    <div className="rk-wrap" style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                        <div className="rk-hero-top">
                            <Reveal instant={instant}>
                                <span className="rk-lab">
                                    <i>●</i> {t.heroKicker}
                                </span>
                            </Reveal>
                            <Reveal instant={instant} delay={80}>
                                <div className="rk-hero-meta">{t.heroMeta}</div>
                            </Reveal>
                        </div>

                        <Reveal instant={instant} delay={140}>
                            <h1 className="rk-disp rk-echo" data-echo={t.h1.join(" ")}>
                                <Lines lines={t.h1} />
                            </h1>
                        </Reveal>

                        <div className="rk-hero-sub">
                            <Reveal instant={instant} delay={260}>
                                <p className="rk-hero-lead">{t.lead}</p>
                            </Reveal>
                            <Reveal
                                instant={instant}
                                delay={340}
                                style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}
                            >
                                <div className="rk-hero-acts">
                                    <a className="rk-btn" href={URLS.contact}>
                                        {t.start} <span aria-hidden="true">→</span>
                                    </a>
                                    <a className="rk-btn rk-btn--ghost" href={URLS.realisations}>
                                        {t.seeWork}
                                    </a>
                                </div>
                                <div className="rk-hero-scroll">
                                    {t.scroll} <i aria-hidden="true" />
                                </div>
                            </Reveal>
                        </div>

                        <Reveal instant={instant} delay={420} className="rk-hero-img">
                            <div className="ph" style={{ overflow: "hidden", aspectRatio: "16/9" }}>
                                <img
                                    ref={heroImgRef}
                                    src={heroImage}
                                    alt={t.h1.join(" ")}
                                    loading="eager"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        transform: motion ? "scale(1.08)" : "none",
                                        transition: motion ? "none" : undefined,
                                    }}
                                />
                            </div>
                            <div className="cap">
                                {t.heroImgCap.map((c) => (
                                    <span key={c}>{c}</span>
                                ))}
                            </div>
                        </Reveal>

                        {/* 3D hero stage — floating cards in perspective */}
                        {!instant && (
                            <div className="rk-hero3d" ref={stage3dRef} aria-hidden="true">
                                <div className="rk-h3d-card rk-h3d-a" ref={(el) => { h3dRefs.current[0] = el }}>
                                    <div className="ph">
                                        <img src={heroImage} alt="" />
                                    </div>
                                    <div className="cap">
                                        {t.heroImgCap.map((c) => (
                                            <span key={c}>{c}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="rk-h3d-card rk-h3d-b" ref={(el) => { h3dRefs.current[1] = el }}>
                                    <img src={imgDressing} alt="" />
                                </div>
                                <div className="rk-h3d-card rk-h3d-c" ref={(el) => { h3dRefs.current[2] = el }}>
                                    <img src={imgMobilier} alt="" />
                                </div>
                                <div className="rk-h3d-card rk-h3d-spec" ref={(el) => { h3dRefs.current[3] = el }}>
                                    <span className="sl">{lang === "fr" ? "Matières & mécanismes" : "Materials & hardware"}</span>
                                    <span className="st">
                                        {lang === "fr"
                                            ? "Noyer, marbre, laiton brossé — assemblé à la main."
                                            : "Walnut, marble, brushed brass — hand-assembled."}
                                    </span>
                                    <span className="sn">19 mm · Blum Legrabox</span>
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                <Marquee items={t.marquee} instant={instant} />

                {/* ============ 02 MÉTIERS ============ */}
                <section className="rk-sec">
                    <div className="rk-wrap">
                        <Reveal instant={instant}>
                            <span className="rk-lab">
                                <i>02</i> / {lang === "fr" ? "Nos métiers" : "Our crafts"}
                            </span>
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)" }}>
                            <Reveal instant={instant} delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.sTitle} />
                                </h2>
                            </Reveal>
                            <Reveal instant={instant} delay={160} className="rk-sec-side">
                                {t.sLead}
                            </Reveal>
                        </div>

                        {CHAPTERS.map((ch, i) => {
                            const d = lang === "fr" ? ch.fr : ch.en
                            const img = chapterImgs[i] || ch.img
                            return (
                                <div className={"rk-chap" + (i % 2 ? " rk-chap--rev" : "")} key={d.name}>
                                    <Reveal instant={instant} clip delay={i * 60} className="rk-chap-media">
                                        <div className="ph">
                                            <img src={img} alt={d.alt} loading="lazy" />
                                        </div>
                                        <span className="rk-chap-no">{workIdx(i)}</span>
                                    </Reveal>
                                    <Reveal instant={instant} delay={i * 60 + 120} className="rk-chap-body">
                                        <span className="rk-lab">
                                            <i>{String(i + 1).padStart(2, "0")}</i> / {d.name}
                                        </span>
                                        <h3>{d.title}</h3>
                                        <p>{d.text}</p>
                                        <ul className="rk-chap-points">
                                            {d.points.map((pt) => (
                                                <li key={pt}>{pt}</li>
                                            ))}
                                        </ul>
                                        <div className="rk-chap-specs">
                                            {d.specs.map((s) => (
                                                <div key={s[0]}>
                                                    <b>{s[0]}</b>
                                                    <span>{s[1]}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <a className="rk-chap-cta" href={URLS.contact}>
                                            {d.cta} <span aria-hidden="true">→</span>
                                        </a>
                                    </Reveal>
                                </div>
                            )
                        })}
                    </div>
                </section>

                {/* ============ 03 MÉTHODE ============ */}
                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <Reveal instant={instant}>
                            <span className="rk-lab">
                                <i>03</i> / {lang === "fr" ? "Méthode" : "Method"}
                            </span>
                        </Reveal>
                        <div className="rk-proc" style={{ marginTop: "clamp(30px,4cqw,64px)" }}>
                            <Reveal instant={instant} delay={80}>
                                <div className="rk-vtext" aria-hidden="true">
                                    {lang === "fr" ? "SUR PLACE." : "ON SITE."}
                                </div>
                            </Reveal>
                            <div>
                                <Reveal instant={instant} delay={120}>
                                    <h2
                                        className="rk-disp"
                                        style={{
                                            fontSize: "clamp(38px,7cqw,112px)",
                                            marginBottom: "clamp(14px,2cqw,28px)",
                                        }}
                                    >
                                        <Lines lines={t.pTitle} />
                                    </h2>
                                </Reveal>
                                <Reveal instant={instant} delay={200}>
                                    <p
                                        style={{
                                            fontSize: "clamp(13px,1.2cqw,17px)",
                                            lineHeight: 1.7,
                                            color: "var(--mut)",
                                            maxWidth: "56ch",
                                            marginBottom: "clamp(20px,3cqw,44px)",
                                        }}
                                    >
                                        {t.pLead}
                                    </p>
                                </Reveal>
                                <Reveal instant={instant}>
                                    <div className="rk-acts">
                                        {t.acts.map((a) => (
                                            <div className="rk-act" key={a[0]}>
                                                <span className="no">{a[0]}</span>
                                                <div>
                                                    <h3>{a[1]}</h3>
                                                    <p className="lead2">{a[2]}</p>
                                                    <p>{a[3]}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Reveal>
                                <Reveal instant={instant} className="rk-proc-foot">
                                    <span className="rk-lab" style={{ color: "var(--mut2)" }}>
                                        ↓ {t.pScroll}
                                    </span>
                                    <span className="rk-proc-count">01 — 03</span>
                                </Reveal>
                            </div>
                        </div>
                    </div>
                </section>

                <Gallery />

                {/* ============ 04 MATIÈRES ============ */}
                <section className="rk-sec">
                    <div className="rk-wrap">
                        <Reveal instant={instant}>
                            <span className="rk-lab">
                                <i>04</i> / {lang === "fr" ? "Matières" : "Materials"}
                            </span>
                        </Reveal>
                        <div className="rk-mat" style={{ marginTop: "clamp(30px,4cqw,64px)" }}>
                            <Reveal instant={instant} delay={80} clip>
                                <div className="ph">
                                    <img
                                        src={IMG("fsouwLH9JzKML6huNPLuYPNNzG4")}
                                        alt={lang === "fr" ? "Nuancier de finitions mates" : "Matt finish swatches"}
                                        loading="lazy"
                                    />
                                </div>
                                <span className="rk-mat-cap">{t.matImgCap}</span>
                            </Reveal>
                            <div>
                                <Reveal instant={instant} delay={140}>
                                    <h2 className="rk-disp rk-mat-body" style={{ display: "block" }}>
                                        <Lines lines={t.matTitle} />
                                    </h2>
                                </Reveal>
                                <Reveal instant={instant} delay={220}>
                                    <p className="rk-mat-body" style={{ display: "block" }}>
                                        {t.matLead}
                                    </p>
                                </Reveal>
                                <Reveal instant={instant} delay={300}>
                                    <div className="rk-tags">
                                        {t.matBand.map((g) => (
                                            <span className="rk-tag" key={g}>
                                                {g}
                                            </span>
                                        ))}
                                    </div>
                                </Reveal>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============ 05 FAQ ============ */}
                <section className="rk-sec" style={{ paddingTop: 0 }}>
                    <div className="rk-wrap">
                        <Reveal instant={instant}>
                            <span className="rk-lab">
                                <i>05</i> / {lang === "fr" ? "Questions fréquentes" : "Questions"}
                            </span>
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)", marginBottom: "clamp(24px,3cqw,48px)" }}>
                            <Reveal instant={instant} delay={80}>
                                <h2 className="rk-disp">
                                    <Lines lines={t.faqTitle} />
                                </h2>
                            </Reveal>
                        </div>
                        <Reveal instant={instant}>
                            <div className="rk-faq">
                                {t.faq.map((f, i) => (
                                    <div className={"rk-faq-item" + (openFaq === i ? " open" : "")} key={f[0]}>
                                        <button
                                            className="rk-faq-q"
                                            onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                                            aria-expanded={openFaq === i}
                                        >
                                            <span className="no">{String(i + 1).padStart(2, "0")}</span>
                                            <h3>{f[0]}</h3>
                                            <span className="rk-faq-ic" aria-hidden="true" />
                                        </button>
                                        <div className="rk-faq-a">
                                            <div>
                                                <p>{f[1]}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </section>

                {/* ============ 06 CONTACT ============ */}
                <section
                    className="rk-contact"
                    style={{ paddingTop: "clamp(70px,10cqw,160px)", paddingBottom: "clamp(40px,5cqw,80px)" }}
                >
                    <div className="rk-wrap" style={{ position: "relative" }}>
                        <Reveal instant={instant}>
                            <span className="rk-lab rk-lab--inv">
                                <i>06</i> / {lang === "fr" ? "Votre prochain projet" : "Your next project"}
                            </span>
                        </Reveal>
                        <div className="rk-sec-head" style={{ marginTop: "clamp(16px,2cqw,32px)", marginBottom: 0 }}>
                            <Reveal instant={instant} delay={80}>
                                <h2 className="rk-disp" style={{ color: "#F5F5FA" }}>
                                    <Lines lines={t.cTitle} />
                                </h2>
                            </Reveal>
                            <Reveal instant={instant} delay={160} className="rk-sec-side">
                                {t.cLead}
                            </Reveal>
                        </div>

                        <Reveal instant={instant} delay={220} className="rk-contact-acts">
                            <a className="rk-btn rk-btn--w" href={URLS.contact}>
                                {t.cStart} <span aria-hidden="true">→</span>
                            </a>
                            <a className="rk-btn rk-btn--inv" href={"https://wa.me/" + wa} target="_blank" rel="noreferrer">
                                {t.cWa} <span aria-hidden="true">↗</span>
                            </a>
                        </Reveal>

                        <Reveal instant={instant} className="rk-cgrid">
                            <div>
                                <b>{t.cLabels[0]}</b>
                                <a href={"mailto:" + t.cMail}>{t.cMail}</a>
                            </div>
                            <div>
                                <b>{t.cLabels[1]}</b>
                                <a href={"tel:+" + wa}>{t.cPhone}</a>
                            </div>
                            <div>
                                <b>{t.cLabels[2]}</b>
                                <a href="https://www.instagram.com/mosa.cucina/" target="_blank" rel="noreferrer">
                                    {t.cInsta} ↗
                                </a>
                            </div>
                        </Reveal>

                        <Reveal instant={instant} className="rk-foot">
                            <span>{t.cFoot[0]}</span>
                            <span>{t.cFoot[1]}</span>
                            <span>
                                {t.cLegal} ·{" "}
                                <a
                                    href="#top"
                                    onClick={(e) => {
                                        e.preventDefault()
                                        window.scrollTo({ top: 0, behavior: "smooth" })
                                    }}
                                >
                                    {t.cTop} ↑
                                </a>
                            </span>
                        </Reveal>
                    </div>
                </section>

                {/* ============ END STRIP ============ */}
                <div className="rk-end">
                    <div className="rk-wrap rk-end-in">
                        <span className="rk-end-brand">{lang === "fr" ? "Mosa Cucina — Fait main, chez vous" : "Mosa Cucina — Handmade in your home"}</span>
                        <span className="rk-end-note">{t.basedIn}</span>
                    </div>
                </div>
            </main>

            {/* whatsapp float */}
            <a
                className="rk-wa"
                href={"https://wa.me/" + wa}
                target="_blank"
                rel="noreferrer"
                aria-label={t.cWa}
            >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
            </a>
        </section>
    )
}

addPropertyControls(MosaServicesKinetic, {
    defaultLang: {
        type: ControlType.Enum,
        title: "Langue",
        options: ["fr", "en"],
        optionTitles: ["Français", "English"],
        defaultValue: "fr",
        displaySegmentedControl: true,
    },
    heroImage: { type: ControlType.Image, title: "Photo d’accueil" },
    imgCuisine: { type: ControlType.Image, title: "Image — Cuisines" },
    imgDressing: { type: ControlType.Image, title: "Image — Dressings" },
    imgMobilier: { type: ControlType.Image, title: "Image — Mobilier" },
    whatsapp: {
        type: ControlType.String,
        title: "WhatsApp",
        defaultValue: "212662585897",
    },
})
