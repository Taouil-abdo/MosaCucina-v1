import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { setSiteLang, useSiteLang } from "@/lib/lang"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type View = "overview" | "designs" | "design" | "favorites" | "visit" | "project" | "requests" | "profile" | "help"
type Pt = [number, number]
interface Room { W: number; D: number; H?: number; shape: string; cut: string; cutW: number; cutD: number; pts?: [number, number][] }
interface PlanItem { x: number; z: number; w: number; d: number; rot: number; k: string; n: string; ne: string }
interface Design { id: string; name: string; createdAt: number; updatedAt: number; room: Room; count: number; total: number; sub?: number; install?: number; tax?: number; currency?: string; presetFr?: string; presetEn?: string; plan?: PlanItem[]; [k: string]: any }
interface Req { id: string; at: number; designId?: string; designName?: string; kind?: string; text: string }
interface Profile { name: string; phone: string; city: string; slot: number }
interface Fav { id: string; titleFr: string; titleEn: string; place?: string; city?: string; cat?: string; year?: string; img: string; at: number }
interface Visit { date: string; slot: number; city: string; area: string; designId: string; notes: string; sentAt: number }

const KEY = { designs: "mosa-designs", reqs: "mosa-requests", profile: "mosa-profile", lang: "mosa-lang", current: "mosa-studio-current", favs: "mosa-favs", visit: "mosa-visit" }
const EMPTY_PROFILE: Profile = { name: "", phone: "", city: "", slot: 0 }
const EMPTY_VISIT: Visit = { date: "", slot: 0, city: "", area: "", designId: "", notes: "", sentAt: 0 }

function readLS<T>(k: string, fb: T): T {
    try {
        const r = window.localStorage.getItem(k)
        if (!r) return fb
        const v = JSON.parse(r)
        return v == null ? fb : v
    } catch (e) {
        return fb
    }
}
function writeLS(k: string, v: any) {
    try {
        window.localStorage.setItem(k, JSON.stringify(v))
    } catch (e) {}
}
function removeLS(k: string) {
    try {
        window.localStorage.removeItem(k)
    } catch (e) {}
}
const vtName = (p: string, id: string) => p + String(id).replace(/[^a-zA-Z0-9_-]/g, "")
const isoDay = (d: Date) => d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2)

function roomPoly(r: Room): Pt[] {
    // plans drawn in the pro Studio keep their exact corners
    if (r.pts && r.pts.length >= 3) return r.pts.map((q) => [q[0], q[1]] as Pt)
    const W = r.W
    const D = r.D
    const cw = Math.max(40, Math.min(r.cutW || 0, W - 120))
    const cd = Math.max(40, Math.min(r.cutD || 0, D - 120))
    if (r.shape !== "L") return [[0, 0], [W, 0], [W, D], [0, D]]
    if (r.cut === "fr") return [[0, 0], [W, 0], [W, D - cd], [W - cw, D - cd], [W - cw, D], [0, D]]
    if (r.cut === "fl") return [[0, 0], [W, 0], [W, D], [cw, D], [cw, D - cd], [0, D - cd]]
    if (r.cut === "br") return [[0, 0], [W - cw, 0], [W - cw, cd], [W, cd], [W, D], [0, D]]
    return [[cw, 0], [W, 0], [W, D], [0, D], [0, cd], [cw, cd]]
}

const UNS = (id: string) => "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&q=80&w=900"
// Sample content: shown on the Framer canvas, or when the "Exemples" control is on.
function demo() {
    const now = Date.now()
    const mk = (id: string, name: string, W: number, D: number, island: boolean, fr: string, en: string, total: number, ago: number): Design => {
        const plan: PlanItem[] = []
        let x = 0
        const back: [number, string, string, string][] = [[60, "tall", "Réfrigérateur", "Fridge"], [60, "tall", "Colonne four", "Oven column"], [60, "base", "Trois tiroirs", "Three drawers"], [90, "base", "Évier", "Sink"], [60, "base", "Lave-vaisselle", "Dishwasher"], [80, "base", "Plaque", "Hob"], [60, "base", "Meuble bas à portes", "Base unit"]]
        back.forEach((b) => {
            if (x + b[0] <= W) {
                plan.push({ x: x + b[0] / 2, z: 30, w: b[0], d: 60, rot: 0, k: b[1], n: b[2], ne: b[3] })
                x += b[0]
            }
        })
        let z = 60
        ;[60, 60, 90].forEach((w) => {
            if (z + w <= D - 60) {
                plan.push({ x: 30, z: z + w / 2, w, d: 60, rot: 90, k: "base", n: "Meuble bas à portes", ne: "Base unit" })
                z += w
            }
        })
        if (island) plan.push({ x: W / 2 + 20, z: D * 0.64, w: 200, d: 95, rot: 0, k: "free", n: "Îlot", ne: "Island" })
        const sub = total / 1.296
        return { id, name, createdAt: now - ago - 864e5 * 3, updatedAt: now - ago, room: { W, D, H: 270, shape: "rect", cut: "fr", cutW: 160, cutD: 140 }, count: plan.length, total, sub, install: sub * 0.08, tax: total - sub * 1.08, currency: "DH", presetFr: fr, presetEn: en, plan }
    }
    const designs = [
        mk("demo1", "Cuisine en L, noyer", 480, 380, false, "Noyer & pierre claire", "Walnut & light stone", 86400, 36e5 * 2),
        mk("demo2", "Îlot central, olive", 560, 440, true, "Olive mat & marbre", "Matt olive & marble", 142300, 864e5 * 2),
        mk("demo3", "Version compacte", 360, 300, false, "Riad : sable & zellige", "Riad: sand & zellige", 58900, 864e5 * 9),
    ]
    const addVersions = (d: Design, steps: [number, number, string, string, number][]) => {
        const all = d.plan || []
        d.versions = steps.map((st, k) => ({ vid: "dv" + d.id + k, at: now - st[4], room: d.room, plan: all.slice(0, Math.max(0, all.length - st[0])), count: Math.max(0, all.length - st[0]), total: st[1], currency: "DH", presetFr: st[2], presetEn: st[3] }))
    }
    addVersions(designs[0], [[3, 61200, "Chêne clair & quartz", "Light oak & quartz", 864e5 * 5], [1, 79800, "Noyer & pierre claire", "Walnut & light stone", 864e5 * 2], [0, 86400, "Noyer & pierre claire", "Walnut & light stone", 36e5 * 2]])
    addVersions(designs[1], [[2, 118600, "Olive mat & marbre", "Matt olive & marble", 864e5 * 4], [0, 142300, "Olive mat & marbre", "Matt olive & marble", 864e5 * 2]])
    const favs: Fav[] = [
        { id: "dar-bouazza", titleFr: "Résidence Dar Bouazza", titleEn: "Dar Bouazza Residence", place: "Dar Bouazza", city: "Casablanca", cat: "cuisine", year: "2025", img: UNS("1622372738946-62e02505feb3"), at: now - 864e5 },
        { id: "anfa", titleFr: "Villa Anfa", titleEn: "Villa Anfa", place: "Anfa", city: "Casablanca", cat: "cuisine", year: "2024", img: UNS("1663811397261-916af74a9363"), at: now - 864e5 * 4 },
        { id: "palm", titleFr: "Dressing Master Palm", titleEn: "Master Palm wardrobe", place: "Palmeraie", city: "Marrakech", cat: "dressing", year: "2024", img: UNS("1720694035658-220bc2d2a3d1"), at: now - 864e5 * 6 },
    ]
    const reqs: Req[] = [{ id: "r1", at: now - 864e5, designId: "demo2", designName: "Îlot central, olive", kind: "design", text: "Bonjour Mosa Cucina,\nje vous envoie l’esquisse « Îlot central, olive » dessinée dans le Studio 3D." }]
    const d = new Date(now + 864e5 * 4)
    const visit: Visit = { date: isoDay(d), slot: 1, city: "Casablanca", area: "Anfa", designId: "demo2", notes: "", sentAt: now - 36e5 * 5 }
    const profile: Profile = { name: "Salma Bennani", phone: "", city: "Casablanca", slot: 1 }
    return { designs, favs, reqs, visit, profile }
}

