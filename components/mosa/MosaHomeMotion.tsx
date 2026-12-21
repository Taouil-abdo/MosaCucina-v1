import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { setSiteLang, useSiteLang } from "@/lib/lang"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
import { loadKit, makeMaterials, makeStudio, maker, buildIsland, buildWardrobe, buildBookcase, smooth, clamp01, THREE_URL } from "./Mosa3D.tsx"
import { Words, useMotionLayer, MOTION_CSS } from "./MosaMotion.tsx"
import MosaTeamWall from "./MosaTeamWall.tsx"

type Lang = "fr" | "en"

const URLS = {
    home: ROUTES.home,
    services: ROUTES.services,
    realisations: ROUTES.realisations,
    about: ROUTES.about,
    contact: ROUTES.contact,
    studio: ROUTES.studio,
}

// The kitchen island, modelled and animated in Blender (blender/mosa_kitchen.py).
// Its timeline runs from the finished island (0 s) to the island taken apart (5 s).
// A copy of the exported file is in public/models/mosa-kitchen.glb.
const MODEL_URL = "https://framerusercontent.com/assets/SBkoaD8vM7lxWdZKZwQS9VynOZA.glb"

const U = (id: string, w = 1200) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=" + w

// The same stand-in projects as the Réalisations page, titled by type and material.
const WORKS = [
    { id: "cuisine-noyer-marbre", img: U("1622372738946-62e02505feb3"), fr: ["Cuisine", "Cuisine en noyer et marbre", "Façades en noyer, îlot et plan en marbre"], en: ["Kitchen", "Walnut and marble kitchen", "Walnut fronts, marble island and worktop"] },
    { id: "dressing-verre-laiton", img: U("1708397016786-8916880649b8"), fr: ["Dressing", "Dressing en verre et laiton", "Portes en verre fumé, profils en laiton, éclairage intégré"], en: ["Wardrobe", "Glass and brass wardrobe", "Smoked glass doors, brass profiles, built-in lighting"] },
    { id: "bibliotheque-chene", img: U("1701422052139-e72ee5e67249"), fr: ["Mobilier", "Bibliothèque en chêne", "Chêne teinté, éclairage indirect"], en: ["Furniture", "Oak library", "Stained oak, indirect lighting"] },
    { id: "cuisine-chene-travertin", img: U("1628797285815-453c1d0d21e3"), fr: ["Cuisine", "Cuisine en chêne et travertin", "Chêne clair et travertin"], en: ["Kitchen", "Oak and travertine kitchen", "Light oak and travertine"] },
]

// Swatch colours for the layers of the island and the material samples.
const LAYER_C = ["#E6E0D4", "#6E4B31", "#B89C79", "#4B5B30"] // material colours, kept
const MAT_C = ["#6E4B31", "#B89C79", "#ECE7DE", "#D6C6AA", "#4B5B30", "#C49B5C"] // material colours, kept
const FRONT_C = ["#6E4B31", "#B89C79", "#4B5B30"] // material colours, kept
const TOP_C = ["#ECE7DE", "#D6C6AA", "#3E3D39"] // material colours, kept

const T = {
    fr: {
        aria: "Accueil Mosa Cucina",
        nav: ["Services", "Réalisations", "À propos", "Contact"],
        start: "Démarrer un projet",
        menu: "Menu",
        close: "Fermer le menu",
        langLabel: "Langue",
        loading: "Préparation de la cuisine",
        meta: "Sur mesure, posé chez vous",
        h1: "Cuisines, dressings et mobilier, faits main chez vous.",
        giant: "Une pièce, sur mesure.",
        lead: "Nous dessinons votre cuisine avec vous, puis nous la réalisons et la posons à la main, chez vous. Un seul interlocuteur du relevé à la remise des clés.",
        seeWork: "Voir les réalisations",
        scroll: "Faites défiler",
        anT: ["Une cuisine,", "pièce par pièce."],
        anP: "Faites défiler : l’îlot se défait comme nous le dessinons, du plan de travail jusqu’au caisson.",
        layers: [
            ["Le plan de travail", "Une dalle de marbre posée sur l’îlot, qui retombe jusqu’au sol de chaque côté."],
            ["Les façades", "Portes et façades de tiroirs en noyer, avec un fil du bois qui court d’un panneau à l’autre."],
            ["Les tiroirs et les poignées", "Des tiroirs en chêne derrière chaque façade, des poignées en laiton."],
            ["Le caisson, la lumière, l’assise", "La structure de l’îlot, les suspensions et les tabourets, dessinés avec le reste."],
        ],
        svT: ["Ce que nous", "réalisons."],
        svP: "Trois familles de meubles, dessinées pour votre pièce et réalisées chez vous.",
        svc: [
            ["Cuisines", "Îlots, cuisines linéaires ou ouvertes, avec leurs plans en pierre et l’électroménager encastré."],
            ["Dressings", "Penderies, étagères et portes vitrées, éclairées de l’intérieur."],
            ["Mobilier", "Bibliothèques, meubles TV et rangements sur mesure pour le salon ou le bureau."],
        ],
        svAll: "Voir les services",
        mtT: ["Les matières,", "à votre lumière."],
        mtP: "Bois, pierre et métal : nous apportons les échantillons chez vous, pour les choisir là où ils vivront.",
        mats: [
            ["Noyer", "Chaud et sombre, pour les façades."],
            ["Chêne", "Clair, huilé ou teinté."],
            ["Marbre", "Pour les plans et les îlots."],
            ["Travertin", "Une pierre douce et mate."],
            ["Laque", "Mate, dans la couleur choisie."],
            ["Laiton", "Pour les poignées et les profils."],
        ],
        apT: "Trois principes, une seule maison.",
        apP: "Chaque projet part de votre pièce, de sa lumière et de vos gestes, jamais d’un catalogue.",
        principles: [
            ["La lumière d’abord", "Nous dessinons avec les fenêtres, pas contre elles. Chaque plan de travail reçoit la lumière au bon moment de la journée."],
            ["La matière ensuite", "Noyer, marbre, laiton brossé, verre fumé. Nous apportons les échantillons chez vous, pour les choisir à votre lumière."],
            ["Le geste enfin", "Une porte qui ferme sans bruit, un tiroir qui vient à vous, un angle qui ne dépasse pas. Le détail est la structure."],
        ],
        wT: ["Quatre projets,", "quatre manières d’habiter."],
        wP: "Des cuisines, un dressing et une bibliothèque, présentés par type de pièce et par matière.",
        wAll: "Toutes les réalisations",
        stT: ["Essayez", "vos matières."],
        stP: "Tournez l’îlot, changez le bois et la pierre. Dans le Studio 3D, vous dessinez votre cuisine entière.",
        stFronts: "Façades",
        stTop: "Plan de travail",
        fronts: ["Noyer", "Chêne", "Laque olive"],
        tops: ["Marbre", "Travertin", "Pierre sombre"],
        stOpen: "Ouvrir le Studio 3D",
        stHint: "Glissez pour tourner l’îlot",
        stTurn: "Tourner l’îlot",
        tmT: ["Une équipe,", "un seul interlocuteur."],
        tmP: "Votre conseiller vous suit du relevé à la pose. Derrière lui, une équipe commande, valide et construit les outils de votre projet.",
        pT: ["De l’idée", "à la pose."],
        steps: [
            ["Le relevé", "Nous mesurons la pièce chez vous : cotes, lumière, circulation."],
            ["Le dessin", "Plans, vue 3D et échantillons : vous choisissez les matières avant de valider."],
            ["La pose", "Chaque élément est réalisé et posé à la main chez vous, puis réglé et nettoyé."],
        ],
        fKick: "Votre prochain projet",
        fT: ["Créons-la", "ensemble."],
        fP: "Une pièce, une maison, un plan d’architecte. Dites-nous où vous en êtes : nous revenons vers vous avec les bonnes questions.",
        fWa: "Écrire sur WhatsApp",
        cLabels: ["Écrire", "WhatsApp", "Instagram"],
        waText: "Bonjour Mosa Cucina, je souhaite parler d’un projet.",
        legal: "© 2026 Mosa Cucina",
        top: "Retour en haut",
    },
    en: {
        aria: "Mosa Cucina home",
        nav: ["Services", "Projects", "About", "Contact"],
        start: "Start a project",
        menu: "Menu",
        close: "Close the menu",
        langLabel: "Language",
        loading: "Setting up the kitchen",
        meta: "Made to measure, fitted in your home",
        h1: "Kitchens, wardrobes and furniture, made by hand in your home.",
        giant: "One room, made to measure.",
        lead: "We design your kitchen with you, then make and fit it by hand, in your home. One contact from the first measurements to the handover.",
        seeWork: "See the projects",
        scroll: "Scroll",
        anT: ["A kitchen,", "piece by piece."],
        anP: "Scroll: the island comes apart the way we draw it, from the worktop down to the carcass.",
        layers: [
            ["The worktop", "A marble slab laid on the island, running down to the floor on each side."],
            ["The fronts", "Walnut doors and drawer fronts, with a grain that runs from one panel to the next."],
            ["Drawers and handles", "Oak drawers behind every front, brass handles."],
            ["Carcass, light, seating", "The island’s structure, the pendant lights and the stools, drawn with the rest."],
        ],
        svT: ["What we", "make."],
        svP: "Three kinds of furniture, designed for your room and made in your home.",
        svc: [
            ["Kitchens", "Islands, galley and open kitchens, with stone worktops and built-in appliances."],
            ["Wardrobes", "Hanging space, shelving and glass doors, lit from within."],
            ["Furniture", "Libraries, TV units and made-to-measure storage for the living room or the study."],
        ],
        svAll: "See the services",
        mtT: ["Materials,", "in your light."],
        mtP: "Wood, stone and metal: we bring the samples to your home, so you choose them where they will live.",
        mats: [
            ["Walnut", "Warm and dark, for the fronts."],
            ["Oak", "Light, oiled or stained."],
            ["Marble", "For worktops and islands."],
            ["Travertine", "A soft, matt stone."],
            ["Lacquer", "Matt, in the colour you choose."],
            ["Brass", "For handles and profiles."],
        ],
        apT: "Three principles, one house.",
        apP: "Every project starts from your room, its light and your habits, never from a catalogue.",
        principles: [
            ["Light first", "We design with the windows, not against them. Every worktop gets the light at the right hour of the day."],
            ["Material second", "Walnut, marble, brushed brass, smoked glass. We bring the samples to your home, so you choose them in your own light."],
            ["Gesture last", "A door that closes without a sound, a drawer that comes to you, an edge that does not stick out. Detail is structure."],
        ],
        wT: ["Four projects,", "four ways of living."],
        wP: "Kitchens, a wardrobe and a library, shown by type of room and by material.",
        wAll: "All projects",
        stT: ["Try your", "materials."],
        stP: "Turn the island, change the wood and the stone. In the 3D Studio, you draw your whole kitchen.",
        stFronts: "Fronts",
        stTop: "Worktop",
        fronts: ["Walnut", "Oak", "Olive lacquer"],
        tops: ["Marble", "Travertine", "Dark stone"],
        stOpen: "Open the 3D Studio",
        stHint: "Drag to turn the island",
        stTurn: "Turn the island",
        tmT: ["One team,", "one point of contact."],
        tmP: "Your advisor follows you from the first measurements to the fitting. Behind them, a team orders, approves and builds the tools for your project.",
        pT: ["From idea", "to fitting."],
        steps: [
            ["Measuring", "We measure the room in your home: dimensions, light, how you move."],
            ["Design", "Plans, 3D view and samples: you choose the materials before you approve."],
            ["Fitting", "Every piece is made and fitted by hand in your home, then adjusted and cleaned."],
        ],
        fKick: "Your next project",
        fT: ["Let’s make it", "together."],
        fP: "A room, a house, an architect’s plan. Tell us where you are: we come back with the right questions.",
        fWa: "Message on WhatsApp",
        cLabels: ["Write", "WhatsApp", "Instagram"],
        waText: "Hello Mosa Cucina, I’d like to talk about a project.",
        legal: "© 2026 Mosa Cucina",
        top: "Back to top",
    },
}


const easeOut3 = (x: number) => 1 - Math.pow(1 - clamp01(x), 3)
const near = (target: number, current: number) => {
    const tau = Math.PI * 2
    return target + Math.round((current - target) / tau) * tau
}

/* ---------- extra materials: travertine, dark stone, matt lacquer ---------- */

function seededRnd(seed: number) {
    let a = seed >>> 0
    return () => {
        a = (a + 0x6d2b79f5) >>> 0
        let t = a
        t = Math.imul(t ^ (t >>> 15), t | 1)
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

function paint(THREE: any, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void) {
    const c = document.createElement("canvas")
    c.width = size
    c.height = size
    draw(c.getContext("2d") as CanvasRenderingContext2D, size)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.wrapS = THREE.RepeatWrapping
    t.wrapT = THREE.RepeatWrapping
    t.anisotropy = 8
    return t
}

function extraMaterials(THREE: any, phone: boolean) {
    const size = phone ? 256 : 512
    const travertine = paint(THREE, size, (g, s) => {
        const r = seededRnd(9)
        g.fillStyle = "#D9CAB0"
        g.fillRect(0, 0, s, s)
        for (let i = 0; i < 46; i++) {
            const y = r() * s
            const h = 2 + r() * 16
            g.fillStyle = r() < 0.5 ? "rgba(168,146,112," + (0.08 + r() * 0.16).toFixed(3) + ")" : "rgba(246,238,222," + (0.1 + r() * 0.2).toFixed(3) + ")"
            g.fillRect(0, y, s, h)
        }
        for (let i = 0; i < 260; i++) {
            g.fillStyle = "rgba(120,100,72," + (0.18 + r() * 0.3).toFixed(3) + ")"
            g.beginPath()
            g.ellipse(r() * s, r() * s, 1 + r() * 5, 0.6 + r() * 1.4, 0, 0, 6.283)
            g.fill()
        }
    })
    const dark = paint(THREE, size, (g, s) => {
        const r = seededRnd(4)
        g.fillStyle = "#3E3D39"
        g.fillRect(0, 0, s, s)
        for (let i = 0; i < 2400; i++) {
            const l = r() < 0.5 ? "0,0,0," : "255,255,255,"
            g.fillStyle = "rgba(" + l + (0.03 + r() * 0.06).toFixed(3) + ")"
            g.fillRect(r() * s, r() * s, 1 + r() * 2, 1 + r() * 2)
        }
    })
    const M = (p: any) => new THREE.MeshStandardMaterial(p)
    return {
        travertine: M({ map: travertine, roughness: 0.78 }),
        darkStone: M({ map: dark, roughness: 0.42 }),
        lacquer: M({ color: "#2E3BFF", roughness: 0.5 }),
    }
}

/* ---------- styles ---------- */

const css = [
    '.mh{--stone:#F0F0F7;--mist:#E2E2EB;--olive:#2E3BFF;--ink:#111219;--sage:#8FA0FF;--dark:#111219;--bgc:var(--stone);--fg:var(--ink);--mut:rgba(17,18,25,.64);--ln:rgba(17,18,25,.14);--e:cubic-bezier(.23,1,.32,1);--io:cubic-bezier(.32,.72,0,1);--hd:var(--site-bar-h);position:relative;width:100%;container:mh/inline-size;background:var(--bgc);color:var(--fg);font-family:"Inter",system-ui,sans-serif;-webkit-font-smoothing:antialiased;transition:background-color .8s var(--e),color .8s var(--e)}',
    '.mh *{box-sizing:border-box}',
    '.mh[data-tone=dark]{--bgc:var(--dark);--fg:var(--stone);--mut:rgba(240,240,247,.68);--ln:rgba(240,240,247,.18)}',
    '.mh:not([data-motion=on]) .mh-dark{--fg:var(--stone);--mut:rgba(240,240,247,.68);--ln:rgba(240,240,247,.18);background:var(--dark);color:var(--fg)}',
    ':where(.mh) a{color:inherit;text-decoration:none}',
    ':where(.mh) :where(h1,h2,h3,p){margin:0}',
    '.mh :focus-visible{outline:2px solid currentColor;outline-offset:3px;border-radius:6px}',
    '.mh-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}',
    '.mh-layer{position:absolute;inset:0;z-index:0;pointer-events:none}',
    '.mh-sticky{position:sticky;top:0;width:100%;height:100svh}',
    '.mh-sticky canvas{display:block;width:100%;height:100%}',
    '.mh[data-motion=off] .mh-layer,.mh[data-motion=off] .mh-stage{display:none}',
    '.mh-main{position:relative;z-index:1}',
    '.mh-stage{position:relative;min-height:0}',
    // buttons and links
    '.mh-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 24px;border:0;border-radius:999px;background:#111219;color:var(--stone);font:500 15.5px/1 "Inter",system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .16s var(--e)}',
    '.mh[data-tone=dark] .mh-btn:not(.mh-btn--g),.mh-dark .mh-btn:not(.mh-btn--g){background:var(--stone);color:var(--ink)}',
    '.mh-btn--g{background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1px var(--ln)}',
    '.mh-btn svg{transition:transform .2s var(--e)}',
    '@media (hover:hover){.mh-btn:hover{transform:translateY(-1px)}.mh-btn:not(.mh-btn--g):hover{background:#2E3BFF;color:#F0F0F7}.mh-btn:hover svg{transform:translateX(3px)}.mh-btn--g:hover{box-shadow:inset 0 0 0 1px currentColor}}',
    '.mh-btn:active{transform:scale(.97)}',
    '.mh-u{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .3s var(--e)}',
    '@media (hover:hover){.mh-u:hover{background-size:100% 1px}}',
    // header and menu
    '.mh-head{position:sticky;top:0;z-index:6;height:var(--hd);background:color-mix(in srgb,var(--bgc) 80%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:background-color .8s var(--e)}',
    '.mh-head .mh-wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;height:100%}',
    '.mh-logo{display:inline-flex;align-items:center;min-height:44px;font-size:19px;font-weight:600;letter-spacing:-.02em}',
    '.mh-nav{display:flex;gap:28px;font-size:15px;font-weight:500}',
    '.mh-nav a{display:inline-flex;align-items:center;min-height:44px}',
    '.mh-hr{display:flex;align-items:center;gap:12px}',
    '.mh-lang{display:flex;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--ln)}',
    '.mh-lang button{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;min-width:40px;height:38px;border-radius:999px;font-size:13px;font-weight:600;color:var(--mut);transition:background-color .2s var(--e),color .2s var(--e)}',
    '.mh-lang button[aria-pressed=true]{background:var(--fg);color:var(--bgc)}',
    '.mh-head .mh-btn{height:44px;padding:0 20px;font-size:14.5px}',
    '.mh-mb{display:none}',
    '.mh-menu{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;padding:16px 20px 28px;background:#111219;color:var(--stone);transform:translateY(-100%);visibility:hidden;transition:transform .6s var(--io),visibility 0s .6s}',
    '.mh-menu[data-open=true]{transform:none;visibility:visible;transition:transform .6s var(--io)}',
    '.mh-menu-top{display:flex;justify-content:space-between;align-items:center;height:56px}',
    '.mh-menu nav{display:flex;flex-direction:column;gap:6px;margin-top:40px}',
    '.mh-menu nav a{font-size:40px;font-weight:500;letter-spacing:-.04em;min-height:56px;display:flex;align-items:center}',
    '.mh-menu .mh-btn{margin-top:auto;background:var(--stone);color:var(--ink)}',
    '.mh-x{all:unset;cursor:pointer;min-height:44px;padding:0 4px;font-size:15px;font-weight:500}',
    // loader
    '.mh-load{position:fixed;inset:0;z-index:1300;display:flex;flex-direction:column;justify-content:space-between;padding:32px 40px;background:var(--stone);color:var(--ink);transition:transform .9s var(--io);animation:mh-auto 0s 3.4s forwards}',
    '.mh[data-loaded=true] .mh-load{transform:translateY(-100%)}',
    '.mh-load b{font-size:clamp(56px,10cqi,160px);font-weight:500;letter-spacing:-.05em;line-height:.9;font-variant-numeric:tabular-nums}',
    '.mh-load-row{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}',
    '.mh-load span{font-size:14px;font-weight:500;color:var(--mut)}',
    '.mh-load-name{font-size:19px;font-weight:600;letter-spacing:-.02em}',
    '@keyframes mh-auto{to{transform:translateY(-100%);visibility:hidden}}',
    '@keyframes mh-rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}',
    '.mh[data-motion=on]:not([data-loaded=true]) .mh-in{opacity:0}',
    '.mh[data-motion=on][data-loaded=true] .mh-in{animation:mh-rise 1.1s var(--e) both;animation-delay:calc(var(--d,0) * 90ms + .35s)}',
    // shared type
    '.mh-h2{font-size:clamp(38px,4.6cqi,76px);line-height:1;letter-spacing:-.045em;font-weight:500}',
    '.mh-h2>span{display:block}',
    '.mh-sec{padding:clamp(96px,10cqi,160px) 0}',
    '.mh-shead{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:48px;align-items:end;margin-bottom:56px}',
    '.mh-shead p{max-width:42ch;font-size:17px;line-height:1.55;color:var(--mut)}',
    '.mh-dot{display:inline-block;flex:none;width:12px;height:12px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(17,18,25,.14)}',
    // 1. hero
    '.mh-hero .mh-wrap{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-rows:minmax(0,1fr) auto;column-gap:32px;min-height:calc(100svh - var(--hd));padding-top:20px;padding-bottom:28px}',
    '.mh-htx{grid-column:1;grid-row:1;display:flex;flex-direction:column;justify-content:center;padding:24px 0}',
    '.mh-meta{font-size:14px;font-weight:500;color:var(--mut)}',
    '.mh-h1{margin-top:18px;max-width:15ch;font-size:clamp(34px,3.7cqi,60px);line-height:1.02;letter-spacing:-.045em;font-weight:500}',
    '.mh-lead{max-width:44ch;margin-top:24px;font-size:16px;line-height:1.55;color:var(--mut)}',
    '.mh-acts{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}',
    '.mh-hst{grid-column:2;grid-row:1;min-height:420px}',
    '.mh-grow{grid-column:1/-1;grid-row:2;display:flex;justify-content:space-between;align-items:flex-end;gap:32px}',
    '.mh-giant{font-size:clamp(48px,8.6cqi,148px);line-height:.9;letter-spacing:-.055em;font-weight:600}',
    '.mh-scroll{display:inline-flex;align-items:center;gap:10px;padding-bottom:10px;font-size:14px;font-weight:500;color:var(--mut);white-space:nowrap}',
    '.mh-scroll i{display:block;width:1px;height:36px;background:currentColor;transform-origin:top;animation:mh-line 2.4s var(--io) infinite}',
    '@keyframes mh-line{0%{transform:scaleY(0)}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}',
    // 2. anatomy (pinned)
    '.mh-an{position:relative}',
    '.mh[data-motion=on] .mh-an{height:380svh}',
    '.mh-pinbox{padding:clamp(96px,10cqi,160px) 0}',
    '.mh[data-motion=on] .mh-pinbox{position:sticky;top:var(--hd);height:calc(100svh - var(--hd));padding:0;display:flex;align-items:center;overflow:clip}',
    '.mh-ag{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:40px;align-items:center;width:100%}',
    '.mh-ag>p,.mh-atx>p{max-width:40ch;margin-top:20px;font-size:16.5px;line-height:1.55;color:var(--mut)}',
    '.mh-ag .mh-stage{height:min(74svh,780px)}',
    '.mh-ly{list-style:none;margin:32px 0 0;padding:0;max-width:440px}',
    '.mh-ly li{padding:15px 0;border-top:1px solid var(--ln);opacity:.38;transition:opacity .45s var(--e)}',
    '.mh-ly li[data-on=true]{opacity:1}',
    '.mh-ly h3{display:flex;align-items:center;gap:12px;font-size:clamp(19px,1.6cqi,24px);letter-spacing:-.02em;font-weight:500}',
    '.mh-ly p{margin-top:8px;padding-left:24px;font-size:15px;line-height:1.55;color:var(--mut)}',
    '.mh-bar{margin-top:24px;max-width:440px;height:2px;background:var(--ln);overflow:hidden}',
    '.mh-bar i{display:block;height:100%;background:#111219;transform-origin:0 50%;transform:scaleX(var(--p,0))}',
    '.mh-dark .mh-bar i{background:var(--sage)}',
    // 3. services (pinned, sideways)
    '.mh-sv{position:relative}',
    '.mh[data-motion=on] .mh-sv{height:300svh}',
    '.mh-sv .mh-pinbox{flex-direction:column;justify-content:center}',
    '.mh[data-motion=on] .mh-sv .mh-pinbox{align-items:stretch}',
    '.mh-tbox{min-width:0;width:100%}',
    '.mh-svh{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;margin-bottom:36px}',
    '.mh-svh p{max-width:40ch;margin-top:16px;font-size:16.5px;line-height:1.55;color:var(--mut)}',
    '.mh-trk{display:flex;gap:24px;width:max-content;padding:0 40px}',
    '.mh[data-motion=on] .mh-trk{transform:translate3d(var(--tx,0px),0,0);will-change:transform}',
    '.mh-svc{display:flex;flex-direction:column;width:min(46cqi,640px)}',
    '.mh-svc .mh-stage{height:calc((100svh - var(--hd)) * .44);min-height:260px;border-radius:24px;box-shadow:inset 0 0 0 1px var(--ln)}',
    '.mh-svc h3{margin-top:20px;font-size:clamp(26px,2.3cqi,34px);letter-spacing:-.03em;font-weight:500}',
    '.mh-svc p{margin-top:8px;max-width:42ch;font-size:15.5px;line-height:1.55;color:var(--mut)}',
    '.mh:not([data-motion=on]) .mh-trk{width:100%;max-width:1440px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}',
    '.mh:not([data-motion=on]) .mh-svc{width:auto}',
    // 4. materials
    '.mh-mg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 24px}',
    '.mh-mt .mh-stage{aspect-ratio:6/5;border-radius:20px;box-shadow:inset 0 0 0 1px var(--ln);transition:box-shadow .3s var(--e)}',
    '@media (hover:hover){.mh-mt:hover .mh-stage{box-shadow:inset 0 0 0 1px var(--fg)}}',
    '.mh-mt h3{display:flex;align-items:center;gap:10px;margin-top:16px;font-size:22px;letter-spacing:-.02em;font-weight:500}',
    '.mh-mt p{margin-top:6px;padding-left:22px;font-size:15px;line-height:1.5;color:var(--mut)}',
    // 5. principles
    '.mh-pr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}',
    '.mh-pr article{padding-top:22px;border-top:1px solid var(--ln)}',
    '.mh-pr h3{font-size:clamp(22px,1.9cqi,28px);letter-spacing:-.025em;font-weight:500}',
    '.mh-pr p{margin-top:12px;max-width:36ch;font-size:16px;line-height:1.6;color:var(--mut)}',
    // 6. works
    '.mh-wg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px 24px}',
    '.mh-card{display:flex;flex-direction:column;gap:18px;transition:transform .3s var(--e)}',
    '@media (hover:hover){.mh-card:hover{transform:translateY(-2px)}.mh-card:hover .mh-ph img{transform:scale(1.03)}.mh-card:hover .mh-ca{background:#111219;color:var(--stone)}}',
    '.mh-ph{position:relative;aspect-ratio:4/3;border-radius:18px;overflow:hidden;background:var(--mist)}',
    '.mh-ph img{display:block;width:100%;height:100%;object-fit:cover}',
    '.mh-cm{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 16px;align-items:start}',
    '.mh-cm small{font-size:13px;font-weight:500;color:var(--mut)}',
    '.mh-cm h3{grid-column:1;font-size:clamp(24px,2.2cqi,32px);letter-spacing:-.03em;font-weight:500}',
    '.mh-cm p{grid-column:1;font-size:15px;line-height:1.5;color:var(--mut)}',
    '.mh-ca{grid-column:2;grid-row:1/4;align-self:center;display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--ln);transition:background-color .25s var(--e),color .25s var(--e)}',
    '.mh-all{margin-top:56px;display:flex;justify-content:center}',
    // 7. studio
    '.mh-stg{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:40px;align-items:center}',
    '.mh-stg .mh-stage{height:min(70svh,700px);border-radius:24px;box-shadow:inset 0 0 0 1px var(--ln);cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none}',
    '.mh-stg .mh-stage:active{cursor:grabbing}',
    '.mh-hint{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;background:color-mix(in srgb,var(--bgc) 82%,transparent);font-size:13px;font-weight:500;color:var(--mut);white-space:nowrap;pointer-events:none}',
    '.mh-opt{margin-top:26px}',
    '.mh-opt small{display:block;margin-bottom:10px;font-size:13px;font-weight:500;color:var(--mut)}',
    '.mh-pills{display:flex;flex-wrap:wrap;gap:8px}',
    '.mh-pill{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 16px 0 11px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--ln);font-size:14.5px;font-weight:500;transition:box-shadow .2s var(--e),background-color .2s var(--e),transform .14s var(--e)}',
    '.mh-pill .mh-dot{width:20px;height:20px}',
    '.mh-pill[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px var(--fg);background:color-mix(in srgb,var(--fg) 6%,transparent)}',
    '@media (hover:hover){.mh-pill:hover{box-shadow:inset 0 0 0 1px var(--fg)}}',
    '.mh-pill:active{transform:scale(.97)}',
    '.mh-pill:focus-visible{outline:2px solid currentColor;outline-offset:2px}',
    '.mh-stg .mh-acts{margin-top:32px}',
    // 8. team
    // 9. from idea to fitting (pinned)
    '.mh-pose{position:relative}',
    '.mh[data-motion=on] .mh-pose{height:320svh}',
    '.mh-pin{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:40px;align-items:center;width:100%}',
    '.mh-pin .mh-stage{height:min(74svh,760px)}',
    '.mh-pose .mh-h2{font-size:clamp(44px,5.6cqi,96px)}',
    '.mh-steps{list-style:none;margin:40px 0 0;padding:0;max-width:440px}',
    '.mh-steps li{display:grid;grid-template-columns:44px minmax(0,1fr);padding:16px 0;border-top:1px solid var(--ln);opacity:.38;transition:opacity .45s var(--e)}',
    '.mh-steps li[data-on=true]{opacity:1}',
    '.mh-steps small{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;padding-top:6px}',
    '.mh-steps h3{font-size:clamp(22px,1.9cqi,28px);letter-spacing:-.025em;font-weight:500}',
    '.mh-steps p{grid-column:2;margin-top:8px;font-size:15.5px;line-height:1.55;color:var(--mut)}',
    // 10. closing
    '.mh-fin{position:relative;display:flex;flex-direction:column;min-height:100svh;padding:96px 0 32px}',
    '.mh-fg{flex:1;display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:40px;align-items:center}',
    '.mh-fg small{font-size:14px;font-weight:500;color:var(--mut)}',
    '.mh-fg h2{margin-top:18px;font-size:clamp(56px,8.4cqi,140px);line-height:.92;letter-spacing:-.06em;font-weight:500}',
    '.mh-fg h2>span{display:block}',
    '.mh-fg p{max-width:44ch;margin-top:26px;font-size:17px;line-height:1.55;color:var(--mut)}',
    '.mh-fg .mh-acts{margin-top:30px}',
    '.mh-fg .mh-stage{height:min(62svh,620px)}',
    '.mh-cg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:72px;padding-top:24px;border-top:1px solid var(--ln)}',
    '.mh-cg small{display:block;font-size:13px;font-weight:500;color:var(--mut)}',
    '.mh-cg a{display:inline-flex;align-items:center;min-height:44px;font-size:18px;font-weight:500}',
    '.mh-legal{display:flex;justify-content:space-between;gap:16px;margin-top:28px;font-size:13px;color:var(--mut)}',
    '.mh-legal a{display:inline-flex;align-items:center;min-height:44px}',
    // tablet
    '@container mh (max-width:1099px){.mh-wrap{padding-left:32px;padding-right:32px}.mh-trk{padding:0 32px}.mh-nav{gap:20px}.mh-head .mh-btn:not(.mh-mb){display:none}.mh-svc{width:min(62cqi,620px)}}',
    '@container mh (max-width:899px){.mh-nav,.mh-head .mh-lang{display:none}.mh-head .mh-mb{display:inline-flex}.mh-shead{grid-template-columns:minmax(0,1fr);gap:18px}.mh-pr{grid-template-columns:minmax(0,1fr);gap:28px}.mh-wg{grid-template-columns:minmax(0,1fr);gap:44px}.mh-mg{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    // phone
    '@container mh (max-width:809px){.mh{--hd:var(--site-bar-h)}.mh-wrap{padding-left:20px;padding-right:20px}.mh-trk{padding:0 20px;gap:14px}' +
        '.mh-hero .mh-wrap{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto;padding-top:8px;padding-bottom:24px}.mh-hst{grid-column:1;grid-row:1;height:36svh;min-height:240px}.mh-htx{grid-row:2;padding:4px 0 20px}.mh-h1{font-size:clamp(32px,9.4cqi,42px)}.mh-grow{grid-row:3}.mh-giant{font-size:clamp(40px,12cqi,56px)}.mh-scroll{display:none}.mh-acts .mh-btn{flex:1 1 100%}' +
        '.mh-ag,.mh-pin,.mh-stg,.mh-fg{grid-template-columns:minmax(0,1fr);gap:12px}.mh-ag .mh-stage,.mh-pin .mh-stage{order:-1;height:42svh}.mh[data-motion=on] .mh-pinbox{align-items:flex-start;padding-top:8px}.mh-ag>div>p,.mh-atx>p{display:none}.mh-ly{margin-top:14px}.mh-ly li{padding:10px 0}.mh[data-motion=on] .mh-ly li:not([data-on=true]) p{display:none}.mh-bar{margin-top:14px}' +
        '.mh-svh{flex-direction:column;align-items:flex-start;gap:14px;margin-bottom:20px}.mh-svh p{display:none}.mh-svc{width:80cqi}.mh-svc .mh-stage{height:40svh;min-height:220px}.mh:not([data-motion=on]) .mh-trk{grid-template-columns:minmax(0,1fr);gap:40px}' +
        '.mh-mg{gap:28px 12px}.mh-mt h3{font-size:18px}.mh-mt p{display:none}' +
        '.mh-stg>div:first-child{display:contents}.mh-stg .mh-h2{order:0}.mh-stg .mh-lead{order:1;margin-top:4px}.mh-stg .mh-stage{order:2;height:44svh;margin-top:8px}.mh-stg .mh-opt{order:3;margin-top:8px}.mh-stg .mh-acts{order:4}' +
        '.mh-pose .mh-h2{font-size:40px}.mh-steps{margin-top:16px}.mh-steps li{padding:10px 0}.mh-steps p{font-size:14.5px}.mh[data-motion=on] .mh-steps li:not([data-on=true]) p{display:none}' +
        '.mh-fin{padding-top:56px}.mh-fg .mh-stage{order:-1;height:34svh}.mh-fg h2{font-size:clamp(52px,15cqi,72px)}.mh-cg{grid-template-columns:minmax(0,1fr);gap:8px;margin-top:48px}.mh-load{padding:20px}}',
    '@media (prefers-reduced-motion:reduce){.mh-load{display:none}.mh *,.mh *::before,.mh *::after{animation:none !important;transition-duration:.01ms !important}.mh-btn,.mh-lang button,.mh-ca,.mh-pill{transition:color .2s,background-color .2s,box-shadow .2s !important}}',
].join("")

const Arrow = ({ size = 16 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
)
const Out = () => (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 17L17 7M9 7h8v8" />
    </svg>
)
const Turn = () => (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 0 1 15.5-6.2M21 12a9 9 0 0 1-15.5 6.2M18 2v4h-4M6 22v-4h4" />
    </svg>
)

function H2(p: { id: string; lines: string[]; className?: string }) {
    return (
        <h2 id={p.id} className={p.className || "mh-h2"} data-split="">
            {p.lines.map((l, i) => (
                <span key={i}>
                    <Words text={l} />
                </span>
            ))}
        </h2>
    )
}

/**
 * Mosa Cucina — Home (motion). One kitchen island, modelled and animated in Blender, travels
 * through the page in a single 3D view: it assembles on arrival, comes apart layer by layer
 * as you scroll, turns in the services line-up, waits for you to try its materials, is drawn,
 * shaped and finished in "idea to fitting", and stands beside the closing call to action.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaHomeMotion(props: { defaultLang?: Lang; whatsapp?: string; modelUrl?: string; style?: React.CSSProperties }) {
    const { defaultLang = "fr", whatsapp = "212662585897", modelUrl = MODEL_URL, style } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const root = React.useRef<HTMLDivElement>(null)
    const cvs = React.useRef<HTMLCanvasElement>(null)
    const countRef = React.useRef<HTMLElement>(null)
    const anRef = React.useRef<HTMLElement>(null)
    const svRef = React.useRef<HTMLElement>(null)
    const trackRef = React.useRef<HTMLDivElement>(null)
    const poseRef = React.useRef<HTMLElement>(null)
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    useSiteLang(setLang)
    const [motion, setMotion] = React.useState<"off" | "on" | "still">("off")
    const [menu, setMenu] = React.useState(false)
    const [layer, setLayer] = React.useState(0)
    const [step, setStep] = React.useState(0)
    const [front, setFront] = React.useState(0)
    const [top, setTop] = React.useState(0)
    const S = React.useRef({ an: 0, sv: 0, po: 0, front: 0, top: 0 })
    const lastLayer = React.useRef(-2)
    const lastStep = React.useRef(-1)
    const lastVars = React.useRef<Record<string, string>>({})
    const threeOn = React.useRef(false)
    const kickRef = React.useRef<() => void>(() => {})
    const t = T[lang]
    const num = whatsapp.replace(/\D/g, "") || "212662585897"
    const wa = "https://wa.me/" + num + "?text=" + encodeURIComponent(t.waText)
    S.current.front = front
    S.current.top = top

    const chooseLang = (l: Lang) => {
        setLang(l)
        try {
            setSiteLang(l)
        } catch (e) {}
    }

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const saved = window.localStorage.getItem("mosa-lang")
            if (saved === "fr" || saved === "en") setLang(saved)
        } catch (e) {}
        setMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "on")
    }, [isCanvas])

    React.useEffect(() => {
        if (!menu) return
        const k = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenu(false)
        }
        window.addEventListener("keydown", k)
        return () => window.removeEventListener("keydown", k)
    }, [menu])

    useMotionLayer(root as any, motion === "on")

    // Scroll positions of the pinned sections: tone, layers, the sideways track, the steps.
    const sync = React.useCallback(() => {
        const el = root.current
        if (!el) return
        const vh = window.innerHeight
        const pinned = motion === "on"
        if (pinned) {
            const tones = el.querySelectorAll<HTMLElement>("[data-tone]")
            for (let n = 0; n < tones.length; n++) {
                const r = tones[n].getBoundingClientRect()
                if (r.top < vh * 0.5 && r.bottom > vh * 0.5) {
                    const tn = tones[n].getAttribute("data-tone") || "light"
                    if (el.getAttribute("data-tone") !== tn) el.setAttribute("data-tone", tn)
                    break
                }
            }
        }
        const setVar = (n: HTMLElement, k: string, key: string, v: string) => {
            if (lastVars.current[key] === v) return
            lastVars.current[key] = v
            n.style.setProperty(k, v)
        }
        const prog = (n: HTMLElement | null) => {
            if (!n) return 0
            const r = n.getBoundingClientRect()
            return clamp01(-r.top / Math.max(1, r.height - vh))
        }
        const an = anRef.current
        const pa = pinned ? prog(an) : 1
        S.current.an = pa
        if (an) setVar(an, "--p", "an", pa.toFixed(3))
        const e = smooth(0.06, 0.92, pa)
        const ly = !pinned ? -1 : e < 0.27 ? 0 : e < 0.52 ? 1 : e < 0.76 ? 2 : 3
        if (ly !== lastLayer.current) {
            lastLayer.current = ly
            setLayer(ly)
        }
        const sv = svRef.current
        const tr = trackRef.current
        if (sv && tr) {
            const p = pinned ? prog(sv) : 0
            S.current.sv = p
            const box = tr.parentElement as HTMLElement
            const max = Math.max(0, tr.offsetWidth - box.clientWidth)
            setVar(tr, "--tx", "tx", (-smooth(0.14, 0.9, p) * max).toFixed(1) + "px")
        }
        const po = poseRef.current
        const pp = pinned ? prog(po) : 1
        S.current.po = pp
        if (po) setVar(po, "--p", "po", pp.toFixed(3))
        const sn = Math.min(2, Math.floor(pp * 3))
        if (sn !== lastStep.current) {
            lastStep.current = sn
            setStep(sn)
        }
    }, [motion])
    const syncRef = React.useRef(sync)
    syncRef.current = sync

    React.useEffect(() => {
        if (motion === "off") return
        let raf = 0
        const on = () => {
            if (threeOn.current) return
            if (!raf)
                raf = requestAnimationFrame(() => {
                    raf = 0
                    syncRef.current()
                })
        }
        syncRef.current()
        window.addEventListener("scroll", on, { passive: true })
        window.addEventListener("resize", on)
        return () => {
            if (raf) cancelAnimationFrame(raf)
            window.removeEventListener("scroll", on)
            window.removeEventListener("resize", on)
        }
    }, [motion])

    // A material change in the studio redraws a still page.
    React.useEffect(() => {
        kickRef.current()
    }, [front, top])

    // The 3D view: one canvas behind the page, every object pinned to a stage in the layout.
    React.useEffect(() => {
        if (motion === "off") return
        const el = root.current
        const canvas = cvs.current
        if (!el || !canvas) return
        const still = motion === "still"
        let alive = true
        let raf = 0
        let cleanup = () => {}
        const markLoaded = () => el.setAttribute("data-loaded", "true")
        const failsafe = window.setTimeout(markLoaded, 3400)
        let shown = 0
        const counter = window.setInterval(() => {
            shown = Math.min(shown + 5, 92)
            if (countRef.current) countRef.current.textContent = ("00" + shown).slice(-3)
        }, 40)
        const gltfP = import(/* @vite-ignore */ /* webpackIgnore: true */ THREE_URL + "/examples/jsm/loaders/GLTFLoader.js").catch(() => null)

        loadKit()
            .then(async (kit) => {
                if (!alive) return
                const { THREE, RoundedBox } = kit
                const phone = el.clientWidth < 810
                const shadows = !phone
                const studio = makeStudio(kit, canvas, { shadows, exposure: 1.0, env: 0.7 })
                const { renderer, scene } = studio
                renderer.localClippingEnabled = true

                const cam = new THREE.PerspectiveCamera(24, 1, 0.5, 200)
                const DIST = 16
                cam.position.set(0, Math.sin(0.28) * DIST, Math.cos(0.28) * DIST)
                cam.lookAt(0, 0, 0)
                cam.updateMatrixWorld()
                const Rv = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0)
                const Uv = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1)
                const halfH = DIST * Math.tan((cam.fov * Math.PI) / 360)

                scene.add(new THREE.HemisphereLight(0xfffaf0, 0xc9c0ad, 0.8))
                const sun = new THREE.DirectionalLight(0xfff0d8, 2.0)
                sun.castShadow = shadows
                sun.shadow.mapSize.set(2048, 2048)
                sun.shadow.bias = -0.0004
                sun.shadow.normalBias = 0.02
                sun.shadow.radius = 4
                scene.add(sun, sun.target)
                const fillL = new THREE.DirectionalLight(0xe6eedc, 0.45)
                fillL.position.set(7, 3, 9)
                scene.add(fillL)

                const M: any = makeMaterials(THREE, { phone, hasEnv: studio.hasEnv })
                const X = extraMaterials(THREE, phone)
                const mk = maker(kit, shadows)

                /* ---- the kitchen: its own materials, so clipping and swaps touch nothing else ---- */
                const fullPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e5)
                const ghostPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1e5)
                const km: Record<string, any> = {}
                for (const n of ["walnut", "oak", "marble", "brass", "chalk", "ink", "olive", "sage", "glow"]) km[n] = M[n].clone()
                km.travertine = X.travertine.clone()
                km.stone = X.darkStone.clone()
                km.lacquer = X.lacquer.clone()
                const kList = Object.keys(km).map((k) => km[k])
                kList.forEach((m) => (m.clippingPlanes = [fullPlane]))
                const ghostMat = new THREE.MeshStandardMaterial({ color: "#E2E2EB", roughness: 0.92, transparent: true, opacity: 0, clippingPlanes: [ghostPlane] })
                const lineMat = new THREE.LineBasicMaterial({ color: "#8FA0FF", transparent: true, opacity: 0 })

                let model: any = null
                let setE = (_e: number) => {}
                const GL: any = await gltfP
                if (GL && GL.GLTFLoader && modelUrl) {
                    try {
                        const g: any = await new GL.GLTFLoader().loadAsync(modelUrl)
                        model = g.scene
                        model.traverse((o: any) => {
                            if (!o.isMesh) return
                            const n = o.material && o.material.name
                            o.material = km[n] || km.chalk
                            o.castShadow = shadows && n !== "glow"
                            o.receiveShadow = shadows
                        })
                        const tracks = (g.animations || []).reduce((a: any[], c: any) => a.concat(c.tracks), [])
                        if (tracks.length) {
                            const clip = new THREE.AnimationClip("explode", -1, tracks)
                            const mixer = new THREE.AnimationMixer(model)
                            mixer.clipAction(clip).play()
                            const dur = clip.duration
                            setE = (e: number) => mixer.setTime(clamp01(e) * dur * 0.999)
                        }
                    } catch (err) {
                        model = null
                    }
                }
                if (!alive) return
                if (!model) {
                    // The model could not load: the code-built island from the shared kit, taken apart in code.
                    model = buildIsland(mk, { ...M, ...km } as any)
                    const kids: any[] = []
                    model.traverse((o: any) => o.isMesh && kids.push(o))
                    const c = new THREE.Box3().setFromObject(model).getCenter(new THREE.Vector3())
                    const rest = kids.map((o) => {
                        const p = o.position.clone()
                        const d = p.clone().sub(c)
                        d.y = Math.abs(d.y) + 0.5
                        d.normalize()
                        return { o, p, d, t: clamp01(1 - p.y / 2.6) * 0.5 }
                    })
                    setE = (e: number) => {
                        for (const r of rest) r.o.position.copy(r.p).addScaledVector(r.d, smooth(r.t, r.t + 0.5, e) * 1.1)
                    }
                }
                setE(0)
                const meshes: any[] = []
                model.traverse((o: any) => o.isMesh && meshes.push(o))
                const fronts = meshes.filter((o) => o.material === km.walnut)
                const tops = meshes.filter((o) => o.material === km.marble)
                const lines: any[] = []
                const ghosts: any[] = []
                for (const m of meshes) {
                    const eg = new THREE.EdgesGeometry(m.geometry, 30)
                    const ls = new THREE.LineSegments(eg, lineMat)
                    ls.visible = false
                    ls.userData.n = eg.attributes.position.count
                    m.add(ls)
                    lines.push(ls)
                    const gh = new THREE.Mesh(m.geometry, ghostMat)
                    gh.visible = false
                    m.add(gh)
                    ghosts.push(gh)
                }

                type Obj = { pivot: any; spin: any; r: number; box: any; pres: number; x: number; y: number; s: number; yaw: number; pitch: number; init: boolean }
                const wrap = (content: any, rf = 1): Obj => {
                    const pivot = new THREE.Group()
                    const spin = new THREE.Group()
                    const off = new THREE.Group()
                    pivot.add(spin)
                    spin.add(off)
                    off.add(content)
                    scene.add(pivot)
                    content.updateMatrixWorld(true)
                    const box = new THREE.Box3().setFromObject(content)
                    const c = box.getCenter(new THREE.Vector3())
                    const s = box.getSize(new THREE.Vector3())
                    off.position.copy(c).multiplyScalar(-1)
                    pivot.visible = false
                    return { pivot, spin, r: 0.5 * Math.max(Math.hypot(s.x, s.z), s.y) * rf, box, pres: 0, x: 0, y: 0, s: 0.001, yaw: -0.6, pitch: 0, init: false }
                }

                const K = wrap(model)
                const catcher = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.ShadowMaterial({ opacity: 0.14 }))
                catcher.rotation.x = -Math.PI / 2
                catcher.position.set(0, K.box.min.y + 0.002, 0)
                catcher.receiveShadow = true
                catcher.visible = shadows
                model.parent.add(catcher)
                const wardrobe = wrap(buildWardrobe(mk, M))
                const bookcase = wrap(buildBookcase(mk, M))
                const tileGeo = RoundedBox ? new RoundedBox(1, 1.3, 0.07, 3, 0.03) : new THREE.BoxGeometry(1, 1.3, 0.07)
                const tiles = [M.walnut, M.oak, M.marble, X.travertine, X.lacquer, M.brass].map((m) => {
                    const mesh = new THREE.Mesh(tileGeo, m)
                    return wrap(mesh)
                })

                /* ---- stages, pointer, studio drag ---- */
                const stg: Record<string, HTMLElement> = {}
                el.querySelectorAll<HTMLElement>("[data-stage]").forEach((s) => (stg[s.getAttribute("data-stage") as string] = s))
                const KST = ["hero", "anat", "svc0", "studio", "pose", "fin"]
                let px = 0
                let py = 0
                let pxS = 0
                let pyS = 0
                let hover = -1
                const user = { yaw: -0.62, v: 0, drag: false, lx: 0 }
                const kick = () => {
                    if (!raf && alive) raf = requestAnimationFrame(frame)
                }
                kickRef.current = kick
                const onMove = (e: PointerEvent) => {
                    px = (e.clientX / window.innerWidth) * 2 - 1
                    py = (e.clientY / window.innerHeight) * 2 - 1
                }
                const sEl = stg.studio
                const setAria = () => {
                    if (!sEl) return
                    const deg = Math.round((((user.yaw * 180) / Math.PI) % 360 + 360) % 360)
                    sEl.setAttribute("aria-valuenow", String(deg))
                    sEl.setAttribute("aria-valuetext", deg + "°")
                }
                const down = (e: PointerEvent) => {
                    user.drag = true
                    user.lx = e.clientX
                    user.v = 0
                    try {
                        sEl.setPointerCapture(e.pointerId)
                    } catch (er) {}
                    kick()
                }
                const drag = (e: PointerEvent) => {
                    if (!user.drag) return
                    const dx = e.clientX - user.lx
                    user.lx = e.clientX
                    user.yaw += dx * 0.009
                    user.v = dx * 0.009
                    kick()
                }
                const up = () => {
                    user.drag = false
                    setAria()
                }
                const key = (e: KeyboardEvent) => {
                    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
                    e.preventDefault()
                    user.yaw += e.key === "ArrowLeft" ? -0.26 : 0.26
                    user.v = 0
                    setAria()
                    kick()
                }
                if (sEl) {
                    sEl.addEventListener("pointerdown", down)
                    sEl.addEventListener("pointermove", drag)
                    sEl.addEventListener("pointerup", up)
                    sEl.addEventListener("pointercancel", up)
                    sEl.addEventListener("keydown", key)
                }
                const tileEls = Array.prototype.slice.call(el.querySelectorAll("[data-tile]")) as HTMLElement[]
                const tIn = tileEls.map((te, i) => () => {
                    hover = i
                })
                const tOut = () => {
                    hover = -1
                }
                tileEls.forEach((te, i) => {
                    te.addEventListener("pointerenter", tIn[i])
                    te.addEventListener("pointerleave", tOut)
                })

                /* ---- the frame ---- */
                let W = 1
                let H = 1
                let last = performance.now()
                let time = 0
                let tLoad = 0
                let eS = still ? 0 : 1
                let shadowS = -1
                let fSel = -1
                let tSel = -1
                let poseMode = false
                let lastBest = ""
                let lastSig = NaN
                const allObjs = [K, wardrobe, bookcase, ...tiles]
                const tmp = new THREE.Vector3()
                const corner = new THREE.Vector3()

                const size = () => {
                    const wh = studio.fit(phone ? 1.5 : 1.75)
                    W = wh[0] || 1
                    H = wh[1] || 1
                    cam.aspect = W / H
                    cam.updateProjectionMatrix()
                }
                const seen = (r: DOMRect) => {
                    const vy = Math.min(r.bottom, H) - Math.max(r.top, 0)
                    const vx = Math.min(r.right, W) - Math.max(r.left, 0)
                    if (vy <= 0 || vx <= 0) return 0
                    return (vy / Math.min(r.height, H)) * (vx / Math.min(r.width, W))
                }
                const aim = (o: Obj, r: DOMRect, fill: number, dy = 0) => {
                    const cx = r.left + r.width / 2
                    const cy = r.top + r.height * (0.5 + dy)
                    const nx = (cx / W) * 2 - 1
                    const ny = 1 - (cy / H) * 2
                    const sz = Math.min(r.width, r.height) * fill * ((2 * halfH) / H)
                    return [nx * halfH * cam.aspect, ny * halfH, sz / (2 * o.r)]
                }
                // tg: where the object's stage is (it keeps following the stage while it leaves); want: 1 while the stage is in view.
                const drive = (o: Obj, tg: number[] | null, want: number, yawT: number, pitchT: number, k: number, kp: number, boost = 1) => {
                    if (tg) {
                        if (!o.init || o.pres < 0.03) {
                            o.x = tg[0]
                            o.y = tg[1]
                            o.s = tg[2]
                            o.yaw = yawT
                            o.pitch = pitchT
                            o.init = true
                        } else {
                            o.x += (tg[0] - o.x) * k
                            o.y += (tg[1] - o.y) * k
                            o.s += (tg[2] - o.s) * k
                        }
                    }
                    o.pres = still ? want : o.pres + (want - o.pres) * kp
                    if (!want && o.pres < 0.002) o.pres = 0
                    const vis = o.pres > 0.004
                    o.pivot.visible = vis
                    if (!vis) return
                    o.yaw += (near(yawT, o.yaw) - o.yaw) * k
                    o.pitch += (pitchT - o.pitch) * k
                    const pe = easeOut3(o.pres)
                    o.pivot.position.set(0, 0, 0).addScaledVector(Rv, o.x).addScaledVector(Uv, o.y - (1 - pe) * o.s * 0.6)
                    o.pivot.scale.setScalar(Math.max(0.0001, o.s * pe * boost))
                    o.spin.rotation.set(o.pitch, o.yaw, 0)
                }

                const frame = (now: number) => {
                    raf = 0
                    if (!alive) return
                    const dt = Math.min(0.05, (now - last) / 1000)
                    last = now
                    time += dt
                    syncRef.current()
                    size()
                    const k = still ? 1 : 1 - Math.exp(-dt * 7)
                    const kp = 1 - Math.exp(-dt * 5)
                    pxS += (px - pxS) * Math.min(1, dt * 3)
                    pyS += (py - pyS) * Math.min(1, dt * 3)
                    const st = S.current
                    const dark = el.getAttribute("data-tone") === "dark"

                    // The kitchen: the stage most in view holds it; between stages it flies.
                    let best = ""
                    let bestR: DOMRect | null = null
                    let bv = 0.12
                    for (const n of KST) {
                        const s = stg[n]
                        if (!s) continue
                        const r = s.getBoundingClientRect()
                        const v = seen(r)
                        if (v > bv) {
                            bv = v
                            best = n
                            bestR = r
                        }
                    }
                    if (best) lastBest = best
                    const mode = best || lastBest
                    const kR = bestR || (lastBest && stg[lastBest] ? stg[lastBest].getBoundingClientRect() : null)
                    const intro = still || !tLoad ? 0 : 1 - easeOut3((now - tLoad) / 2600)
                    let eT = 0
                    let yawT = -0.62
                    let pitchT = 0.05
                    let fill = 1
                    let dy = 0
                    if (mode === "hero") {
                        fill = phone ? 0.96 : 0.9
                        dy = phone ? 0 : -0.06
                        eT = still ? 0 : tLoad ? intro : 1
                        yawT = -0.62 - intro * 1.1 + pxS * 0.16
                        pitchT = 0.04 + pyS * 0.05
                    } else if (mode === "anat") {
                        fill = phone ? 0.68 : 0.74
                        dy = phone ? 0 : -0.07
                        eT = still ? 0.85 : smooth(0.06, 0.92, st.an)
                        yawT = -0.95 + st.an * 1.25 + pxS * 0.08
                        pitchT = 0.12
                    } else if (mode === "svc0" && kR) {
                        fill = 0.9
                        yawT = -0.55 - ((kR.left + kR.width / 2) / W - 0.5) * 1.3
                    } else if (mode === "studio") {
                        if (!user.drag && !still) {
                            user.yaw += user.v
                            user.v *= 0.92
                        }
                        yawT = user.yaw
                        pitchT = 0.08
                        fill = phone ? 0.86 : 0.8
                        dy = -0.05
                    } else if (mode === "pose") {
                        fill = phone ? 0.92 : 0.9
                        dy = phone ? 0 : -0.07
                        eT = still ? 0 : 0.62 * (1 - smooth(0.04, 0.6, st.po))
                        yawT = 0.55 - st.po * 1.15
                        pitchT = 0.1
                    } else if (mode === "fin") {
                        yawT = still ? -0.6 : -0.6 + time * 0.12
                        pitchT = 0.05
                    }
                    if (mode === "hero" && intro > 0) eS = eT
                    else eS += (eT - eS) * k
                    setE(eS)
                    drive(K, kR ? aim(K, kR, fill, dy) : null, best ? 1 : 0, yawT, pitchT, mode === "studio" && user.drag ? 1 : k, kp)

                    // Studio swaps
                    if (fSel !== st.front) {
                        fSel = st.front
                        const m = [km.walnut, km.oak, km.lacquer][fSel] || km.walnut
                        fronts.forEach((o) => (o.material = m))
                    }
                    if (tSel !== st.top) {
                        tSel = st.top
                        const m = [km.marble, km.travertine, km.stone][tSel] || km.marble
                        tops.forEach((o) => (o.material = m))
                    }

                    // "From idea to fitting": lines are drawn, the clay form fills in, the finish sweeps up.
                    const inPose = mode === "pose" && !still
                    if (inPose) {
                        const p = st.po
                        const a = smooth(0.02, 0.3, p)
                        const b = smooth(0.32, 0.48, p)
                        const c = smooth(0.64, 0.94, p)
                        lineMat.opacity = 0.9 * (1 - c)
                        for (const ls of lines) {
                            ls.visible = true
                            ls.geometry.setDrawRange(0, Math.floor((ls.userData.n * a) / 2) * 2)
                        }
                        ghostMat.opacity = b * 0.97
                        for (const gh of ghosts) gh.visible = b > 0.001
                        const showFull = c > 0.001
                        kList.forEach((m) => (m.visible = showFull))
                        K.pivot.updateMatrixWorld(true)
                        let y0 = Infinity
                        let y1 = -Infinity
                        const bx = K.box
                        const om = model.matrixWorld
                        for (let i = 0; i < 8; i++) {
                            corner.set(i & 1 ? bx.max.x : bx.min.x, i & 2 ? bx.max.y : bx.min.y, i & 4 ? bx.max.z : bx.min.z).applyMatrix4(om)
                            y0 = Math.min(y0, corner.y)
                            y1 = Math.max(y1, corner.y)
                        }
                        const h = y0 + (y1 - y0 + 0.02) * c
                        fullPlane.constant = h
                        ghostPlane.constant = -h
                        poseMode = true
                    } else if (poseMode) {
                        poseMode = false
                        lines.forEach((ls) => (ls.visible = false))
                        ghosts.forEach((gh) => (gh.visible = false))
                        kList.forEach((m) => (m.visible = true))
                        fullPlane.constant = 1e5
                        ghostPlane.constant = 1e5
                    }
                    catcher.visible = shadows && !dark
                    // The sun follows the kitchen so its shadow stays under it.
                    const ks = K.pivot.scale.x
                    sun.target.position.copy(K.pivot.position)
                    sun.position.copy(K.pivot.position).add(tmp.set(-3.4, 7.5, 5).multiplyScalar(Math.max(ks, 0.05)))
                    if (shadows && Math.abs(ks - shadowS) > 0.01) {
                        shadowS = ks
                        const sc = sun.shadow.camera
                        const s = 2.8 * Math.max(ks, 0.05)
                        sc.left = -s
                        sc.right = s
                        sc.top = s
                        sc.bottom = -s
                        sc.near = 0.05
                        sc.far = 30 * Math.max(ks, 0.05)
                        sc.updateProjectionMatrix()
                    }

                    // Wardrobe and bookcase ride the sideways services track.
                    const svcObjs: [Obj, string][] = [
                        [wardrobe, "svc1"],
                        [bookcase, "svc2"],
                    ]
                    for (const [o, n] of svcObjs) {
                        const s = stg[n]
                        const r = s ? s.getBoundingClientRect() : null
                        const on = r && seen(r) > 0.04 ? 1 : 0
                        const yw = r ? -0.5 - ((r.left + r.width / 2) / W - 0.5) * 1.3 + pxS * 0.08 : o.yaw
                        drive(o, r ? aim(o, r, 0.82) : null, on, yw, 0.05, k, kp)
                    }

                    // Material samples turn towards you as they arrive; the one under the pointer faces you.
                    tiles.forEach((o, i) => {
                        const s = stg["mat" + i]
                        const r = s ? s.getBoundingClientRect() : null
                        const on = r && seen(r) > 0.04 ? 1 : 0
                        const h = hover === i
                        let yw = r ? ((r.left + r.width / 2) / W - 0.5) * 0.7 + pxS * 0.28 : o.yaw
                        yw += (1 - easeOut3(o.pres)) * 1.6
                        let pt = -0.16 + pyS * 0.14
                        if (h) {
                            yw *= 0.15
                            pt = 0
                        }
                        drive(o, r ? aim(o, r, 0.74) : null, on, yw, pt, k, kp, h ? 1.07 : 1)
                    })

                    // Draw only when something on screen changed.
                    let sig = eS * 1009 + fSel * 3 + tSel * 5 + W * 0.37 + H * 0.71 + (dark ? 7 : 0)
                    if (poseMode) sig += lineMat.opacity * 13 + ghostMat.opacity * 17 + fullPlane.constant * 19
                    allObjs.forEach((o, i) => {
                        if (o.pivot.visible) sig += (i + 1) * (o.pres * 1.3 + o.x * 2.1 + o.y * 3.3 + o.s * 4.7 + o.yaw * 5.9 + o.pitch * 6.1 + o.pivot.scale.x * 7.3)
                    })
                    if (!(Math.abs(sig - lastSig) < 1e-7)) {
                        lastSig = sig
                        renderer.render(scene, cam)
                    }
                    if (!tLoad) {
                        tLoad = now + 450
                        window.clearInterval(counter)
                        if (countRef.current) countRef.current.textContent = "100"
                        window.setTimeout(markLoaded, 200)
                    }
                    if (!still && !document.hidden) raf = requestAnimationFrame(frame)
                }

                const onResize = () => kick()
                const onVis = () => {
                    if (!document.hidden) kick()
                }
                window.addEventListener("resize", onResize)
                document.addEventListener("visibilitychange", onVis)
                if (still) window.addEventListener("scroll", onResize, { passive: true })
                if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) window.addEventListener("pointermove", onMove, { passive: true })
                threeOn.current = true
                kick()

                cleanup = () => {
                    threeOn.current = false
                    kickRef.current = () => {}
                    window.removeEventListener("resize", onResize)
                    document.removeEventListener("visibilitychange", onVis)
                    window.removeEventListener("scroll", onResize)
                    window.removeEventListener("pointermove", onMove)
                    if (sEl) {
                        sEl.removeEventListener("pointerdown", down)
                        sEl.removeEventListener("pointermove", drag)
                        sEl.removeEventListener("pointerup", up)
                        sEl.removeEventListener("pointercancel", up)
                        sEl.removeEventListener("keydown", key)
                    }
                    tileEls.forEach((te, i) => {
                        te.removeEventListener("pointerenter", tIn[i])
                        te.removeEventListener("pointerleave", tOut)
                    })
                    lines.forEach((ls) => ls.geometry.dispose())
                    ghostMat.dispose()
                    lineMat.dispose()
                    kList.forEach((m) => m.dispose())
                    studio.dispose()
                }
            })
            .catch(() => {
                window.clearInterval(counter)
                markLoaded()
            })
        return () => {
            alive = false
            window.clearTimeout(failsafe)
            window.clearInterval(counter)
            if (raf) cancelAnimationFrame(raf)
            cleanup()
        }
    }, [motion, modelUrl])

    const navLinks = [URLS.services, URLS.realisations, URLS.about, URLS.contact]

    return (
        <div ref={root} className="mh mx" data-motion={motion} lang={lang} style={style} aria-label={t.aria}>
            <style dangerouslySetInnerHTML={{ __html: css + MOTION_CSS }} />
            <div className="mh-layer" aria-hidden="true">
                <div className="mh-sticky">
                    <canvas ref={cvs} />
                </div>
            </div>

            {!isCanvas ? (
                <div className="mh-load" aria-hidden="true">
                    <span className="mh-load-name">Mosa Cucina</span>
                    <div className="mh-load-row">
                        <span>{t.loading}</span>
                        <b ref={countRef as any}>000</b>
                    </div>
                </div>
            ) : null}

            {/* Room for the site's top bar (components/site/SiteHeader) */}
            <div aria-hidden="true" style={{ height: "var(--hd)" }} />

            <main className="mh-main">
                {/* 1. Hero: the island assembles on arrival */}
                <section className="mh-hero" data-tone="light">
                    <div className="mh-wrap">
                        <div className="mh-htx">
                            <p className="mh-meta mh-in" style={{ ["--d" as any]: 0 }}>{t.meta}</p>
                            <h1 className="mh-h1 mh-in" style={{ ["--d" as any]: 1 }}>{t.h1}</h1>
                            <div className="mh-in" style={{ ["--d" as any]: 2 }}>
                                <p className="mh-lead">{t.lead}</p>
                                <div className="mh-acts">
                                    <a className="mh-btn" href={URLS.contact}>{t.start}<Arrow /></a>
                                    <a className="mh-btn mh-btn--g" href={URLS.realisations}>{t.seeWork}</a>
                                </div>
                            </div>
                        </div>
                        <div className="mh-stage mh-hst" data-stage="hero" />
                        <div className="mh-grow">
                            <p className="mh-giant mh-in" style={{ ["--d" as any]: 3 }}>{t.giant}</p>
                            <span className="mh-scroll mh-in" style={{ ["--d" as any]: 4 }}>{t.scroll}<i aria-hidden="true" /></span>
                        </div>
                    </div>
                </section>

                {/* 2. Anatomy: scrolling takes the island apart, layer by layer */}
                <section ref={anRef} className="mh-an" data-tone="light" aria-labelledby="mh-an-t">
                    <div className="mh-pinbox">
                        <div className="mh-wrap mh-ag">
                            <div className="mh-atx">
                                <H2 id="mh-an-t" lines={t.anT} />
                                <p>{t.anP}</p>
                                <ol className="mh-ly">
                                    {t.layers.map((l, i) => (
                                        <li key={i} data-on={motion !== "on" || i === layer}>
                                            <h3><i className="mh-dot" style={{ ["--c" as any]: LAYER_C[i] }} aria-hidden="true" />{l[0]}</h3>
                                            <p>{l[1]}</p>
                                        </li>
                                    ))}
                                </ol>
                                <div className="mh-bar" aria-hidden="true"><i /></div>
                            </div>
                            <div className="mh-stage" data-stage="anat" />
                        </div>
                    </div>
                </section>

                {/* 3. What we make: a sideways line-up that turns as it passes */}
                <section ref={svRef} className="mh-sv" data-tone="light" aria-labelledby="mh-sv-t">
                    <div className="mh-pinbox">
                        <div className="mh-wrap mh-svh">
                            <div>
                                <H2 id="mh-sv-t" lines={t.svT} />
                                <p>{t.svP}</p>
                            </div>
                            <a className="mh-btn mh-btn--g" href={URLS.services}>{t.svAll}<Arrow /></a>
                        </div>
                        <div className="mh-tbox">
                            <div ref={trackRef} className="mh-trk">
                                {t.svc.map((s, i) => (
                                    <article key={i} className="mh-svc">
                                        <div className="mh-stage" data-stage={"svc" + i} />
                                        <h3>{s[0]}</h3>
                                        <p>{s[1]}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. Materials: samples that turn towards you */}
                <section className="mh-sec" data-tone="light" aria-labelledby="mh-mt-t">
                    <div className="mh-wrap">
                        <div className="mh-shead">
                            <H2 id="mh-mt-t" lines={t.mtT} />
                            <p>{t.mtP}</p>
                        </div>
                        <div className="mh-mg">
                            {t.mats.map((m, i) => (
                                <article key={i} className="mh-mt" data-tile="">
                                    <div className="mh-stage" data-stage={"mat" + i} />
                                    <h3><i className="mh-dot" style={{ ["--c" as any]: MAT_C[i] }} aria-hidden="true" />{m[0]}</h3>
                                    <p>{m[1]}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 5. Principles */}
                <section className="mh-sec" data-tone="light" aria-labelledby="mh-ap-t" style={{ paddingTop: 0 }}>
                    <div className="mh-wrap">
                        <div className="mh-shead">
                            <H2 id="mh-ap-t" lines={[t.apT]} />
                            <p>{t.apP}</p>
                        </div>
                        <div className="mh-pr">
                            {t.principles.map((p) => (
                                <article key={p[0]}>
                                    <h3>{p[0]}</h3>
                                    <p>{p[1]}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 6. Works */}
                <section className="mh-sec" data-tone="light" aria-labelledby="mh-w-t" style={{ paddingTop: 0 }}>
                    <div className="mh-wrap">
                        <div className="mh-shead">
                            <H2 id="mh-w-t" lines={t.wT} />
                            <p>{t.wP}</p>
                        </div>
                        <div className="mh-wg">
                            {WORKS.map((w, i) => {
                                const x = w[lang]
                                return (
                                    <a key={w.id} className="mh-card" href={URLS.realisations + "#p-" + w.id}>
                                        <div className="mh-ph" data-img="" style={{ ["--d" as any]: (i % 2) * 0.12 + "s" }}>
                                            <img src={w.img} alt={x[1]} loading="lazy" decoding="async" />
                                        </div>
                                        <div className="mh-cm">
                                            <small>{x[0]}</small>
                                            <h3>{x[1]}</h3>
                                            <p>{x[2]}</p>
                                            <span className="mh-ca" aria-hidden="true"><Out /></span>
                                        </div>
                                    </a>
                                )
                            })}
                        </div>
                        <div className="mh-all">
                            <a className="mh-btn mh-btn--g" href={URLS.realisations}>{t.wAll}<Arrow /></a>
                        </div>
                    </div>
                </section>

                {/* 7. Studio: turn the island, change its materials */}
                <section className="mh-sec" data-tone="light" aria-labelledby="mh-st-t" style={{ paddingTop: 0 }}>
                    <div className="mh-wrap mh-stg">
                        <div>
                            <H2 id="mh-st-t" lines={t.stT} />
                            <p className="mh-lead" style={{ fontSize: 17 }}>{t.stP}</p>
                            <div className="mh-opt">
                                <small id="mh-st-f">{t.stFronts}</small>
                                <div className="mh-pills" role="group" aria-labelledby="mh-st-f">
                                    {t.fronts.map((f, i) => (
                                        <button key={i} type="button" className="mh-pill" aria-pressed={front === i} onClick={() => setFront(i)}>
                                            <i className="mh-dot" style={{ ["--c" as any]: FRONT_C[i] }} aria-hidden="true" />
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mh-opt">
                                <small id="mh-st-p">{t.stTop}</small>
                                <div className="mh-pills" role="group" aria-labelledby="mh-st-p">
                                    {t.tops.map((f, i) => (
                                        <button key={i} type="button" className="mh-pill" aria-pressed={top === i} onClick={() => setTop(i)}>
                                            <i className="mh-dot" style={{ ["--c" as any]: TOP_C[i] }} aria-hidden="true" />
                                            {f}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="mh-acts">
                                <a className="mh-btn" href={URLS.studio}>{t.stOpen}<Arrow /></a>
                            </div>
                        </div>
                        <div className="mh-stage" data-stage="studio" role="slider" tabIndex={0} aria-label={t.stTurn} aria-valuemin={0} aria-valuemax={359} aria-valuenow={324}>
                            <span className="mh-hint"><Turn />{t.stHint}</span>
                        </div>
                    </div>
                </section>

                {/* 8. Team: the TAM site's portrait wall, in Mosa's colours */}
                <section className="mh-sec mh-dark" data-tone="dark" aria-labelledby="mh-tm-t">
                    <div className="mh-wrap">
                        <div className="mh-shead">
                            <H2 id="mh-tm-t" lines={t.tmT} />
                            <p>{t.tmP}</p>
                        </div>
                        <MosaTeamWall lang={lang} />
                    </div>
                </section>

                {/* 9. From idea to fitting: drawn, shaped, finished */}
                <section ref={poseRef} className="mh-pose mh-dark" data-tone="dark" aria-labelledby="mh-p-t">
                    <div className="mh-pinbox">
                        <div className="mh-wrap mh-pin">
                            <div>
                                <H2 id="mh-p-t" lines={t.pT} />
                                <ol className="mh-steps">
                                    {t.steps.map((s, i) => (
                                        <li key={s[0]} data-on={motion !== "on" || i === step}>
                                            <small>{"0" + (i + 1)}</small>
                                            <h3>{s[0]}</h3>
                                            <p>{s[1]}</p>
                                        </li>
                                    ))}
                                </ol>
                                <div className="mh-bar" aria-hidden="true"><i /></div>
                            </div>
                            <div className="mh-stage" data-stage="pose" />
                        </div>
                    </div>
                </section>

                {/* 10. Closing */}
                <section className="mh-fin mh-dark" data-tone="dark" aria-labelledby="mh-f-t">
                    <div className="mh-wrap mh-fg">
                        <div>
                            <small>{t.fKick}</small>
                            <H2 id="mh-f-t" lines={t.fT} className="" />
                            <p>{t.fP}</p>
                            <div className="mh-acts">
                                <a className="mh-btn" href={URLS.contact}>{t.start}<Arrow /></a>
                                <a className="mh-btn mh-btn--g" href={wa} target="_blank" rel="noopener">{t.fWa}</a>
                            </div>
                        </div>
                        <div className="mh-stage" data-stage="fin" />
                    </div>
                    <div className="mh-wrap">
                        <div className="mh-cg">
                            <div><small>{t.cLabels[0]}</small><a className="mh-u" href="mailto:bonjour@mosacucina.ma">bonjour@mosacucina.ma</a></div>
                            <div><small>{t.cLabels[1]}</small><a className="mh-u" href={wa} target="_blank" rel="noopener">+212 662 585 897</a></div>
                            <div><small>{t.cLabels[2]}</small><a className="mh-u" href="https://www.instagram.com/mosa.cucina/" target="_blank" rel="noopener">@mosa.cucina</a></div>
                        </div>
                        <div className="mh-legal">
                            <span>{t.legal}</span>
                            <a className="mh-u" href="#" onClick={(e) => {
                                e.preventDefault()
                                window.scrollTo({ top: 0, behavior: motion === "on" ? "smooth" : "auto" })
                            }}>{t.top}</a>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}

addPropertyControls(MosaHomeMotion, {
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr" },
    whatsapp: { type: ControlType.String, title: "WhatsApp", defaultValue: "212662585897" },
    modelUrl: { type: ControlType.String, title: "Modèle 3D", defaultValue: MODEL_URL },
})