const T = {
    fr: {
        space: "Mon espace", langLabel: "Langue", device: "Enregistré sur cet appareil",
        nav: { overview: "Aperçu", designs: "Esquisses", favorites: "Favoris", visit: "Visite", project: "Suivi", requests: "Demandes", profile: "Profil", help: "Aide" } as Record<string, string>,
        hello: "Bonjour.", helloName: "Bonjour, ",
        ovLead: "Vos esquisses, vos inspirations et la suite de votre projet, au même endroit.",
        newDesign: "Nouvelle esquisse", askVisit: "Demander une visite", open3d: "Ouvrir dans le studio", details: "Voir le détail", allDesigns: "Toutes mes esquisses",
        latest: "Dernière esquisse", noLatest: "Pas encore d’esquisse", noLatestP: "Dessinez votre cuisine dans le Studio 3D : elle apparaîtra ici.",
        cards: { designs: "Mes esquisses", favorites: "Mes favoris", visit: "Visite à domicile", project: "Suivi du projet" } as Record<string, string>,
        nDesigns: (n: number) => (n === 0 ? "Aucune esquisse" : n === 1 ? "1 esquisse" : n + " esquisses"),
        nFavs: (n: number) => (n === 0 ? "Aucun favori" : n === 1 ? "1 réalisation gardée" : n + " réalisations gardées"),
        nReqs: (n: number) => (n === 0 ? "Aucune demande" : n === 1 ? "1 demande" : n + " demandes"),
        visitNone: "Pas encore demandée", visitAsked: "Demandée pour le ",
        stepOf: (a: number, b: number) => "Étape " + a + " sur " + b,
        whereH: "Où en est votre projet",
        designsLead: "Chaque enregistrement dans le Studio 3D garde une nouvelle version, avec une image de votre cuisine. Ouvrez la dernière, ou revenez à une ancienne.",
        allH: "Toutes vos esquisses", nVersions: (n: number) => n + (n > 1 ? " versions" : " version"), history: "Voir l’historique",
        histH: "Historique des versions", histLead: "Chaque enregistrement dans le Studio garde une version. Touchez deux images pour les comparer, ou ouvrez une version dans le Studio.",
        oneVersion: "Une seule version pour l’instant. Enregistrez à nouveau dans le Studio : la suivante s’ajoutera ici, et celle-ci restera.",
        vLabel: (n: number) => "Version " + n, vCurrent: "Actuelle", vOpen: "Ouvrir cette version", cmpPick: (n: number) => "Comparer la version " + n,
        before: "Avant", after: "Après", changed: "Ce qui a changé", added: "Ajouté", removedL: "Retiré", samePieces: "Mêmes meubles, réglages différents.", cmpHint: "Touchez une deuxième image pour comparer.",
        shotAlt: (n: string) => "Vue 3D de " + n, proTag: "Studio pro",
        sort: "Trier", sorts: { recent: "Plus récentes", price: "Budget estimé", name: "Nom" } as Record<string, string>,
        viewList: "Liste", viewGrid: "Grille", viewLabel: "Affichage",
        items: " éléments", item: " élément", updated: "Modifiée le ", created: "Créée le ",
        rename: "Renommer", duplicate: "Dupliquer", del: "Supprimer", copy: " (copie)", nameLabel: "Nom de l’esquisse",
        deleted: "Esquisse supprimée.", undo: "Annuler", renamed: "Nom enregistré.", duplicated: "Copie créée.",
        send: "Envoyer à un conseiller", sent: "Message préparé dans WhatsApp.",
        emptyT: "Aucune esquisse pour l’instant.", emptyP: "Dessinez votre cuisine dans le Studio 3D, puis cliquez sur Enregistrer : elle apparaîtra ici.", emptyCta: "Dessiner ma cuisine",
        nfT: "Esquisse introuvable.", nfP: "Elle a peut-être été supprimée, ou enregistrée sur un autre téléphone ou navigateur.",
        room: "La pièce", shapes: { rect: "Rectangle", L: "En L" } as Record<string, string>, shape: "Forme", dims: "Dimensions", height: "Hauteur", finish: "Ambiance", count: "Éléments",
        listH: "Ce que contient l’esquisse", visitWith: "Demander une visite avec cette esquisse",
        budgetH: "Budget estimé", bSub: "Meubles et équipements", bInstall: "Pose", bTax: "TVA", bTotal: "Total TTC",
        budgetNote: "Estimation indicative tirée du Studio 3D. Le prix final est fixé après la visite et les mesures chez vous.",
        planAlt: "Plan vu de dessus : ",
        kinds: { base: "Meubles bas", tall: "Colonnes", wall: "Meubles hauts", free: "Îlot et pose libre" } as Record<string, string>,
        favH: "Mes favoris", favLead: "Les réalisations que vous avez gardées. Montrez-les à votre conseiller : c’est souvent le meilleur point de départ.",
        favSend: "Envoyer mes favoris", favRemove: "Retirer des favoris", favRemoved: "Retiré des favoris.", favBrowse: "Parcourir les réalisations",
        favEmptyT: "Aucun favori pour l’instant.", favEmptyP: "Dans les réalisations, ouvrez un projet et choisissez « Ajouter à mes favoris ».",
        cats: { cuisine: "Cuisine", dressing: "Dressing", mobilier: "Mobilier" } as Record<string, string>,
        visitH: "Visite à domicile", visitLead: "Notre équipe vient chez vous prendre les mesures et regarder la pièce avec vous. Choisissez un moment : un conseiller vous confirme le rendez-vous sur WhatsApp.",
        vDate: "Jour souhaité", vSlot: "Moment", vSlots: ["Le matin", "L’après-midi", "En fin de journée"], vCity: "Ville", vArea: "Quartier", vDesign: "Esquisse à préparer", vNone: "Aucune pour l’instant", vNotes: "Précisions", vNotesHint: "Étage, accès, travaux en cours, votre architecte…",
        vName: "Nom et prénom", vPhone: "Téléphone", vSubmit: "Envoyer la demande", vUpdate: "Mettre à jour la demande",
        vErrDate: "Choisissez un jour à partir d’aujourd’hui.", vErrCity: "Indiquez la ville.",
        vDoneT: "Demande envoyée.", vDoneP: (d: string, s: string) => "Visite souhaitée " + d + ", " + s.toLowerCase() + ". Un conseiller vous confirme le rendez-vous sur WhatsApp.",
        vEdit: "Modifier la demande", vClear: "Effacer la demande", vCleared: "Demande effacée.",
        vHowH: "Pendant la visite", vHow: [["Les mesures", "La pièce, les murs, les arrivées d’eau et d’électricité, relevés sur place."], ["Votre esquisse", "On la reprend avec vous, ou avec votre architecte, pour arriver au plan final."], ["La suite", "Votre conseiller vous envoie le devis, puis l’équipe réalise la pièce à la main, chez vous."]],
        projH: "Suivi du projet", projLead: "Les grandes étapes, de votre premier dessin à la pièce terminée. Après la visite, votre conseiller vous tient au courant sur WhatsApp.",
        steps: [
            ["Votre esquisse", "Dessinez la pièce et ses meubles dans le Studio 3D.", "Ouvrir le Studio 3D"],
            ["Envoyée à un conseiller", "Il étudie votre esquisse et revient vers vous avec ses questions.", "Envoyer une esquisse"],
            ["Visite et mesures chez vous", "L’équipe vient mesurer la pièce et ajuster le plan avec vous.", "Demander une visite"],
            ["Plan final et devis", "Votre conseiller vous envoie le plan validé et le devis.", ""],
            ["Réalisation chez vous", "L’équipe réalise et pose la pièce à la main, chez vous.", ""],
            ["Remise de la pièce", "On règle, on nettoie, on vous remet la pièce.", ""],
        ],
        stDone: "Fait", stNow: "En cours", stAsked: "Demandée", stNext: "À venir", stAdvisor: "Avec votre conseiller",
        reqH: "Mes demandes", reqLead: "Les messages préparés depuis votre espace. Les réponses de nos conseillers arrivent directement dans WhatsApp.",
        reqEmptyT: "Aucune demande envoyée.", reqEmptyP: "Depuis une esquisse, choisissez « Envoyer à un conseiller ». Le message est prêt, vous le relisez avant de l’envoyer.",
        again: "Renvoyer", about: "Esquisse : ", general: "Demande générale", visitReq: "Visite à domicile", favReq: "Favoris", writeUs: "Écrire à un conseiller",
        profH: "Profil", profLead: "Ces informations servent à préparer vos messages. Elles restent sur cet appareil et ne partent que lorsque vous envoyez un message.",
        fName: "Nom et prénom", fPhone: "Téléphone", fCity: "Ville du projet", fSlot: "Moment préféré pour un appel",
        slots: ["Indifférent", "Le matin", "L’après-midi", "En soirée"],
        save: "Enregistrer", saved: "Profil enregistré.",
        dataH: "Vos données", dataP: "Téléchargez une copie de vos esquisses et favoris, ou effacez tout ce que Mon espace garde sur cet appareil.",
        exportB: "Télécharger mes données", wipe: "Tout effacer", wipeSure: "Confirmer l’effacement", wiped: "Données effacées.",
        helpH: "Aide", helpLead: "Les réponses aux questions qu’on nous pose le plus sur Mon espace et la suite de votre projet.",
        faq: [
            ["Où sont enregistrées mes esquisses ?", "Sur cet appareil, dans ce navigateur. Si vous changez de téléphone ou de navigateur, elles n’y seront pas : téléchargez une copie depuis votre profil, ou envoyez vos esquisses à un conseiller."],
            ["Le prix affiché est-il définitif ?", "Non. C’est une estimation indicative calculée par le Studio 3D. Le prix final est fixé après la visite et les mesures chez vous, dans le devis de votre conseiller."],
            ["Comment se passe la visite à domicile ?", "Vous choisissez un jour et un moment, un conseiller vous confirme le rendez-vous sur WhatsApp. L’équipe vient prendre les mesures et reprend votre esquisse avec vous."],
            ["Qui réalise ma cuisine ?", "Notre équipe la réalise à la main, chez vous, d’après le plan validé avec vous ou avec votre architecte."],
            ["Puis-je travailler avec mon architecte ?", "Oui. Envoyez-nous votre esquisse ou ses plans : on travaille d’après son dessin et on l’invite à la visite si vous le souhaitez."],
            ["Comment effacer mes données ?", "Dans Profil, choisissez « Tout effacer ». Vos esquisses, favoris, demandes et coordonnées sont supprimés de cet appareil."],
        ],
        helpMore: "Une autre question ?", helpMoreP: "Un conseiller vous répond sur WhatsApp, en français ou en darija.",
        mHello: "Bonjour Mosa Cucina,", mIntro: "je vous envoie l’esquisse « ", mIntroEnd: " » dessinée dans le Studio 3D.", mDims: "Pièce : ", mItems: "Éléments : ", mFinish: "Ambiance : ", mBudget: "Budget estimé : ",
        mName: "Nom : ", mPhone: "Téléphone : ", mCity: "Ville : ", mSlot: "Disponible : ", mClose: "Pouvez-vous me recontacter pour en parler ?", mGeneral: "j’aimerais parler de mon projet avec un conseiller.",
        mFavs: "voici les réalisations qui m’inspirent :", mVisit: "je souhaite une visite à domicile pour mon projet.", mVDate: "Jour souhaité : ", mVArea: "Quartier : ", mVDesign: "Esquisse : ", mVNotes: "Précisions : ",
        locale: "fr-FR",
    },
    en: {
        space: "My space", langLabel: "Language", device: "Saved on this device",
        nav: { overview: "Overview", designs: "Sketches", favorites: "Favourites", visit: "Visit", project: "Progress", requests: "Requests", profile: "Profile", help: "Help" } as Record<string, string>,
        hello: "Hello.", helloName: "Hello, ",
        ovLead: "Your sketches, your inspiration and the next steps of your project, in one place.",
        newDesign: "New sketch", askVisit: "Request a visit", open3d: "Open in the studio", details: "See details", allDesigns: "All my sketches",
        latest: "Latest sketch", noLatest: "No sketch yet", noLatestP: "Draw your kitchen in Studio 3D: it will show up here.",
        cards: { designs: "My sketches", favorites: "My favourites", visit: "Home visit", project: "Project progress" } as Record<string, string>,
        nDesigns: (n: number) => (n === 0 ? "No sketches" : n === 1 ? "1 sketch" : n + " sketches"),
        nFavs: (n: number) => (n === 0 ? "No favourites" : n === 1 ? "1 project saved" : n + " projects saved"),
        nReqs: (n: number) => (n === 0 ? "No requests" : n === 1 ? "1 request" : n + " requests"),
        visitNone: "Not requested yet", visitAsked: "Requested for ",
        stepOf: (a: number, b: number) => "Step " + a + " of " + b,
        whereH: "Where your project stands",
        designsLead: "Every save in Studio 3D keeps a new version, with a picture of your kitchen. Open the latest, or go back to an older one.",
        allH: "All your sketches", nVersions: (n: number) => n + (n > 1 ? " versions" : " version"), history: "See the history",
        histH: "Version history", histLead: "Every save in the Studio keeps a version. Tap two pictures to compare them, or open a version in the Studio.",
        oneVersion: "Only one version so far. Save again in the Studio: the next one will appear here, and this one will stay.",
        vLabel: (n: number) => "Version " + n, vCurrent: "Current", vOpen: "Open this version", cmpPick: (n: number) => "Compare version " + n,
        before: "Before", after: "After", changed: "What changed", added: "Added", removedL: "Removed", samePieces: "Same pieces, different settings.", cmpHint: "Tap a second picture to compare.",
        shotAlt: (n: string) => "3D view of " + n, proTag: "Studio pro",
        sort: "Sort", sorts: { recent: "Most recent", price: "Estimated budget", name: "Name" } as Record<string, string>,
        viewList: "List", viewGrid: "Grid", viewLabel: "View",
        items: " items", item: " item", updated: "Changed ", created: "Created ",
        rename: "Rename", duplicate: "Duplicate", del: "Delete", copy: " (copy)", nameLabel: "Sketch name",
        deleted: "Sketch deleted.", undo: "Undo", renamed: "Name saved.", duplicated: "Copy created.",
        send: "Send to an advisor", sent: "Message ready in WhatsApp.",
        emptyT: "No sketches yet.", emptyP: "Draw your kitchen in Studio 3D, then press Save: it will show up here.", emptyCta: "Draw my kitchen",
        nfT: "Sketch not found.", nfP: "It may have been deleted, or saved on another phone or browser.",
        room: "The room", shapes: { rect: "Rectangle", L: "L-shaped" } as Record<string, string>, shape: "Shape", dims: "Size", height: "Height", finish: "Finish", count: "Items",
        listH: "What the sketch contains", visitWith: "Request a visit with this sketch",
        budgetH: "Estimated budget", bSub: "Units and appliances", bInstall: "Fitting", bTax: "VAT", bTotal: "Total incl. VAT",
        budgetNote: "Indicative estimate from Studio 3D. The final price is set after the visit and measurements in your home.",
        planAlt: "Top-down plan: ",
        kinds: { base: "Base units", tall: "Tall units", wall: "Wall units", free: "Island and free-standing" } as Record<string, string>,
        favH: "My favourites", favLead: "The projects you saved. Show them to your advisor: they are often the best place to start.",
        favSend: "Send my favourites", favRemove: "Remove from favourites", favRemoved: "Removed from favourites.", favBrowse: "Browse our projects",
        favEmptyT: "No favourites yet.", favEmptyP: "In our projects, open one and choose “Add to favourites”.",
        cats: { cuisine: "Kitchen", dressing: "Wardrobe", mobilier: "Furniture" } as Record<string, string>,
        visitH: "Home visit", visitLead: "Our team comes to your home to measure and look at the room with you. Pick a time: an advisor confirms the appointment on WhatsApp.",
        vDate: "Preferred day", vSlot: "Time", vSlots: ["Morning", "Afternoon", "Early evening"], vCity: "City", vArea: "Area", vDesign: "Sketch to prepare", vNone: "None for now", vNotes: "Details", vNotesHint: "Floor, access, ongoing works, your architect…",
        vName: "Full name", vPhone: "Phone", vSubmit: "Send the request", vUpdate: "Update the request",
        vErrDate: "Pick a day from today onwards.", vErrCity: "Enter the city.",
        vDoneT: "Request sent.", vDoneP: (d: string, s: string) => "Visit requested for " + d + ", " + s.toLowerCase() + ". An advisor confirms the appointment on WhatsApp.",
        vEdit: "Change the request", vClear: "Clear the request", vCleared: "Request cleared.",
        vHowH: "During the visit", vHow: [["Measurements", "The room, the walls, the water and power points, taken on site."], ["Your sketch", "We go through it with you, or with your architect, to reach the final plan."], ["What comes next", "Your advisor sends the quote, then the team builds the room by hand, in your home."]],
        projH: "Project progress", projLead: "The main steps, from your first sketch to the finished room. After the visit, your advisor keeps you posted on WhatsApp.",
        steps: [
            ["Your sketch", "Draw the room and its units in Studio 3D.", "Open Studio 3D"],
            ["Sent to an advisor", "They study your sketch and come back with their questions.", "Send a sketch"],
            ["Visit and measurements", "The team measures the room and adjusts the plan with you.", "Request a visit"],
            ["Final plan and quote", "Your advisor sends the approved plan and the quote.", ""],
            ["Built in your home", "The team builds and fits the room by hand, in your home.", ""],
            ["Handover", "We adjust, clean up and hand the room over to you.", ""],
        ],
        stDone: "Done", stNow: "In progress", stAsked: "Requested", stNext: "Coming up", stAdvisor: "With your advisor",
        reqH: "My requests", reqLead: "Messages prepared from your space. Our advisors reply directly in WhatsApp.",
        reqEmptyT: "No requests sent.", reqEmptyP: "From a sketch, choose “Send to an advisor”. The message is ready; you read it before sending.",
        again: "Send again", about: "Sketch: ", general: "General request", visitReq: "Home visit", favReq: "Favourites", writeUs: "Message an advisor",
        profH: "Profile", profLead: "These details are used to prepare your messages. They stay on this device and only leave when you send a message.",
        fName: "Full name", fPhone: "Phone", fCity: "Project city", fSlot: "Best time for a call",
        slots: ["Any time", "Morning", "Afternoon", "Evening"],
        save: "Save", saved: "Profile saved.",
        dataH: "Your data", dataP: "Download a copy of your sketches and favourites, or erase everything My space keeps on this device.",
        exportB: "Download my data", wipe: "Erase everything", wipeSure: "Confirm erase", wiped: "Data erased.",
        helpH: "Help", helpLead: "Answers to the questions we hear most about My space and the next steps of your project.",
        faq: [
            ["Where are my sketches saved?", "On this device, in this browser. If you switch phone or browser they won’t be there: download a copy from your profile, or send your sketches to an advisor."],
            ["Is the price final?", "No. It is an indicative estimate from Studio 3D. The final price is set after the visit and measurements in your home, in your advisor’s quote."],
            ["How does the home visit work?", "You pick a day and a time, and an advisor confirms the appointment on WhatsApp. The team measures the room and goes through your sketch with you."],
            ["Who builds my kitchen?", "Our team builds it by hand, in your home, from the plan approved with you or your architect."],
            ["Can I work with my architect?", "Yes. Send us your sketch or their drawings: we work from their plans and invite them to the visit if you like."],
            ["How do I erase my data?", "In Profile, choose “Erase everything”. Your sketches, favourites, requests and details are removed from this device."],
        ],
        helpMore: "Another question?", helpMoreP: "An advisor answers on WhatsApp, in French or Darija.",
        mHello: "Hello Mosa Cucina,", mIntro: "here is my sketch “", mIntroEnd: "” drawn in Studio 3D.", mDims: "Room: ", mItems: "Items: ", mFinish: "Finish: ", mBudget: "Estimated budget: ",
        mName: "Name: ", mPhone: "Phone: ", mCity: "City: ", mSlot: "Available: ", mClose: "Could you get back to me to talk it through?", mGeneral: "I’d like to talk about my project with an advisor.",
        mFavs: "here are the projects that inspire me:", mVisit: "I’d like a home visit for my project.", mVDate: "Preferred day: ", mVArea: "Area: ", mVDesign: "Sketch: ", mVNotes: "Details: ",
        locale: "en-GB",
    },
}

const ICO: Record<string, string> = {
    plus: "M12 5v14|M5 12h14",
    cube: "M12 3l8 4.5v9L12 21l-8-4.5v-9z|M12 12l8-4.5|M12 12v9|M12 12L4 7.5",
    copy: "M8 8h11v11H8z|M5 16V5h11",
    edit: "M4 20h4l11-11-4-4L4 16z|M13 7l4 4",
    trash: "M5 7h14|M10 7V4h4v3|M7 7l1 13h8l1-13",
    arrow: "M5 12h14|M13 6l6 6-6 6",
    back: "M19 12H5|M11 6l-6 6 6 6",
    send: "M4 12l16-8-6 16-3-6z|M11 14l9-10",
    down: "M12 4v12|M6 11l6 6 6-6|M5 20h14",
    heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
    home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
    check: "M5 12.5l4.5 4.5L19 7.5",
    list: "M9 6h11|M9 12h11|M9 18h11|M4 6h.01|M4 12h.01|M4 18h.01",
    grid: "M4 4h7v7H4z|M13 4h7v7h-7z|M4 13h7v7H4z|M13 13h7v7h-7z",
}
function Ico({ n, s = 18 }: { n: string; s?: number }) {
    return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {(ICO[n] || "").split("|").map((d, i) => (
                <path key={i} d={d} />
            ))}
        </svg>
    )
}

function Plan({ d, label }: { d: Design; label: string }) {
    const r: Room = d.room && d.room.W ? d.room : { W: 480, D: 380, shape: "rect", cut: "fr", cutW: 160, cutD: 140 }
    const P = roomPoly(r)
    const pad = Math.max(r.W, r.D) * 0.08
    const vb = [-pad, -pad, r.W + pad * 2, r.D + pad * 2].join(" ")
    const pts = P.map((p) => p.join(",")).join(" ")
    const items = (d.plan || []).filter((i) => i && i.k !== "ceil" && i.w > 0 && i.d > 0)
    return (
        <svg className="cs-plan" viewBox={vb} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
            <polygon points={pts} className="cs-floor" />
            {items.map((i, n) => (
                <rect key={n} x={i.x - i.w / 2} y={i.z - i.d / 2} width={i.w} height={i.d} rx={2} transform={"rotate(" + -(i.rot || 0) + " " + i.x + " " + i.z + ")"} className={"cs-it cs-k-" + i.k} vectorEffect="non-scaling-stroke" />
            ))}
            <polygon points={pts} className="cs-wall" vectorEffect="non-scaling-stroke" />
        </svg>
    )
}

const E = "cubic-bezier(.23,1,.32,1)"
const css = [
    "@view-transition{navigation:auto}",
    "::view-transition-old(root){animation:.22s ease-out both cs-vt-out}",
    "::view-transition-new(root){animation:.42s " + E + " both cs-vt-in}",
    "::view-transition-group(cs-ind){animation-duration:.55s;animation-timing-function:" + E + "}",
    "::view-transition-old(cs-band),::view-transition-new(cs-band){height:100%;object-fit:none;object-position:top left}",
    "::view-transition-group(*){animation-duration:.5s;animation-timing-function:" + E + "}",
    "@keyframes cs-vt-out{to{opacity:0}}",
    "@keyframes cs-vt-in{from{opacity:0}}",
    "@media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none !important}}",
    '.cs{--stone:#F0F0F7;--paper:#F7F7FB;--mist:#E2E2EB;--olive:#2E3BFF;--ink:#111219;--muted:#6F707D;--sage:#8FA0FF;--pale:#E4E4EE;--line:rgba(17,18,25,.14);--dline:rgba(240,240,247,.14);--e:' + E + ';position:relative;width:100%;min-height:86vh;container-type:inline-size;background:var(--stone);color:var(--ink);font-family:"Inter",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}',
    ".cs *{box-sizing:border-box}",
    ".cs-wrap{width:100%;max-width:1440px;margin:0 auto;padding-left:40px;padding-right:40px}",
    ".cs h1,.cs h2,.cs h3{margin:0;font-weight:500;letter-spacing:-.035em;text-wrap:balance}",
    ".cs p{margin:0;text-wrap:pretty}",
    ".cs a:focus-visible,.cs button:focus-visible,.cs input:focus-visible,.cs select:focus-visible,.cs textarea:focus-visible{outline:2px solid var(--olive);outline-offset:3px}",
    ".cs-band a:focus-visible,.cs-band button:focus-visible{outline-color:var(--sage)}",

    ".cs-band{background:var(--ink);color:var(--stone);view-transition-name:cs-band}",
    ".cs-bar{display:flex;align-items:center;justify-content:space-between;gap:24px;border-bottom:1px solid var(--dline)}",
    ".cs-tabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;margin-left:-12px}",
    ".cs-tabs::-webkit-scrollbar{display:none}",
    '.cs-tabs a{position:relative;display:inline-flex;align-items:center;gap:8px;height:60px;padding:0 12px;color:rgba(240,240,247,.6);text-decoration:none;font-size:15px;font-weight:500;white-space:nowrap;transition:color .2s var(--e)}',
    "@media (hover:hover){.cs-tabs a:hover{color:var(--stone)}}",
    ".cs-tabs a[aria-current=page]{color:var(--stone)}",
    ".cs-tabs a b{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:rgba(240,240,247,.1);font-size:12px;font-weight:500;line-height:20px;text-align:center;font-variant-numeric:tabular-nums}",
    ".cs-ind{position:absolute;left:12px;right:12px;bottom:-1px;height:2px;background:var(--sage);view-transition-name:cs-ind}",
    ".cs-bar-r{display:flex;align-items:center;gap:16px;flex-shrink:0}",
    ".cs-bar-r small{font-size:13px;color:rgba(240,240,247,.5);display:inline-flex;align-items:center;gap:8px}",
    '.cs-bar-r small::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--sage)}',
    ".cs-lang{display:inline-flex;gap:2px;padding:3px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--dline)}",
    '.cs-lang button{min-width:42px;height:32px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:rgba(240,240,247,.6);font:500 12px/1 "Inter",system-ui,sans-serif;letter-spacing:.08em;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    ".cs-lang button[aria-pressed=true]{background:var(--stone);color:var(--ink)}",
    ".cs-lang button:active{transform:scale(.96)}",

    ".cs-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:clamp(32px,5cqi,80px);align-items:end;padding:clamp(48px,6cqi,88px) 0 clamp(44px,5cqi,72px)}",
    ".cs-hero.is-solo{grid-template-columns:minmax(0,1fr)}",
    ".cs-h1{font-size:clamp(48px,6.6cqi,104px);line-height:.98;letter-spacing:-.05em}",
    ".cs-line{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}",
    ".cs-line>span{display:block}",
    ".cs-hero .cs-lead{margin-top:24px;max-width:54ch;font-size:18px;line-height:1.6;color:rgba(240,240,247,.68)}",
    ".cs-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:32px}",
    ".cs-back{display:inline-flex;align-items:center;gap:8px;margin-bottom:22px;color:rgba(240,240,247,.6);text-decoration:none;font-size:14px;font-weight:500;min-height:36px;transition:color .2s var(--e)}",
    ".cs-back svg{transition:transform .22s var(--e)}",
    "@media (hover:hover){.cs-back:hover{color:var(--stone)}.cs-back:hover svg{transform:translateX(-3px)}}",
    ".cs-aside{display:flex;flex-direction:column;gap:14px}",
    ".cs-aside .cs-pw{background:#1B1C26;box-shadow:inset 0 0 0 1px var(--dline);aspect-ratio:16/10}",
    ".cs-aside-m{display:flex;justify-content:space-between;align-items:baseline;gap:16px;font-size:15px}",
    ".cs-aside-m span{color:rgba(240,240,247,.6)}",
    ".cs-aside-m a{color:var(--stone);text-decoration:none;font-weight:500}",
    ".cs-meter{display:flex;flex-direction:column;gap:14px;padding:24px;border-radius:4px;box-shadow:inset 0 0 0 1px var(--dline)}",
    ".cs-meter b{font-size:clamp(36px,3.6cqi,52px);font-weight:500;letter-spacing:-.04em;line-height:1}",
    ".cs-meter span{font-size:15px;color:rgba(240,240,247,.62)}",
    ".cs-bars{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}",
    ".cs-bars i{height:4px;border-radius:2px;background:rgba(240,240,247,.14)}",
    ".cs-bars i[data-s=done]{background:var(--sage)}",
    ".cs-bars i[data-s=now]{background:linear-gradient(90deg,var(--sage) 50%,rgba(240,240,247,.14) 50%)}",

    '.cs-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:52px;padding:0 22px;border-radius:3px;font:500 15px/1 "Inter",system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;white-space:nowrap;background:var(--ink);color:var(--stone);transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    ".cs-b:active{transform:scale(.97)}",
    ".cs-b svg{transition:transform .22s var(--e)}",
    "@media (hover:hover){.cs-b:hover{background:#2E3BFF}.cs-b:hover svg.cs-go{transform:translateX(3px)}}",
    ".cs-b.is-light{background:var(--stone);color:var(--ink)}",
    "@media (hover:hover){.cs-b.is-light:hover{background:var(--pale)}}",
    ".cs-b.is-ghost{background:transparent;color:var(--stone);box-shadow:inset 0 0 0 1px rgba(240,240,247,.28)}",
    "@media (hover:hover){.cs-b.is-ghost:hover{background:rgba(240,240,247,.08);box-shadow:inset 0 0 0 1px rgba(240,240,247,.5)}}",
    ".cs-b.is-q{background:transparent;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}",
    "@media (hover:hover){.cs-b.is-q:hover{background:rgba(17,18,25,.05);box-shadow:inset 0 0 0 1px rgba(17,18,25,.32)}}",
    ".cs-b.is-wa{background:#1F6F43;color:#fff}",
    "@media (hover:hover){.cs-b.is-wa:hover{background:#185A36}}",
    ".cs-b.is-warn{background:#8A2E1F;color:#fff}",
    ".cs-b.is-sm{height:40px;padding:0 14px;font-size:14px}",
    '.cs-ib{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border:0;border-radius:3px;background:transparent;color:var(--muted);cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    ".cs-ib:active{transform:scale(.94)}",
    "@media (hover:hover){.cs-ib:hover{background:rgba(17,18,25,.07);color:var(--ink)}.cs-ib.is-del:hover{color:#8A2E1F}}",

    ".cs-body{padding:clamp(48px,5cqi,80px) 0 120px}",
    ".cs-sec+.cs-sec{margin-top:clamp(56px,6cqi,96px)}",
    ".cs-sec-h{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:24px}",
    ".cs-sec-h h2,.cs-sec>h2{font-size:clamp(26px,2.6cqi,40px);line-height:1.05;letter-spacing:-.04em}",
    ".cs-sec>h2{margin-bottom:24px}",
    ".cs-u{position:relative;display:inline-flex;align-items:center;gap:8px;color:var(--ink);text-decoration:none;font-size:15px;font-weight:500;padding:8px 0;white-space:nowrap}",
    '.cs-u::after{content:"";position:absolute;left:0;right:0;bottom:4px;height:1px;background:currentColor;transform-origin:right;transform:scaleX(.0001);transition:transform .45s var(--e)}',
    ".cs-u svg{transition:transform .22s var(--e)}",
    "@media (hover:hover){.cs-u:hover::after{transform-origin:left;transform:none}.cs-u:hover svg{transform:translateX(3px)}}",

    ".cs-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}",
    ".cs-card{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:40px;min-height:200px;padding:24px;border-radius:4px;background:var(--mist);color:var(--ink);text-decoration:none;transition:background-color .3s var(--e),transform .3s var(--e)}",
    ".cs-card h3{font-size:22px;line-height:1.15;letter-spacing:-.025em}",
    ".cs-card p{margin-top:8px;font-size:15px;color:var(--muted)}",
    ".cs-card>svg{align-self:flex-end;color:var(--olive);transition:transform .3s var(--e)}",
    "@media (hover:hover){.cs-card:hover{background:var(--pale);transform:translateY(-2px)}.cs-card:hover>svg{transform:translateX(4px)}}",
    ".cs-card:active{transform:scale(.99)}",

    ".cs-pw{position:relative;aspect-ratio:4/3;background:var(--mist);border-radius:3px;overflow:hidden;display:flex;align-items:center;justify-content:center}",
    ".cs-plan{width:100%;height:100%;display:block;transition:transform .7s var(--e)}",
    ".cs-floor{fill:#F7F7FB}",
    ".cs-wall{fill:none;stroke:var(--ink);stroke-width:2.5px}",
    ".cs-aside .cs-wall{stroke:#F7F7FB}",
    ".cs-it{stroke:rgba(17,18,25,.55);stroke-width:1px}",
    ".cs-k-base{fill:var(--sage)}",
    ".cs-k-tall{fill:var(--olive)}",
    ".cs-k-wall{fill:rgba(143,160,255,.35);stroke-dasharray:3 2}",
    ".cs-k-free{fill:#A2A3B0}",
    ".cs-k-deco{fill:var(--pale)}",

    ".cs-tools{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:28px}",
    ".cs-tools-r{display:flex;align-items:center;gap:12px}",
    ".cs-tools label{display:inline-flex;align-items:center;gap:10px;font-size:14px;color:var(--muted)}",
    '.cs-sel{height:40px;padding:0 34px 0 12px;border:0;border-radius:3px;background-color:var(--paper);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:500 14px "Inter",system-ui,sans-serif;appearance:none;cursor:pointer;background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 17px) 18px,calc(100% - 12px) 18px;background-size:5px 5px;background-repeat:no-repeat}',
    ".cs-seg{display:inline-flex;gap:2px;padding:3px;border-radius:4px;box-shadow:inset 0 0 0 1px var(--line)}",
    '.cs-seg button{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 10px;border:0;border-radius:3px;background:transparent;color:var(--muted);font:500 13px "Inter",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e)}',
    ".cs-seg button[aria-pressed=true]{background:var(--ink);color:var(--stone)}",
    ".cs-n{font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums}",

    ".cs-index{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(32px,5cqi,80px);align-items:start}",
    ".cs-names{list-style:none;margin:0;padding:0;counter-reset:n}",
    ".cs-names a{display:flex;align-items:baseline;gap:16px;padding:6px 0;color:#A2A3B0;text-decoration:none;transition:color .3s var(--e)}",
    ".cs-names a span{font-size:clamp(32px,4.2cqi,64px);font-weight:500;letter-spacing:-.045em;line-height:1.08}",
    ".cs-names a small{font-size:14px;font-variant-numeric:tabular-nums;color:var(--muted);opacity:0;transform:translateX(-6px);transition:opacity .3s var(--e),transform .3s var(--e)}",
    '.cs-names a[data-on=true]{color:var(--ink)}',
    '.cs-names a[data-on=true] span::after{content:"";display:inline-block;width:.16em;height:.16em;margin-left:.08em;background:#111219}',
    ".cs-names a[data-on=true] small{opacity:1;transform:none}",
    ".cs-prev{position:sticky;top:24px;display:flex;flex-direction:column;gap:16px}",
    ".cs-prev .cs-pw{aspect-ratio:5/4;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}",
    ".cs-prev-m{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 16px;font-size:15px}",
    ".cs-prev-m b{font-weight:500;font-size:20px;letter-spacing:-.02em}",
    ".cs-prev-m span{color:var(--muted);font-variant-numeric:tabular-nums}",
    ".cs-prev-a{display:flex;align-items:center;gap:4px;flex-wrap:wrap}",
    ".cs-prev-a .cs-b{margin-right:8px}",

    ".cs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}",
    ".cs-dcard{display:flex;flex-direction:column;background:var(--paper);border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;transition:transform .3s var(--e),box-shadow .3s var(--e)}",
    "@media (hover:hover){.cs-dcard:hover{transform:translateY(-2px);box-shadow:inset 0 0 0 1px rgba(17,18,25,.24),0 18px 40px -24px rgba(17,18,25,.35)}.cs-dcard:hover .cs-plan{transform:scale(1.03)}}",
    ".cs-dcard .cs-pw{border-radius:0}",
    ".cs-dcard-l{display:block;color:inherit;text-decoration:none}",
    ".cs-dcard-b{display:flex;flex-direction:column;gap:6px;padding:20px 20px 6px}",
    ".cs-dcard-b h3{font-size:20px;line-height:1.2;letter-spacing:-.02em}",
    ".cs-meta{font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums}",
    ".cs-price{font-size:17px;font-weight:500;letter-spacing:-.01em;margin-top:6px;font-variant-numeric:tabular-nums}",
    ".cs-dcard-f{display:flex;align-items:center;gap:4px;padding:12px 12px 14px 20px;margin-top:auto}",
    ".cs-dcard-f .cs-b{margin-right:auto}",
    '.cs-in{width:100%;height:40px;padding:0 10px;border:0;border-radius:3px;background:#fff;box-shadow:inset 0 0 0 1px var(--olive);color:var(--ink);font:500 18px "Inter",system-ui,sans-serif;letter-spacing:-.01em}',

    ".cs-empty{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:center;padding:40px;background:var(--paper);border-radius:4px;box-shadow:inset 0 0 0 1px var(--line)}",
    ".cs-empty h2{font-size:clamp(26px,2.6cqi,38px);line-height:1.05}",
    ".cs-empty p{margin-top:12px;font-size:16px;line-height:1.6;color:var(--muted);max-width:52ch}",

    ".cs-detail{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:24px;align-items:start}",
    ".cs-detail .cs-pw{aspect-ratio:5/4;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}",
    ".cs-panel{background:var(--paper);border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);padding:28px}",
    ".cs-panel+.cs-panel{margin-top:16px}",
    ".cs-panel h2{font-size:20px;line-height:1.2;letter-spacing:-.02em;margin-bottom:18px}",
    ".cs-dl{display:grid;grid-template-columns:auto 1fr;gap:10px 20px;margin:0;font-size:15px}",
    ".cs-dl dt{color:var(--muted)}",
    ".cs-dl dd{margin:0;text-align:right;font-variant-numeric:tabular-nums}",
    ".cs-total{display:flex;justify-content:space-between;align-items:baseline;margin-top:16px;padding-top:16px;border-top:1px solid var(--line)}",
    ".cs-total span{font-size:15px}",
    ".cs-total b{font-size:28px;font-weight:500;letter-spacing:-.03em;font-variant-numeric:tabular-nums}",
    ".cs-note{margin-top:14px !important;font-size:13px;line-height:1.55;color:var(--muted)}",
    ".cs-list{list-style:none;margin:0;padding:0;columns:2;column-gap:32px}",
    ".cs-list li{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid var(--line);font-size:15px;break-inside:avoid}",
    ".cs-list li span{color:var(--muted);font-variant-numeric:tabular-nums}",
    ".cs-legend{display:flex;flex-wrap:wrap;gap:16px;margin-top:14px;font-size:13px;color:var(--muted)}",
    ".cs-legend span{display:inline-flex;align-items:center;gap:8px}",
    ".cs-legend i{width:12px;height:12px;border-radius:2px;box-shadow:inset 0 0 0 1px rgba(17,18,25,.4)}",
    ".cs-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}",

    ".cs-favs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}",
    ".cs-fav{position:relative;display:flex;flex-direction:column;gap:14px}",
    ".cs-fav-img{position:relative;aspect-ratio:4/5;border-radius:3px;overflow:hidden;background:var(--mist)}",
    ".cs-fav-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1s var(--e)}",
    "@media (hover:hover){.cs-fav:hover .cs-fav-img img{transform:scale(1.03)}}",
    ".cs-fav-x{position:absolute;top:12px;right:12px;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:0;border-radius:50%;background:rgba(247,247,251,.92);color:var(--olive);cursor:pointer;transition:transform .14s var(--e),background-color .2s var(--e)}",
    ".cs-fav-x svg{fill:currentColor}",
    ".cs-fav-x:active{transform:scale(.92)}",
    "@media (hover:hover){.cs-fav-x:hover{background:#fff}}",
    ".cs-fav h3{font-size:20px;line-height:1.2;letter-spacing:-.02em}",
    ".cs-fav p{margin-top:4px;font-size:14px;color:var(--muted)}",

    ".cs-two{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:clamp(32px,5cqi,80px);align-items:start}",
    ".cs-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 24px}",
    ".cs-f{display:flex;flex-direction:column;gap:8px;border:0;margin:0;padding:0;min-width:0}",
    ".cs-f.is-wide{grid-column:1/-1}",
    ".cs-f>span,.cs-f legend{font-size:14px;font-weight:500;padding:0}",
    ".cs-f small{font-size:13px;color:var(--muted)}",
    ".cs-f small.is-err{color:#8A2E1F}",
    '.cs-f input,.cs-f select,.cs-f textarea{width:100%;height:52px;padding:0 14px;border:0;border-radius:3px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:400 16px "Inter",system-ui,sans-serif;transition:box-shadow .2s var(--e)}',
    ".cs-f textarea{height:auto;min-height:110px;padding:14px;line-height:1.5;resize:vertical}",
    ".cs-f input:focus,.cs-f select:focus,.cs-f textarea:focus{outline:none;box-shadow:inset 0 0 0 1.5px var(--olive)}",
    ".cs-f [aria-invalid=true]{box-shadow:inset 0 0 0 1.5px #8A2E1F}",
    ".cs-chips{display:flex;flex-wrap:wrap;gap:8px}",
    '.cs-chips button{height:44px;padding:0 16px;border:0;border-radius:3px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);font:500 15px "Inter",system-ui,sans-serif;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    ".cs-chips button:active{transform:scale(.97)}",
    ".cs-chips button[aria-pressed=true]{background:var(--ink);color:var(--stone);box-shadow:none}",
    ".cs-form-a{grid-column:1/-1;display:flex;align-items:center;gap:16px;flex-wrap:wrap}",
    ".cs-ok{font-size:14px;color:var(--olive);opacity:0;transform:translateY(4px);transition:opacity .25s var(--e),transform .25s var(--e)}",
    ".cs-ok[data-on=true]{opacity:1;transform:none}",
    ".cs-how{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}",
    ".cs-how li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;padding:22px 0;border-bottom:1px solid var(--line)}",
    ".cs-how i{font-style:normal;font-size:14px;color:var(--olive);font-variant-numeric:tabular-nums;padding-top:3px}",
    ".cs-how h3{font-size:19px;line-height:1.2;letter-spacing:-.02em}",
    ".cs-how p{margin-top:6px;font-size:15px;line-height:1.6;color:var(--muted)}",
    ".cs-done{display:grid;grid-template-columns:auto minmax(0,1fr);gap:20px;align-items:start;padding:28px;border-radius:4px;background:var(--pale)}",
    ".cs-done>svg{width:44px;height:44px;padding:10px;border-radius:50%;background:#111219;color:var(--stone)}",
    ".cs-done h2{font-size:24px;line-height:1.15;letter-spacing:-.03em}",
    ".cs-done p{margin-top:8px;font-size:16px;line-height:1.6;color:#2A2B36}",
    ".cs-done .cs-actions{margin-top:18px}",

    ".cs-tl{list-style:none;margin:0;padding:0;max-width:860px}",
    ".cs-st{position:relative;display:grid;grid-template-columns:56px minmax(0,1fr) auto;gap:20px;padding:0 0 36px}",
    '.cs-st::before{content:"";position:absolute;left:21px;top:44px;bottom:0;width:2px;background:var(--line)}',
    ".cs-st:last-child::before{display:none}",
    ".cs-st[data-s=done]::before{background:#111219}",
    ".cs-dot{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);font-size:14px;font-weight:500;color:var(--muted);font-variant-numeric:tabular-nums}",
    ".cs-st[data-s=done] .cs-dot{background:#111219;color:var(--stone);box-shadow:none}",
    ".cs-st[data-s=now] .cs-dot,.cs-st[data-s=asked] .cs-dot{background:var(--ink);color:var(--stone);box-shadow:0 0 0 6px rgba(46,59,255,.18)}",
    ".cs-st[data-s=now] .cs-dot::after,.cs-st[data-s=asked] .cs-dot::after{content:\"\";position:absolute;inset:-6px;border-radius:50%;box-shadow:0 0 0 1px var(--olive);animation:cs-pulse 2.4s var(--e) infinite}",
    "@keyframes cs-pulse{0%{opacity:.9;transform:scale(1)}80%,100%{opacity:0;transform:scale(1.35)}}",
    ".cs-st h3{font-size:clamp(20px,2cqi,26px);line-height:1.2;letter-spacing:-.025em;padding-top:8px}",
    ".cs-st p{margin-top:6px;font-size:15px;line-height:1.6;color:var(--muted);max-width:52ch}",
    ".cs-st .cs-u{margin-top:6px}",
    ".cs-chip{align-self:start;margin-top:10px;padding:6px 10px;border-radius:2px;font-size:12px;font-weight:500;white-space:nowrap;background:var(--mist);color:var(--muted)}",
    ".cs-st[data-s=done] .cs-chip{background:var(--pale);color:var(--olive)}",
    ".cs-st[data-s=now] .cs-chip,.cs-st[data-s=asked] .cs-chip{background:var(--ink);color:var(--stone)}",

    ".cs-reqs{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}",
    ".cs-req{display:grid;grid-template-columns:160px minmax(0,1fr) auto;gap:24px;align-items:start;padding:24px 0;border-bottom:1px solid var(--line)}",
    ".cs-req time{font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums;padding-top:3px}",
    ".cs-req h3{font-size:18px;line-height:1.3;letter-spacing:-.015em}",
    ".cs-req h3 a{color:inherit;text-decoration:none;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .4s var(--e)}",
    "@media (hover:hover){.cs-req h3 a:hover{background-size:100% 1px}}",
    ".cs-req p{margin-top:8px;font-size:15px;line-height:1.6;color:var(--muted);white-space:pre-line;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}",
    ".cs-data{margin-top:56px;padding-top:36px;border-top:1px solid var(--line);max-width:760px}",
    ".cs-data h2{font-size:24px;line-height:1.15}",
    ".cs-data p{margin-top:10px;font-size:15px;line-height:1.6;color:var(--muted);max-width:56ch}",

    ".cs-faq{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}",
    ".cs-faq li{border-bottom:1px solid var(--line)}",
    '.cs-q{display:flex;width:100%;align-items:center;justify-content:space-between;gap:24px;padding:24px 0;border:0;background:transparent;color:var(--ink);font:500 clamp(18px,1.7cqi,22px)/1.3 "Inter",system-ui,sans-serif;letter-spacing:-.015em;text-align:left;cursor:pointer}',
    ".cs-q i{position:relative;flex:0 0 auto;width:16px;height:16px}",
    '.cs-q i::before,.cs-q i::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.6px;margin-top:-.8px;background:currentColor;transition:transform .35s var(--e)}',
    ".cs-q i::after{transform:rotate(90deg)}",
    ".cs-q[aria-expanded=true] i::after{transform:rotate(0)}",
    ".cs-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s var(--e)}",
    ".cs-a[data-open=true]{grid-template-rows:1fr}",
    ".cs-a>div{overflow:hidden}",
    ".cs-a p{padding:0 48px 26px 0;font-size:16px;line-height:1.65;color:var(--muted);max-width:70ch}",
    ".cs-more{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;margin-top:48px;padding:32px;border-radius:4px;background:var(--ink);color:var(--stone)}",
    ".cs-more h2{font-size:clamp(24px,2.4cqi,32px);line-height:1.1}",
    ".cs-more p{margin-top:8px;color:rgba(240,240,247,.66);font-size:16px}",

    ".cs-toast{position:fixed;left:50%;bottom:28px;z-index:50;display:flex;align-items:center;gap:16px;min-height:52px;padding:0 10px 0 20px;border-radius:4px;background:var(--ink);color:var(--stone);font-size:15px;box-shadow:0 20px 40px -18px rgba(0,0,0,.5);transform:translate(-50%,0);animation:cs-toast .35s var(--e) both}",
    ".cs-toast.is-plain{padding-right:20px}",
    '.cs-toast button{height:36px;padding:0 12px;border:0;border-radius:3px;background:rgba(240,240,247,.12);color:var(--sage);font:500 14px "Inter",system-ui,sans-serif;cursor:pointer}',
    "@keyframes cs-toast{from{opacity:0;transform:translate(-50%,12px)}}",
    "@keyframes cs-toast-m{from{opacity:0;transform:translateY(12px)}}",
    "@keyframes cs-in{from{opacity:0;transform:translateY(18px)}}",
    "@keyframes cs-up{from{transform:translateY(105%)}}",
    ".cs[data-motion=on] .cs-line>span{animation:cs-up .95s var(--e) both}",
    ".cs[data-motion=on] [data-rv]{animation:cs-in .8s var(--e) both;animation-delay:calc(var(--i,0) * 70ms + 120ms)}",
    ".cs-shot{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:opacity .45s var(--e),transform .7s var(--e)}",
    "@media (hover:hover){.cs-dcard:hover .cs-shot{opacity:0}.cs-feat>.cs-pw:hover .cs-shot{transform:scale(1.02)}}",
    ".cs-tags{position:absolute;left:12px;top:12px;z-index:1;display:flex;gap:6px;flex-wrap:wrap}",
    ".cs-tags span{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:999px;background:rgba(240,240,247,.92);color:var(--ink);font-size:12.5px;font-weight:500;font-variant-numeric:tabular-nums}",
    ".cs-feat{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:clamp(24px,4cqi,56px);align-items:end;margin-bottom:clamp(64px,7cqi,112px)}",
    ".cs-feat>.cs-pw{aspect-ratio:16/10;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}",
    ".cs-feat-m h2{font-size:clamp(30px,3.4cqi,50px);line-height:1.02;letter-spacing:-.045em;font-weight:500;margin:0 0 10px}",
    ".cs-feat-f{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:24px 0 0;border-top:1px solid var(--line)}",
    ".cs-feat-f div{padding:14px 12px 0 0;display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:4px}",
    ".cs-feat-f div+div{padding-left:14px;border-left:1px solid var(--line)}",
    ".cs-feat-f dt{font-size:13px;color:var(--muted)}",
    ".cs-feat-f dd{margin:0;font-size:18px;letter-spacing:-.01em;font-variant-numeric:tabular-nums}",
    ".cs-vstrip{list-style:none;margin:24px 0 0;padding:0;display:flex;gap:8px}",
    ".cs-vstrip li{flex:0 1 76px;min-width:0}",
    ".cs-vstrip a{display:block;border-radius:3px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--line);transition:transform .2s var(--e),box-shadow .2s var(--e)}",
    ".cs-vstrip a[data-on=true]{box-shadow:0 0 0 2px var(--olive)}",
    ".cs-vstrip .cs-pw{aspect-ratio:4/3;border-radius:0}",
    "@media (hover:hover){.cs-vstrip a:hover{transform:translateY(-2px)}}",
    ".cs-feat-a{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}",
    ".cs-tools-h{display:flex;align-items:baseline;gap:12px;margin:0;font-size:clamp(24px,2.4cqi,34px);line-height:1.05;letter-spacing:-.04em;font-weight:500}",
    ".cs-tools-h .cs-n{font-size:15px;letter-spacing:0;color:var(--muted);font-variant-numeric:tabular-nums}",
    ".cs-hist{margin-top:clamp(64px,7cqi,112px);padding-top:clamp(40px,4cqi,56px);border-top:1px solid var(--line);scroll-margin-top:96px}",
    ".cs-hist-h{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px;align-items:end;margin-bottom:28px}",
    ".cs-hist-h h2{margin:0;font-size:clamp(26px,2.6cqi,40px);line-height:1.05;letter-spacing:-.04em;font-weight:500}",
    ".cs-hist-h p{margin:0;max-width:52ch;justify-self:end;font-size:15.5px;line-height:1.55;color:var(--muted)}",
    ".cs-hint{margin:0 0 20px;font-size:14px;color:var(--muted)}",
    ".cs-cmp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr)) minmax(260px,.85fr);gap:16px;align-items:start;margin-bottom:32px}",
    ".cs-cmp figure{margin:0}",
    ".cs-cmp .cs-pw{aspect-ratio:4/3;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}",
    ".cs-cmp figcaption{margin-top:10px;font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums}",
    ".cs-cmp figcaption b{font-weight:500;color:var(--ink);margin-right:6px}",
    ".cs-diff h3{margin:0 0 16px;font-size:18px;font-weight:500;letter-spacing:-.02em}",
    ".cs-dlist{margin-top:18px;padding-top:14px;border-top:1px solid var(--line)}",
    ".cs-dlist span{display:block;font-size:13px;color:var(--muted);margin-bottom:8px}",
    ".cs-dlist ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:15px}",
    ".cs-dlist li{display:flex;align-items:center;gap:10px}",
    ".cs-dlist li::before{content:\"\";flex:0 0 auto;width:8px;height:8px;border-radius:50%;background:#111219}",
    ".cs-dlist li[data-k=del]::before{background:transparent;box-shadow:inset 0 0 0 1.5px #8A2E1F}",
    ".cs-vrow{list-style:none;margin:0;padding:2px 2px 14px;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(220px,250px);gap:16px;overflow-x:auto;scroll-snap-type:x proximity;overscroll-behavior-x:contain}",
    ".cs-vc{scroll-snap-align:start;display:flex;flex-direction:column;background:var(--paper);border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;transition:box-shadow .25s var(--e)}",
    ".cs-vc[data-on=true]{box-shadow:inset 0 0 0 2px var(--olive)}",
    ".cs-vc>.cs-pw,.cs-vc-pick .cs-pw{aspect-ratio:4/3;border-radius:0}",
    ".cs-vc-pick{position:relative;display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;font:inherit;color:inherit}",
    ".cs-vc-pick:active{transform:scale(.99)}",
    "@media (hover:hover){.cs-vc[data-on=false] .cs-vc-pick:hover .cs-shot{transform:scale(1.03)}}",
    ".cs-vc-tag{position:absolute;left:10px;top:10px;z-index:1;display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:999px;background:#111219;color:var(--stone);font-size:12.5px;font-weight:500}",
    ".cs-vc-b{display:flex;flex-direction:column;gap:3px;padding:14px 16px 10px}",
    ".cs-vc-b b{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:500;letter-spacing:-.01em}",
    ".cs-vc-cur{font-size:12px;font-weight:500;color:var(--olive);padding:2px 8px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(46,59,255,.35)}",
    ".cs-vc-b small{font-size:13.5px;color:var(--muted);font-variant-numeric:tabular-nums}",
    ".cs-vc-b .cs-u{font-size:14px;margin-top:4px;min-height:40px}",
    "@container (max-width:1000px){.cs-feat{grid-template-columns:minmax(0,1fr);align-items:start}.cs-cmp{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-cmp .cs-diff{grid-column:1/-1}.cs-hist-h{grid-template-columns:minmax(0,1fr)}.cs-hist-h p{justify-self:start}}",
    "@container (max-width:600px){.cs-feat-f dd{font-size:16px}.cs-feat-a .cs-b{flex:1 1 100%}.cs-cmp{gap:10px}.cs-cmp figcaption{font-size:12.5px}.cs-vrow{grid-auto-columns:minmax(200px,72%)}.cs-tools{align-items:flex-end}}",
    "@media (prefers-reduced-motion:reduce){.cs *{animation:none !important;transition:none !important}}",

    "@container (max-width:1000px){.cs-wrap{padding-left:28px;padding-right:28px}.cs-hero{grid-template-columns:minmax(0,1fr);align-items:start}.cs-cards{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-index{grid-template-columns:minmax(0,1fr)}.cs-prev{display:none}.cs-names a small{opacity:1;transform:none}.cs-names a{color:var(--ink)}.cs-names a[data-on=true] span::after{display:none}.cs-detail,.cs-two{grid-template-columns:minmax(0,1fr)}.cs-favs{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-bar-r small{display:none}}",
    "@container (max-width:600px){.cs-wrap{padding-left:20px;padding-right:20px}.cs-bar{flex-direction:column-reverse;align-items:stretch;gap:0}.cs-bar-r{justify-content:flex-end;padding-top:12px}.cs-tabs{margin:0 -20px;padding:0 8px}.cs-tabs a{height:52px;font-size:14px}.cs-hero{padding:36px 0 40px}.cs-hero .cs-lead{font-size:16px}.cs-acts .cs-b{flex:1 1 auto}.cs-cards{grid-template-columns:minmax(0,1fr)}.cs-card{min-height:0;flex-direction:row;align-items:center;gap:16px}.cs-card>svg{align-self:center}.cs-names a{flex-direction:column;gap:2px;padding:10px 0;border-bottom:1px solid var(--line)}.cs-names a span{font-size:30px}.cs-grid,.cs-favs,.cs-form{grid-template-columns:minmax(0,1fr)}.cs-empty{grid-template-columns:minmax(0,1fr);padding:28px 24px}.cs-list{columns:1}.cs-req{grid-template-columns:minmax(0,1fr);gap:8px}.cs-req .cs-b{justify-self:start;margin-top:8px}.cs-panel{padding:22px}.cs-st{grid-template-columns:44px minmax(0,1fr);gap:16px}.cs-st .cs-chip{grid-column:2;justify-self:start;margin-top:-8px;order:3}.cs-st::before{left:21px}.cs-a p{padding-right:0}.cs-more{padding:24px}.cs-toast{left:16px;right:16px;transform:none;animation-name:cs-toast-m}.cs-done{grid-template-columns:minmax(0,1fr)}}",
].join("\n")

type Props = { view?: View; sample?: boolean; defaultLang?: Lang; whatsappUrl?: string; studioUrl?: string; studioProUrl?: string; realisationsUrl?: string; basePath?: string; style?: React.CSSProperties }

/**
 * Mosa Cucina, client space. One component, nine views chosen with the View control.
 * Reads what Studio 3D and Réalisations save on the visitor's device (localStorage).
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function MosaClientSpace(props: Props) {
    const { view = "overview", defaultLang = "fr", whatsappUrl = "https://wa.me/212662585897", studioUrl = ROUTES.studio, studioProUrl = ROUTES.studio, realisationsUrl = ROUTES.realisations, basePath = ROUTES.space, sample = false, style } = props
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const useDemo = isCanvas || sample
    const D0 = React.useMemo(() => (useDemo ? demo() : null), [useDemo])
    const tabsRef = React.useRef<HTMLElement>(null)
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    useSiteLang(setLang)
    const [designs, setDesigns] = React.useState<Design[]>(D0 ? D0.designs : [])
    const [reqs, setReqs] = React.useState<Req[]>(D0 ? D0.reqs : [])
    const [favs, setFavs] = React.useState<Fav[]>(D0 ? D0.favs : [])
    const [visit, setVisit] = React.useState<Visit>(D0 ? D0.visit : EMPTY_VISIT)
    const [profile, setProfile] = React.useState<Profile>(D0 ? D0.profile : EMPTY_PROFILE)
    const [draft, setDraft] = React.useState<Profile>(D0 ? D0.profile : EMPTY_PROFILE)
    const [vDraft, setVDraft] = React.useState<Visit>(EMPTY_VISIT)
    const [vEditing, setVEditing] = React.useState(false)
    const [vTried, setVTried] = React.useState(false)
    const [detailId, setDetailId] = React.useState<string | null>(D0 ? "demo2" : null)
    const [ready, setReady] = React.useState(!!D0)
    const [sort, setSort] = React.useState("recent")
    const [layout, setLayout] = React.useState<"list" | "grid">("list")
    const [hov, setHov] = React.useState(0)
    const [editing, setEditing] = React.useState<string | null>(null)
    const [nameDraft, setNameDraft] = React.useState("")
    const [toast, setToast] = React.useState<{ msg: string; k: number; undo?: () => void } | null>(null)
    const [savedOk, setSavedOk] = React.useState(false)
    const [wipeArm, setWipeArm] = React.useState(false)
    const [faqOpen, setFaqOpen] = React.useState<number>(0)
    const [shots, setShots] = React.useState<Record<string, { u: string; t: number }>>({})
    const [cmp, setCmp] = React.useState<string[]>([])
    React.useEffect(() => {
        if (view !== "design" || isCanvas || typeof window === "undefined" || window.location.hash !== "#historique") return
        const id = window.setTimeout(() => {
            const el = document.getElementById("historique")
            if (el) el.scrollIntoView({ block: "start" })
        }, 350)
        return () => window.clearTimeout(id)
    }, [view, designs.length])
    const t = T[lang]

    const load = React.useCallback(() => {
        if (D0) return
        const ds = readLS<Design[]>(KEY.designs, [])
        setDesigns(Array.isArray(ds) ? ds.filter((d) => d && d.id) : [])
        const sh = readLS<any>("mosa-shots", {})
        setShots(sh && typeof sh === "object" && !Array.isArray(sh) ? sh : {})
        const rs = readLS<Req[]>(KEY.reqs, [])
        setReqs(Array.isArray(rs) ? rs : [])
        const fs = readLS<Fav[]>(KEY.favs, [])
        setFavs(Array.isArray(fs) ? fs.filter((f) => f && f.id) : [])
        const v = { ...EMPTY_VISIT, ...readLS<Partial<Visit>>(KEY.visit, {}) }
        setVisit(v)
        const p = { ...EMPTY_PROFILE, ...readLS<Partial<Profile>>(KEY.profile, {}) }
        setProfile(p)
        setDraft(p)
    }, [D0])

    React.useLayoutEffect(() => {
        const tabs = tabsRef.current
        if (tabs) {
            const a = tabs.querySelector("[aria-current=page]") as HTMLElement | null
            if (a && tabs.scrollWidth > tabs.clientWidth) tabs.scrollLeft = a.offsetLeft - tabs.clientWidth / 2 + a.offsetWidth / 2
        }
        if (isCanvas) return
        try {
            const l = window.localStorage.getItem(KEY.lang)
            if (l === "fr" || l === "en") setLang(l)
        } catch (e) {}
        load()
        const qs = new URLSearchParams(window.location.search)
        if (!D0) setDetailId(qs.get("id"))
        const want = qs.get("design")
        if (want) setVDraft((v) => ({ ...v, designId: want }))
        if (window.matchMedia("(max-width: 1000px)").matches) setLayout("grid")
        setReady(true)
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion("on")
        // Pages of the site load ahead of the click, so moving between them feels instant.
        try {
            if (!document.querySelector("script[data-mosa-spec]") && (HTMLScriptElement as any).supports && (HTMLScriptElement as any).supports("speculationrules")) {
                const s = document.createElement("script")
                s.type = "speculationrules"
                s.setAttribute("data-mosa-spec", "")
                s.textContent = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: ROUTES.studio + "*" } }] }, eagerness: "moderate" }], prefetch: [{ where: { href_matches: ROUTES.studio + "*" }, eagerness: "moderate" }] })
                document.head.appendChild(s)
            }
        } catch (e) {}
        const onStore = (e: StorageEvent) => {
            if (!e.key || e.key.indexOf("mosa-") === 0) load()
        }
        const onShow = () => load()
        window.addEventListener("storage", onStore)
        window.addEventListener("pageshow", onShow)
        document.addEventListener("prerenderingchange", onShow)
        return () => {
            window.removeEventListener("storage", onStore)
            window.removeEventListener("pageshow", onShow)
            document.removeEventListener("prerenderingchange", onShow)
        }
    }, [isCanvas, load, D0])

    React.useEffect(() => {
        if (!toast) return
        const id = window.setTimeout(() => setToast(null), toast.undo ? 6000 : 3200)
        return () => window.clearTimeout(id)
    }, [toast])
    React.useEffect(() => {
        if (!savedOk) return
        const id = window.setTimeout(() => setSavedOk(false), 2400)
        return () => window.clearTimeout(id)
    }, [savedOk])
    React.useEffect(() => {
        if (!wipeArm) return
        const id = window.setTimeout(() => setWipeArm(false), 4000)
        return () => window.clearTimeout(id)
    }, [wipeArm])

    const say = (msg: string, undo?: () => void) => setToast({ msg, k: Date.now(), undo })
    const chooseLang = (l: Lang) => {
        setLang(l)
        try {
            window.localStorage.setItem(KEY.lang, l)
        } catch (e) {}
    }
    const persist = (next: Design[]) => {
        setDesigns(next)
        if (!D0) writeLS(KEY.designs, next)
    }

    const href = (v: View, id?: string) => {
        if (v === "overview") return basePath
        if (v === "design") return basePath + "/design?id=" + encodeURIComponent(id || "")
        const seg: Record<string, string> = { designs: "/designs", favorites: "/favoris", visit: "/visite", project: "/suivi", requests: "/demandes", profile: "/profil", help: "/aide" }
        return basePath + (seg[v] || "") + (v === "visit" && id ? "?design=" + encodeURIComponent(id) : "")
    }
    const studio = (id?: string) => {
        const d = id ? designs.find((x) => x.id === id) : undefined
        const pro = !!(d && (d.pro || (d.room && d.room.pts)))
        return (pro ? studioProUrl : studioUrl) + (id ? "?design=" + encodeURIComponent(id) : "?new=1")
    }
    const money = (v: number, cur?: string) => (Math.round((v || 0) / 10) * 10).toLocaleString(t.locale) + " " + (cur || "DH")
    const date = (ms: number) => (ms ? new Date(ms).toLocaleDateString(t.locale, { day: "numeric", month: "long", year: new Date(ms).getFullYear() === new Date().getFullYear() ? undefined : "numeric" }) : "")
    const dayLabel = (iso: string) => {
        const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/)
        if (!m) return iso
        return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toLocaleDateString(t.locale, { weekday: "long", day: "numeric", month: "long" })
    }
    const metres = (cm: number) => (Math.round(cm) / 100).toLocaleString(t.locale, { maximumFractionDigits: 2 })
    const dims = (d: Design) => (d.room ? metres(d.room.W) + " × " + metres(d.room.D) + " m" : "")
    const countLabel = (n: number) => n + (n === 1 ? t.item : t.items)
    const presetName = (d: Design) => (lang === "fr" ? d.presetFr : d.presetEn) || ""
    const favTitle = (f: Fav) => (lang === "fr" ? f.titleFr : f.titleEn) || f.titleFr
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const waLink = (text: string) => "https://wa.me/" + number + "?text=" + encodeURIComponent(text)
    const planLabel = (d: Design) => t.planAlt + d.name

    const profileLines = (p: Profile = profile) => {
        const out: string[] = []
        if (p.name.trim()) out.push(t.mName + p.name.trim())
        if (p.phone.trim()) out.push(t.mPhone + p.phone.trim())
        if (p.city.trim()) out.push(t.mCity + p.city.trim())
        if (p.slot) out.push(t.mSlot + t.slots[p.slot])
        return out
    }
    const withProfile = (lines: string[], p?: Profile) => {
        const pl = profileLines(p)
        return lines.concat(pl.length ? [""].concat(pl) : [])
    }
    const designMessage = (d: Design) =>
        withProfile([t.mHello, t.mIntro + d.name + t.mIntroEnd, "", t.mDims + dims(d), t.mItems + d.count].concat(presetName(d) ? [t.mFinish + presetName(d)] : []).concat([t.mBudget + money(d.total, d.currency)])).concat(["", t.mClose]).join("\n")
    const generalMessage = () => withProfile([t.mHello, t.mGeneral]).join("\n")
    const favMessage = () => withProfile([t.mHello, t.mFavs, ""].concat(favs.map((f) => "· " + favTitle(f) + (f.city ? " (" + f.city + ")" : "")))).concat(["", t.mClose]).join("\n")
    const logReq = (text: string, kind: string, d?: Design) => {
        if (D0) return
        const r: Req = { id: "r" + Date.now().toString(36), at: Date.now(), designId: d ? d.id : undefined, designName: d ? d.name : undefined, kind, text }
        const next = [r].concat(reqs).slice(0, 60)
        setReqs(next)
        writeLS(KEY.reqs, next)
        say(t.sent)
    }

    const startRename = (d: Design) => {
        setEditing(d.id)
        setNameDraft(d.name)
    }
    const commitRename = () => {
        const id = editing
        setEditing(null)
        const n = nameDraft.trim()
        if (!id || !n) return
        const cur = designs.find((d) => d.id === id)
        if (!cur || cur.name === n) return
        persist(designs.map((d) => (d.id === id ? { ...d, name: n.slice(0, 80) } : d)))
        say(t.renamed)
    }
    const renameKeys = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") commitRename()
        if (e.key === "Escape") setEditing(null)
    }
    const duplicate = (d: Design) => {
        const now = Date.now()
        const c = { ...d, id: "d" + now.toString(36), name: d.name + t.copy, createdAt: now, updatedAt: now }
        const i = designs.findIndex((x) => x.id === d.id)
        const next = designs.slice()
        next.splice(i < 0 ? 0 : i, 0, c)
        persist(next)
        if (!D0 && Array.isArray(d.versions)) {
            const m = { ...shots }
            d.versions.forEach((v: any) => {
                if (m[d.id + ":" + v.vid]) m[c.id + ":" + v.vid] = m[d.id + ":" + v.vid]
            })
            setShots(m)
            writeLS("mosa-shots", m)
        }
        say(t.duplicated)
    }
    const remove = (d: Design, after?: () => void) => {
        const before = designs
        persist(designs.filter((x) => x.id !== d.id))
        try {
            if (!D0 && window.localStorage.getItem(KEY.current) === d.id) removeLS(KEY.current)
        } catch (e) {}
        say(t.deleted, () => {
            persist(before)
            setToast(null)
        })
        if (after) after()
    }
    const removeFav = (f: Fav) => {
        const before = favs
        const next = favs.filter((x) => x.id !== f.id)
        setFavs(next)
        if (!D0) writeLS(KEY.favs, next)
        say(t.favRemoved, () => {
            setFavs(before)
            if (!D0) writeLS(KEY.favs, before)
            setToast(null)
        })
    }

    const saveProfile = (e: React.FormEvent) => {
        e.preventDefault()
        const p = { name: draft.name.slice(0, 80), phone: draft.phone.slice(0, 30), city: draft.city.slice(0, 60), slot: draft.slot }
        setProfile(p)
        if (!D0) writeLS(KEY.profile, p)
        setSavedOk(true)
    }
    const exportData = () => {
        try {
            const blob = new Blob([JSON.stringify({ app: "Mosa Cucina", exportedAt: new Date().toISOString(), designs, favourites: favs, visit, requests: reqs, profile }, null, 2)], { type: "application/json" })
            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = "mosa-mon-espace.json"
            document.body.appendChild(a)
            a.click()
            a.remove()
            window.setTimeout(() => URL.revokeObjectURL(url), 1000)
        } catch (e) {}
    }
    const wipeAll = () => {
        if (!wipeArm) {
            setWipeArm(true)
            return
        }
        setWipeArm(false)
        if (!D0) [KEY.designs, KEY.reqs, KEY.profile, KEY.current, KEY.favs, KEY.visit, "mosa-studio-v2", "mosa-studio-pro", "mosa-studio-pro-current", "mosa-shots"].forEach(removeLS)
        setShots({})
        setDesigns([])
        setReqs([])
        setFavs([])
        setVisit(EMPTY_VISIT)
        setProfile(EMPTY_PROFILE)
        setDraft(EMPTY_PROFILE)
        say(t.wiped)
    }

    // Visit form
    const today = isoDay(new Date())
    const startVisitEdit = () => {
        setVDraft({ ...visit, sentAt: 0 })
        setVEditing(true)
        setVTried(false)
    }
    const vDateErr = !vDraft.date || vDraft.date < today
    const vCityErr = !vDraft.city.trim()
    const submitVisit = (e: React.FormEvent) => {
        e.preventDefault()
        setVTried(true)
        if (vDateErr || vCityErr) return
        const d = designs.find((x) => x.id === vDraft.designId)
        const p = { ...profile, name: draft.name, phone: draft.phone, city: profile.city || vDraft.city }
        const lines = [t.mHello, t.mVisit, "", t.mVDate + dayLabel(vDraft.date) + ", " + t.vSlots[vDraft.slot].toLowerCase(), t.mCity + vDraft.city.trim()]
            .concat(vDraft.area.trim() ? [t.mVArea + vDraft.area.trim()] : [])
            .concat(d ? [t.mVDesign + d.name + " (" + dims(d) + ")"] : [])
            .concat(vDraft.notes.trim() ? [t.mVNotes + vDraft.notes.trim()] : [])
        const text = withProfile(lines, { ...p, city: "" }).join("\n")
        const v = { ...vDraft, city: vDraft.city.trim().slice(0, 60), area: vDraft.area.trim().slice(0, 80), notes: vDraft.notes.trim().slice(0, 600), sentAt: Date.now() }
        setVisit(v)
        setProfile(p)
        setVEditing(false)
        if (!D0) {
            writeLS(KEY.visit, v)
            writeLS(KEY.profile, p)
            try {
                window.open(waLink(text), "_blank", "noopener")
            } catch (er) {}
        }
        logReq(text, "visit", d)
    }
    const clearVisit = () => {
        setVisit(EMPTY_VISIT)
        if (!D0) removeLS(KEY.visit)
        setVEditing(true)
        setVDraft(EMPTY_VISIT)
        say(t.vCleared)
    }

    // Project progress
    const sentDesign = reqs.some((r) => !!r.designId || r.kind === "design")
    const stepState = (i: number): string => {
        if (i === 0) return designs.length ? "done" : "now"
        if (i === 1) return sentDesign ? "done" : designs.length ? "now" : "next"
        if (i === 2) return visit.sentAt ? "asked" : sentDesign ? "now" : "next"
        return "advisor"
    }
    const states = t.steps.map((_, i) => stepState(i))
    const cur = Math.max(0, states.findIndex((s) => s !== "done"))
    const stepLabel: Record<string, string> = { done: t.stDone, now: t.stNow, asked: t.stAsked, next: t.stNext, advisor: t.stAdvisor }

    const sorted = designs.slice().sort((a, b) => (sort === "price" ? (b.total || 0) - (a.total || 0) : sort === "name" ? a.name.localeCompare(b.name, t.locale) : (b.updatedAt || 0) - (a.updatedAt || 0)))
    const latest = designs.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0]
    const visitLine = visit.sentAt && visit.date ? t.visitAsked + dayLabel(visit.date) : t.visitNone

    const meterEl = () => (
        <div className="cs-meter">
            <span>{t.whereH}</span>
            <b>{t.stepOf(Math.min(cur + 1, 6), 6)}</b>
            <div className="cs-bars" aria-hidden="true">
                {states.map((s, i) => (
                    <i key={i} data-s={s === "done" ? "done" : i === cur ? "now" : "next"} />
                ))}
            </div>
            <span>{t.steps[Math.min(cur, 5)][0]}</span>
        </div>
    )
    const emptyDesigns = () => (
        <div className="cs-empty" data-rv>
            <div>
                <h2>{t.emptyT}</h2>
                <p>{t.emptyP}</p>
            </div>
            <a className="cs-b" href={studio()}>
                <Ico n="cube" />
                {t.emptyCta}
            </a>
        </div>
    )
    // Pictures and versions saved by the Studio (see mosaVersion / mosaShot in the Studio files).
    const versionsOf = (d: Design): any[] => (Array.isArray(d.versions) && d.versions.length ? d.versions : [{ vid: "", at: d.updatedAt, room: d.room, plan: d.plan, count: d.count, total: d.total, currency: d.currency, presetFr: d.presetFr, presetEn: d.presetEn }])
    const lastVid = (d: Design) => {
        const vs = versionsOf(d)
        return vs[vs.length - 1].vid || ""
    }
    const shotFor = (d: Design, vid?: string) => {
        const v = vid === undefined ? lastVid(d) : vid
        const x = v ? shots[d.id + ":" + v] : undefined
        return x && x.u ? x.u : ""
    }
    const pic = (d: Design, vid?: string, src?: any) => {
        const u = shotFor(d, vid)
        const base: Design = src ? ({ ...d, ...src } as Design) : d
        return (
            <>
                <Plan d={base} label={planLabel(base)} />
                {u ? <img className="cs-shot" src={u} alt={t.shotAlt(d.name)} loading="lazy" decoding="async" /> : null}
            </>
        )
    }
    const when = (ms: number) => (ms ? new Date(ms).toLocaleString(t.locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "")
    const vUrl = (d: Design, vid: string) => (vid && vid !== lastVid(d) ? studio(d.id) + "&v=" + encodeURIComponent(vid) : studio(d.id))
    const isPro = (d: Design) => !!(d.pro || (d.room && (d.room as any).pts))

    const designCard = (d: Design, i: number) => {
        const nv = versionsOf(d).length
        return (
            <article className="cs-dcard" key={d.id} data-rv data-shot={shotFor(d) ? "true" : "false"} style={{ ["--i" as any]: Math.min(i, 6) }}>
                <a className="cs-dcard-l" href={href("design", d.id)} aria-label={t.details + " : " + d.name}>
                    <div className="cs-pw" style={{ viewTransitionName: vtName("cs-plan-", d.id) } as any}>
                        {pic(d)}
                        <span className="cs-tags">
                            {nv > 1 ? <span>{t.nVersions(nv)}</span> : null}
                            {isPro(d) ? <span>{t.proTag}</span> : null}
                        </span>
                    </div>
                </a>
                <div className="cs-dcard-b">
                    {editing === d.id ? <input className="cs-in" aria-label={t.nameLabel} value={nameDraft} autoFocus maxLength={80} onChange={(e) => setNameDraft(e.target.value)} onBlur={commitRename} onKeyDown={renameKeys} /> : <h3>{d.name}</h3>}
                    <p className="cs-meta">
                        {dims(d)} · {countLabel(d.count)}
                    </p>
                    <p className="cs-meta">{t.updated + date(d.updatedAt)}</p>
                    <p className="cs-price">{money(d.total, d.currency)}</p>
                </div>
                <div className="cs-dcard-f">
                    <a className="cs-b is-sm" href={studio(d.id)}>
                        <Ico n="cube" s={16} />
                        {t.open3d}
                    </a>
                    <button type="button" className="cs-ib" aria-label={t.rename} title={t.rename} onClick={() => startRename(d)}>
                        <Ico n="edit" />
                    </button>
                    <button type="button" className="cs-ib" aria-label={t.duplicate} title={t.duplicate} onClick={() => duplicate(d)}>
                        <Ico n="copy" />
                    </button>
                    <button type="button" className="cs-ib is-del" aria-label={t.del} title={t.del} onClick={() => remove(d)}>
                        <Ico n="trash" />
                    </button>
                </div>
            </article>
        )
    }

    const featEl = (d: Design) => {
        const vs = versionsOf(d)
        return (
            <section className="cs-feat" data-rv aria-labelledby="cs-feat-h">
                <a className="cs-pw" href={href("design", d.id)} aria-label={t.details + " : " + d.name} style={{ viewTransitionName: vtName("cs-plan-", d.id) } as any}>
                    {pic(d)}
                </a>
                <div className="cs-feat-m">
                    <h2 id="cs-feat-h">{d.name}</h2>
                    <p className="cs-meta">{t.updated + date(d.updatedAt) + " · " + t.nVersions(vs.length)}</p>
                    <dl className="cs-feat-f">
                        <div>
                            <dt>{t.dims}</dt>
                            <dd>{dims(d)}</dd>
                        </div>
                        <div>
                            <dt>{t.count}</dt>
                            <dd>{d.count}</dd>
                        </div>
                        <div>
                            <dt>{t.bTotal}</dt>
                            <dd>{money(d.total, d.currency)}</dd>
                        </div>
                    </dl>
                    {vs.length > 1 ? (
                        <ol className="cs-vstrip" aria-label={t.histH}>
                            {vs.slice(-5).map((v, k) => {
                                const n = vs.length - Math.min(5, vs.length) + k + 1
                                return (
                                    <li key={v.vid || "cur"}>
                                        <a href={href("design", d.id) + "#historique"} aria-label={t.vLabel(n) + ", " + when(v.at)} title={t.vLabel(n) + " · " + when(v.at)} data-on={k === Math.min(5, vs.length) - 1 ? "true" : "false"}>
                                            <div className="cs-pw">{pic(d, v.vid, v)}</div>
                                        </a>
                                    </li>
                                )
                            })}
                        </ol>
                    ) : null}
                    <div className="cs-feat-a">
                        <a className="cs-b" href={studio(d.id)}>
                            <Ico n="cube" />
                            {t.open3d}
                        </a>
                        <a className="cs-b is-q" href={href("design", d.id) + "#historique"}>
                            {t.history}
                        </a>
                    </div>
                </div>
            </section>
        )
    }

    const pieceCount = (v: any) => {
        const m: Record<string, number> = {}
        ;(v.plan || []).forEach((p: any) => {
            const n = lang === "fr" ? p.n : p.ne
            if (n && p.k !== "ceil") m[n] = (m[n] || 0) + 1
        })
        return m
    }
    const pickV = (vid: string, def: string[]) =>
        setCmp((p) => {
            const cur = p.length ? p : def
            if (cur.indexOf(vid) >= 0) return cur.length > 1 ? cur.filter((x) => x !== vid) : cur
            return cur.concat([vid]).slice(-2)
        })

    const cmpEl = (d: Design, a: any, b: any, na: number, nb: number) => {
        const A = pieceCount(a)
        const B = pieceCount(b)
        const added: [string, number][] = []
        const gone: [string, number][] = []
        Object.keys(B).forEach((n) => {
            const k = B[n] - (A[n] || 0)
            if (k > 0) added.push([n, k])
        })
        Object.keys(A).forEach((n) => {
            const k = A[n] - (B[n] || 0)
            if (k > 0) gone.push([n, k])
        })
        const cur = b.currency || d.currency
        const dt = (b.total || 0) - (a.total || 0)
        const fa = presetName({ ...d, ...a } as Design)
        const fb = presetName({ ...d, ...b } as Design)
        return (
            <div className="cs-cmp" aria-live="polite">
                <figure>
                    <div className="cs-pw">{pic(d, a.vid, a)}</div>
                    <figcaption>
                        <b>{t.before}</b> {t.vLabel(na) + " · " + when(a.at)}
                    </figcaption>
                </figure>
                <figure>
                    <div className="cs-pw">{pic(d, b.vid, b)}</div>
                    <figcaption>
                        <b>{t.after}</b> {t.vLabel(nb) + " · " + when(b.at)}
                    </figcaption>
                </figure>
                <div className="cs-panel cs-diff">
                    <h3>{t.changed}</h3>
                    <dl className="cs-dl">
                        <dt>{t.count}</dt>
                        <dd>{(a.count || 0) + " → " + (b.count || 0)}</dd>
                        <dt>{t.bTotal}</dt>
                        <dd>{dt === 0 ? "=" : (dt > 0 ? "+" : "−") + money(Math.abs(dt), cur)}</dd>
                        {fa !== fb ? <dt>{t.finish}</dt> : null}
                        {fa !== fb ? <dd>{(fa || "—") + " → " + (fb || "—")}</dd> : null}
                    </dl>
                    {added.length ? (
                        <div className="cs-dlist">
                            <span>{t.added}</span>
                            <ul>
                                {added.map(([n, k]) => (
                                    <li key={n} data-k="add">{n + (k > 1 ? " × " + k : "")}</li>
                                ))}
                            </ul>
                        </div>
                    ) : null}
                    {gone.length ? (
                        <div className="cs-dlist">
                            <span>{t.removedL}</span>
                            <ul>
                                {gone.map(([n, k]) => (
                                    <li key={n} data-k="del">{n + (k > 1 ? " × " + k : "")}</li>
                                ))}
                            </ul>
                        </div>
                    ) : null}
                    {!added.length && !gone.length ? <p className="cs-note">{t.samePieces}</p> : null}
                </div>
            </div>
        )
    }

    const historyEl = (d: Design) => {
        const vs = versionsOf(d)
        const def = vs.length > 1 ? [vs[vs.length - 2].vid, vs[vs.length - 1].vid] : [vs[0].vid]
        const sel = (cmp.length ? cmp : def).filter((v) => vs.some((x) => x.vid === v))
        const pair = vs.filter((x) => sel.indexOf(x.vid) >= 0)
        const num = (v: any) => vs.indexOf(v) + 1
        return (
            <section className="cs-sec cs-hist" id="historique" aria-labelledby="cs-hist-h" data-rv>
                <div className="cs-hist-h">
                    <h2 id="cs-hist-h">{t.histH}</h2>
                    <p>{vs.length > 1 ? t.histLead : t.oneVersion}</p>
                </div>
                {vs.length > 1 && pair.length === 2 ? cmpEl(d, pair[0], pair[1], num(pair[0]), num(pair[1])) : null}
                {vs.length > 1 && pair.length < 2 ? <p className="cs-hint">{t.cmpHint}</p> : null}
                <ol
                    className="cs-vrow"
                    ref={(el) => {
                        if (el && !el.dataset.s) {
                            el.scrollLeft = el.scrollWidth
                            el.dataset.s = "1"
                        }
                    }}
                >
                    {vs.map((v, k) => {
                        const on = vs.length > 1 && sel.indexOf(v.vid) >= 0
                        const last = k === vs.length - 1
                        const tag = on && pair.length === 2 ? (v === pair[0] ? t.before : t.after) : ""
                        return (
                            <li key={v.vid || "cur"} className="cs-vc" data-on={on ? "true" : "false"}>
                                {vs.length > 1 ? (
                                    <button type="button" className="cs-vc-pick" aria-pressed={on} aria-label={t.cmpPick(k + 1)} onClick={() => pickV(v.vid, def)}>
                                        <div className="cs-pw">{pic(d, v.vid, v)}</div>
                                        {tag ? <span className="cs-vc-tag">{tag}</span> : null}
                                    </button>
                                ) : (
                                    <div className="cs-pw">{pic(d, v.vid, v)}</div>
                                )}
                                <div className="cs-vc-b">
                                    <b>
                                        {t.vLabel(k + 1)}
                                        {last ? <span className="cs-vc-cur">{t.vCurrent}</span> : null}
                                    </b>
                                    <small>{when(v.at)}</small>
                                    <small>{countLabel(v.count || 0) + " · " + money(v.total, v.currency || d.currency)}</small>
                                    <a className="cs-u" href={vUrl(d, v.vid)}>
                                        {last ? t.open3d : t.vOpen}
                                        <Ico n="arrow" s={14} />
                                    </a>
                                </div>
                            </li>
                        )
                    })}
                </ol>
            </section>
        )
    }

    // ---------------------------------------------------------------- views
    let title: React.ReactNode = null
    let lead = ""
    let acts: React.ReactNode = null
    let aside: React.ReactNode = null
    let back: React.ReactNode = null
    let body: React.ReactNode = null

    if (view === "overview") {
        const first = profile.name.trim().split(" ")[0]
        title = first ? t.helloName + first + "." : t.hello
        lead = t.ovLead
        acts = (
            <>
                <a className="cs-b is-light" href={studio()}>
                    <Ico n="plus" />
                    {t.newDesign}
                </a>
                <a className="cs-b is-ghost" href={href("visit")}>
                    <Ico n="home" />
                    {t.askVisit}
                </a>
            </>
        )
        aside = latest ? (
            <div className="cs-aside" data-rv style={{ ["--i" as any]: 2 }}>
                <a className="cs-pw" href={href("design", latest.id)} aria-label={t.details + " : " + latest.name} style={{ viewTransitionName: vtName("cs-plan-", latest.id) } as any}>
                    {pic(latest)}
                </a>
                <div className="cs-aside-m">
                    <span>{t.latest}</span>
                    <a href={href("design", latest.id)}>{latest.name + " · " + money(latest.total, latest.currency)}</a>
                </div>
            </div>
        ) : ready ? (
            <div data-rv style={{ ["--i" as any]: 2 }}>
                {meterEl()}
            </div>
        ) : null
        const cards: [View, string, string][] = [
            ["designs", t.cards.designs, t.nDesigns(designs.length)],
            ["favorites", t.cards.favorites, t.nFavs(favs.length)],
            ["visit", t.cards.visit, visitLine],
            ["project", t.cards.project, t.stepOf(Math.min(cur + 1, 6), 6) + " · " + t.steps[Math.min(cur, 5)][0]],
        ]
        body = (
            <>
                <section className="cs-sec">
                    <div className="cs-cards">
                        {cards.map(([v, h, p], i) => (
                            <a key={v} className="cs-card" href={href(v)} data-rv style={{ ["--i" as any]: i }}>
                                <div>
                                    <h3>{h}</h3>
                                    <p>{p}</p>
                                </div>
                                <Ico n="arrow" s={22} />
                            </a>
                        ))}
                    </div>
                </section>
                <section className="cs-sec" data-rv style={{ ["--i" as any]: 4 }}>
                    <div className="cs-sec-h">
                        <h2>{t.whereH}</h2>
                        <a className="cs-u" href={href("project")}>
                            {t.cards.project}
                            <Ico n="arrow" s={16} />
                        </a>
                    </div>
                    {Timeline(3)}
                </section>
            </>
        )
    } else if (view === "designs") {
        title = t.nav.designs === "Esquisses" ? "Mes esquisses" : "My sketches"
        lead = t.designsLead
        acts = (
            <a className="cs-b is-light" href={studio()}>
                <Ico n="plus" />
                {t.newDesign}
            </a>
        )
        aside = ready ? (
            <div data-rv style={{ ["--i" as any]: 2 }}>
                {meterEl()}
            </div>
        ) : null
        body =
            ready && !designs.length ? (
                emptyDesigns()
            ) : (
                <>
                    {latest ? featEl(latest) : null}
                    <section className="cs-sec" aria-labelledby="cs-all-h">
                        <div className="cs-tools" data-rv>
                            <h2 id="cs-all-h" className="cs-tools-h">
                                {t.allH}
                                <span className="cs-n">{designs.length}</span>
                            </h2>
                            <div className="cs-tools-r">
                                <label>
                                    {t.sort}
                                    <select className="cs-sel" value={sort} onChange={(e) => setSort(e.target.value)}>
                                        {Object.keys(t.sorts).map((k) => (
                                            <option key={k} value={k}>
                                                {t.sorts[k]}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>
                        </div>
                        <div className="cs-grid">{sorted.map((d, i) => designCard(d, i))}</div>
                    </section>
                </>
            )
    } else if (view === "design") {
        const d = designs.find((x) => x.id === detailId)
        back = (
            <a className="cs-back" href={href("designs")}>
                <Ico n="back" s={16} />
                {t.allDesigns}
            </a>
        )
        if (!d) {
            title = ready ? t.nfT : ""
            lead = ready ? t.nfP : ""
            acts = ready ? (
                <a className="cs-b is-light" href={href("designs")}>
                    {t.allDesigns}
                </a>
            ) : null
        } else {
            title = editing === d.id ? <input className="cs-in" style={{ height: 72, fontSize: 40, maxWidth: 680 }} aria-label={t.nameLabel} value={nameDraft} autoFocus maxLength={80} onChange={(e) => setNameDraft(e.target.value)} onBlur={commitRename} onKeyDown={renameKeys} /> : d.name
            lead = t.created + date(d.createdAt) + " · " + t.updated.toLowerCase() + date(d.updatedAt)
            acts = (
                <>
                    <a className="cs-b is-light" href={studio(d.id)}>
                        <Ico n="cube" />
                        {t.open3d}
                    </a>
                    <a className="cs-b is-wa" href={waLink(designMessage(d))} target="_blank" rel="noopener noreferrer" onClick={() => logReq(designMessage(d), "design", d)}>
                        <Ico n="send" />
                        {t.send}
                    </a>
                </>
            )
            const groups: { n: string; c: number }[] = []
            ;(d.plan || []).forEach((p) => {
                const n = lang === "fr" ? p.n : p.ne
                if (!n) return
                const g = groups.find((x) => x.n === n)
                if (g) g.c++
                else groups.push({ n, c: 1 })
            })
            const kinds = Array.from(new Set((d.plan || []).map((p) => p.k))).filter((k) => ["base", "tall", "wall", "free"].indexOf(k) >= 0)
            const kindColor: Record<string, string> = { base: "#8FA0FF", tall: "#2E3BFF", wall: "rgba(143,160,255,.35)", free: "#A2A3B0" }
            body = (
                <div className="cs-detail">
                    <div data-rv>
                        <div className="cs-pw" style={{ viewTransitionName: vtName("cs-plan-", d.id) } as any}>
                            {pic(d)}
                        </div>
                        {kinds.length > 0 && (
                            <div className="cs-legend">
                                {kinds.map((k) => (
                                    <span key={k}>
                                        <i style={{ background: kindColor[k] }} />
                                        {t.kinds[k]}
                                    </span>
                                ))}
                            </div>
                        )}
                        {groups.length > 0 && (
                            <section className="cs-sec" style={{ marginTop: 48 }}>
                                <h2 style={{ fontSize: 24, marginBottom: 16 }}>{t.listH}</h2>
                                <ul className="cs-list">
                                    {groups.map((g) => (
                                        <li key={g.n}>
                                            {g.n}
                                            <span>{"× " + g.c}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </div>
                    <div data-rv style={{ ["--i" as any]: 2 }}>
                        <div className="cs-panel">
                            <h2>{t.room}</h2>
                            <dl className="cs-dl">
                                <dt>{t.shape}</dt>
                                <dd>{t.shapes[d.room && d.room.shape === "L" ? "L" : "rect"]}</dd>
                                <dt>{t.dims}</dt>
                                <dd>{dims(d)}</dd>
                                {d.room && d.room.H ? <dt>{t.height}</dt> : null}
                                {d.room && d.room.H ? <dd>{metres(d.room.H) + " m"}</dd> : null}
                                {presetName(d) ? <dt>{t.finish}</dt> : null}
                                {presetName(d) ? <dd>{presetName(d)}</dd> : null}
                                <dt>{t.count}</dt>
                                <dd>{d.count}</dd>
                            </dl>
                        </div>
                        <div className="cs-panel">
                            <h2>{t.budgetH}</h2>
                            <dl className="cs-dl">
                                {d.sub != null ? <dt>{t.bSub}</dt> : null}
                                {d.sub != null ? <dd>{money(d.sub, d.currency)}</dd> : null}
                                {d.install != null ? <dt>{t.bInstall}</dt> : null}
                                {d.install != null ? <dd>{money(d.install, d.currency)}</dd> : null}
                                {d.tax != null ? <dt>{t.bTax}</dt> : null}
                                {d.tax != null ? <dd>{money(d.tax, d.currency)}</dd> : null}
                            </dl>
                            <div className="cs-total">
                                <span>{t.bTotal}</span>
                                <b>{money(d.total, d.currency)}</b>
                            </div>
                            <p className="cs-note">{t.budgetNote}</p>
                        </div>
                        <a className="cs-u" style={{ marginTop: 18 }} href={href("visit", d.id)}>
                            {t.visitWith}
                            <Ico n="arrow" s={16} />
                        </a>
                        <div className="cs-actions">
                            <button type="button" className="cs-b is-q is-sm" onClick={() => startRename(d)}>
                                <Ico n="edit" s={16} />
                                {t.rename}
                            </button>
                            <button type="button" className="cs-b is-q is-sm" onClick={() => duplicate(d)}>
                                <Ico n="copy" s={16} />
                                {t.duplicate}
                            </button>
                            <button type="button" className="cs-b is-q is-sm" onClick={() => remove(d, () => { if (!D0) window.setTimeout(() => { window.location.href = href("designs") }, 6200) })}>
                                <Ico n="trash" s={16} />
                                {t.del}
                            </button>
                        </div>
                    </div>
                </div>
            )
            body = (
                <>
                    {body}
                    {historyEl(d)}
                </>
            )
        }
    } else if (view === "favorites") {
        title = t.favH
        lead = t.favLead
        acts = favs.length ? (
            <>
                <a className="cs-b is-wa" href={waLink(favMessage())} target="_blank" rel="noopener noreferrer" onClick={() => logReq(favMessage(), "favs")}>
                    <Ico n="send" />
                    {t.favSend}
                </a>
                <a className="cs-b is-ghost" href={realisationsUrl}>
                    {t.favBrowse}
                </a>
            </>
        ) : null
        body =
            ready && !favs.length ? (
                <div className="cs-empty" data-rv>
                    <div>
                        <h2>{t.favEmptyT}</h2>
                        <p>{t.favEmptyP}</p>
                    </div>
                    <a className="cs-b" href={realisationsUrl}>
                        {t.favBrowse}
                        <Ico n="arrow" />
                    </a>
                </div>
            ) : (
                <div className="cs-favs">
                    {favs.map((f, i) => (
                        <article className="cs-fav" key={f.id} data-rv style={{ ["--i" as any]: Math.min(i, 6) }}>
                            <div className="cs-fav-img">
                                <img src={f.img} alt={favTitle(f)} loading="lazy" decoding="async" />
                                <button type="button" className="cs-fav-x" aria-label={t.favRemove + " : " + favTitle(f)} title={t.favRemove} onClick={() => removeFav(f)}>
                                    <Ico n="heart" s={20} />
                                </button>
                            </div>
                            <div>
                                <h3>{favTitle(f)}</h3>
                                <p>{[f.cat ? t.cats[f.cat] || f.cat : "", f.city, f.year].filter(Boolean).join(" · ")}</p>
                            </div>
                        </article>
                    ))}
                </div>
            )
    } else if (view === "visit") {
        title = t.visitH
        lead = t.visitLead
        const showForm = !visit.sentAt || vEditing
        const v = showForm && !vEditing && !vDraft.city && profile.city ? { ...vDraft, city: profile.city } : vDraft
        body = (
            <div className="cs-two">
                <div data-rv>
                    {!showForm ? (
                        <div className="cs-done">
                            <Ico n="check" />
                            <div>
                                <h2>{t.vDoneT}</h2>
                                <p>{t.vDoneP(dayLabel(visit.date), t.vSlots[visit.slot] || "")}</p>
                                <div className="cs-actions">
                                    <button type="button" className="cs-b is-sm" onClick={startVisitEdit}>
                                        <Ico n="edit" s={16} />
                                        {t.vEdit}
                                    </button>
                                    <button type="button" className="cs-b is-q is-sm" onClick={clearVisit}>
                                        {t.vClear}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <form className="cs-form" onSubmit={submitVisit} noValidate>
                            <label className="cs-f">
                                <span>{t.vDate}</span>
                                <input type="date" min={today} value={v.date} aria-invalid={vTried && vDateErr ? "true" : "false"} onChange={(e) => setVDraft({ ...v, date: e.target.value })} />
                                {vTried && vDateErr ? <small className="is-err">{t.vErrDate}</small> : null}
                            </label>
                            <fieldset className="cs-f">
                                <legend>{t.vSlot}</legend>
                                <div className="cs-chips" style={{ marginTop: 8 }}>
                                    {t.vSlots.map((s, i) => (
                                        <button key={i} type="button" aria-pressed={v.slot === i} onClick={() => setVDraft({ ...v, slot: i })}>
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>
                            <label className="cs-f">
                                <span>{t.vCity}</span>
                                <input value={v.city} autoComplete="address-level2" maxLength={60} aria-invalid={vTried && vCityErr ? "true" : "false"} onChange={(e) => setVDraft({ ...v, city: e.target.value })} />
                                {vTried && vCityErr ? <small className="is-err">{t.vErrCity}</small> : null}
                            </label>
                            <label className="cs-f">
                                <span>{t.vArea}</span>
                                <input value={v.area} maxLength={80} onChange={(e) => setVDraft({ ...v, area: e.target.value })} />
                            </label>
                            <label className="cs-f">
                                <span>{t.vName}</span>
                                <input value={draft.name} autoComplete="name" maxLength={80} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                            </label>
                            <label className="cs-f">
                                <span>{t.vPhone}</span>
                                <input value={draft.phone} type="tel" inputMode="tel" autoComplete="tel" maxLength={30} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
                            </label>
                            <label className="cs-f is-wide">
                                <span>{t.vDesign}</span>
                                <select value={v.designId} onChange={(e) => setVDraft({ ...v, designId: e.target.value })}>
                                    <option value="">{t.vNone}</option>
                                    {designs.map((d) => (
                                        <option key={d.id} value={d.id}>
                                            {d.name + " · " + dims(d)}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label className="cs-f is-wide">
                                <span>{t.vNotes}</span>
                                <textarea value={v.notes} maxLength={600} placeholder={t.vNotesHint} onChange={(e) => setVDraft({ ...v, notes: e.target.value })} />
                            </label>
                            <div className="cs-form-a">
                                <button type="submit" className="cs-b is-wa">
                                    <Ico n="send" />
                                    {vEditing ? t.vUpdate : t.vSubmit}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
                <div data-rv style={{ ["--i" as any]: 2 }}>
                    <h2 style={{ fontSize: 24, letterSpacing: "-.03em", marginBottom: 16 }}>{t.vHowH}</h2>
                    <ol className="cs-how">
                        {t.vHow.map((s, i) => (
                            <li key={i}>
                                <i>{"0" + (i + 1)}</i>
                                <div>
                                    <h3>{s[0]}</h3>
                                    <p>{s[1]}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        )
    } else if (view === "project") {
        title = t.projH
        lead = t.projLead
        aside = (
            <div data-rv style={{ ["--i" as any]: 2 }}>
                {meterEl()}
            </div>
        )
        body = Timeline(6)
    } else if (view === "requests") {
        title = t.reqH
        lead = t.reqLead
        acts = (
            <a className="cs-b is-wa" href={waLink(generalMessage())} target="_blank" rel="noopener noreferrer" onClick={() => logReq(generalMessage(), "general")}>
                <Ico n="send" />
                {t.writeUs}
            </a>
        )
        body =
            ready && !reqs.length ? (
                <div className="cs-empty" data-rv>
                    <div>
                        <h2>{t.reqEmptyT}</h2>
                        <p>{t.reqEmptyP}</p>
                    </div>
                    <a className="cs-b" href={href("designs")}>
                        {t.cards.designs}
                        <Ico n="arrow" />
                    </a>
                </div>
            ) : (
                <ul className="cs-reqs">
                    {reqs.map((r, i) => {
                        const d = r.designId ? designs.find((x) => x.id === r.designId) : undefined
                        const head = r.kind === "visit" ? t.visitReq : r.kind === "favs" ? t.favReq : d ? null : r.designName ? t.about + r.designName : t.general
                        return (
                            <li className="cs-req" key={r.id} data-rv style={{ ["--i" as any]: Math.min(i, 6) }}>
                                <time dateTime={new Date(r.at).toISOString()}>{date(r.at)}</time>
                                <div>
                                    <h3>{head ? head : d ? <a href={href("design", d.id)}>{t.about + d.name}</a> : null}</h3>
                                    <p>{r.text}</p>
                                </div>
                                <a className="cs-b is-q is-sm" href={waLink(r.text)} target="_blank" rel="noopener noreferrer">
                                    {t.again}
                                </a>
                            </li>
                        )
                    })}
                </ul>
            )
    } else if (view === "profile") {
        title = t.profH
        lead = t.profLead
        body = (
            <>
                <form className="cs-form" style={{ maxWidth: 760 }} onSubmit={saveProfile} data-rv>
                    <label className="cs-f">
                        <span>{t.fName}</span>
                        <input value={draft.name} autoComplete="name" maxLength={80} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                    </label>
                    <label className="cs-f">
                        <span>{t.fPhone}</span>
                        <input value={draft.phone} type="tel" inputMode="tel" autoComplete="tel" maxLength={30} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
                    </label>
                    <label className="cs-f">
                        <span>{t.fCity}</span>
                        <input value={draft.city} autoComplete="address-level2" maxLength={60} onChange={(e) => setDraft({ ...draft, city: e.target.value })} />
                    </label>
                    <label className="cs-f">
                        <span>{t.fSlot}</span>
                        <select value={draft.slot} onChange={(e) => setDraft({ ...draft, slot: Number(e.target.value) })}>
                            {t.slots.map((s, i) => (
                                <option key={i} value={i}>
                                    {s}
                                </option>
                            ))}
                        </select>
                    </label>
                    <div className="cs-form-a">
                        <button type="submit" className="cs-b">
                            {t.save}
                        </button>
                        <span className="cs-ok" role="status" data-on={savedOk ? "true" : "false"}>
                            {savedOk ? t.saved : ""}
                        </span>
                    </div>
                </form>
                <section className="cs-data" data-rv style={{ ["--i" as any]: 2 }}>
                    <h2>{t.dataH}</h2>
                    <p>{t.dataP}</p>
                    <div className="cs-actions">
                        <button type="button" className="cs-b is-q" onClick={exportData}>
                            <Ico n="down" />
                            {t.exportB}
                        </button>
                        <button type="button" className={"cs-b " + (wipeArm ? "is-warn" : "is-q")} onClick={wipeAll}>
                            <Ico n="trash" />
                            {wipeArm ? t.wipeSure : t.wipe}
                        </button>
                    </div>
                </section>
            </>
        )
    } else {
        title = t.helpH
        lead = t.helpLead
        body = (
            <>
                <ul className="cs-faq" data-rv>
                    {t.faq.map((q, i) => (
                        <li key={i}>
                            <button type="button" className="cs-q" aria-expanded={faqOpen === i} aria-controls={"cs-a" + i} onClick={() => setFaqOpen(faqOpen === i ? -1 : i)}>
                                {q[0]}
                                <i aria-hidden="true" />
                            </button>
                            <div className="cs-a" id={"cs-a" + i} data-open={faqOpen === i ? "true" : "false"}>
                                <div>
                                    <p>{q[1]}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="cs-more" data-rv style={{ ["--i" as any]: 2 }}>
                    <div>
                        <h2>{t.helpMore}</h2>
                        <p>{t.helpMoreP}</p>
                    </div>
                    <a className="cs-b is-wa" href={waLink(generalMessage())} target="_blank" rel="noopener noreferrer" onClick={() => logReq(generalMessage(), "general")}>
                        <Ico n="send" />
                        {t.writeUs}
                    </a>
                </div>
            </>
        )
    }

    function Timeline(max: number) {
        const list = t.steps.slice(0, max)
        return (
            <ol className="cs-tl">
                {list.map((s, i) => {
                    const st = states[i]
                    const link = i === 0 ? studio() : i === 1 ? href(designs.length ? "designs" : "overview") : i === 2 ? href("visit") : ""
                    return (
                        <li key={i} className="cs-st" data-s={st} data-rv style={{ ["--i" as any]: i }}>
                            <span className="cs-dot">{st === "done" ? <Ico n="check" s={18} /> : "0" + (i + 1)}</span>
                            <div>
                                <h3>{s[0]}</h3>
                                <p>{s[1]}</p>
                                {s[2] && st !== "done" && st !== "asked" ? (
                                    <a className="cs-u" href={link}>
                                        {s[2]}
                                        <Ico n="arrow" s={16} />
                                    </a>
                                ) : null}
                            </div>
                            <span className="cs-chip">{stepLabel[st]}</span>
                        </li>
                    )
                })}
            </ol>
        )
    }

    const tabs: { v: View; n: number | null }[] = [
        { v: "overview", n: null },
        { v: "designs", n: designs.length },
        { v: "favorites", n: favs.length },
        { v: "visit", n: null },
        { v: "project", n: null },
        { v: "requests", n: reqs.length },
        { v: "profile", n: null },
        { v: "help", n: null },
    ]
    const active = view === "design" ? "designs" : view

    return (
        <section className="cs" data-motion={motion} data-view={view} style={style} aria-label={t.space}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <header className="cs-band">
                <div className="cs-wrap">
                    <div className="cs-bar">
                        <nav className="cs-tabs" ref={tabsRef as any} aria-label={t.space}>
                            {tabs.map((it) => (
                                <a key={it.v} href={href(it.v)} aria-current={active === it.v ? "page" : undefined}>
                                    {t.nav[it.v]}
                                    {it.n ? <b>{it.n}</b> : null}
                                    {active === it.v ? <span className="cs-ind" aria-hidden="true" /> : null}
                                </a>
                            ))}
                        </nav>
                        <div className="cs-bar-r">
                            <small>{t.device}</small>
                        </div>
                    </div>
                    <div className={"cs-hero" + (aside ? "" : " is-solo")}>
                        <div>
                            {back}
                            {title ? <h1 className="cs-h1">{typeof title === "string" ? <span className="cs-line"><span>{title}</span></span> : title}</h1> : null}
                            {lead ? (
                                <p className="cs-lead" data-rv style={{ ["--i" as any]: 1 }}>
                                    {lead}
                                </p>
                            ) : null}
                            {acts ? (
                                <div className="cs-acts" data-rv style={{ ["--i" as any]: 2 }}>
                                    {acts}
                                </div>
                            ) : null}
                        </div>
                        {aside}
                    </div>
                </div>
            </header>
            <div className="cs-body">
                <div className="cs-wrap">{body}</div>
            </div>
            {toast && (
                <div className={"cs-toast" + (toast.undo ? "" : " is-plain")} key={toast.k} role="status">
                    <span>{toast.msg}</span>
                    {toast.undo && (
                        <button type="button" onClick={toast.undo}>
                            {t.undo}
                        </button>
                    )}
                </div>
            )}
        </section>
    )
}

addPropertyControls(MosaClientSpace, {
    view: {
        type: ControlType.Enum,
        title: "Vue",
        options: ["overview", "designs", "design", "favorites", "visit", "project", "requests", "profile", "help"],
        optionTitles: ["Aperçu", "Mes esquisses", "Détail esquisse", "Favoris", "Visite à domicile", "Suivi du projet", "Mes demandes", "Profil", "Aide"],
        defaultValue: "overview",
    },
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
    whatsappUrl: { type: ControlType.String, title: "WhatsApp", defaultValue: "https://wa.me/212662585897" },
    studioUrl: { type: ControlType.String, title: "Studio 3D", defaultValue: ROUTES.studio },
    studioProUrl: { type: ControlType.String, title: "Studio 3D pro", defaultValue: ROUTES.studio },
    realisationsUrl: { type: ControlType.String, title: "Réalisations", defaultValue: ROUTES.realisations },
    basePath: { type: ControlType.String, title: "Chemin espace", defaultValue: ROUTES.space },
    sample: { type: ControlType.Boolean, title: "Exemples", defaultValue: false },
})
