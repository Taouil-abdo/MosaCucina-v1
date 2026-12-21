import * as React from "react"
import { ROUTES } from "@/lib/routes"
import { setSiteLang, useSiteLang } from "@/lib/lang"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

type Lang = "fr" | "en"
type Kind = "base" | "tall" | "wall" | "free" | "deco" | "ceil"
type Cat = "store" | "cook" | "sink" | "cold" | "island" | "deco" | "struct" | "finish"
type Step = "inspi" | "room" | "fit" | "sum" | "contact"
type View = "persp" | "top" | "eye"
type WallId = "back" | "left" | "right"
interface Item { uid: string; t: string; w: number; h: number; d: number; x: number; z: number; rot: number; y: number; open?: boolean; front?: string; lock?: boolean }
interface Opening { id: string; kind: "window" | "door" | "french"; edge: number; pos: number; w: number; y0?: number; h?: number }
interface Obstacle { id: string; kind: "pillar" | "boxing" | "radiator"; x: number; z: number; w: number; d: number; h: number; y: number; rot: number }
interface Room { W: number; D: number; H: number; shape: "rect" | "L" | "poly"; cut: "fl" | "fr" | "bl" | "br"; cutW: number; cutD: number; openings: Opening[]; pts?: Pt[]; obstacles?: Obstacle[] }
interface Finish { front: string; top: string; handle: string; floor: string; wall: string; splash: string }
interface TypeDef { cat: Cat; kind: Kind; widths: number[]; wMin: number; wMax: number; h: number; d: number; f: string; icon: string; fr: string; en: string; y?: number; heights?: number[]; depths?: number[]; counter?: boolean; sub?: string }

const T = (cat: Cat, kind: Kind, f: string, icon: string, fr: string, en: string, widths: number[], h: number, d: number, extra?: Partial<TypeDef>): TypeDef => ({ cat, kind, f, icon, fr, en, widths, wMin: Math.min.apply(null, widths), wMax: Math.max.apply(null, widths), h, d, ...(extra || {}) })

// ---------------------------------------------------------------- catalogue
const TYPES: Record<string, TypeDef> = {
    bdoor: T("store", "base", "doors", "bdoor", "Meuble bas à portes", "Base unit with doors", [30, 40, 45, 50, 60, 80, 90, 100], 90, 60, { wMin: 20, wMax: 120 }),
    bdd: T("store", "base", "doorDrawer", "bdd", "Tiroir et portes", "Drawer and doors", [40, 45, 60, 80, 90], 90, 60),
    bdrw: T("store", "base", "drawers", "bdrw", "Trois tiroirs", "Three drawers", [30, 40, 45, 60, 80, 90, 120], 90, 60),
    bpan: T("store", "base", "pan", "bpan", "Casserolier deux grands tiroirs", "Two deep pan drawers", [60, 80, 90, 120], 90, 60),
    bopen: T("store", "base", "open", "bopen", "Étagère ouverte", "Open shelf unit", [15, 20, 30, 45], 90, 60, { wMin: 15, wMax: 60 }),
    bcorner: T("store", "base", "doors", "corner", "Meuble d’angle", "Corner unit", [90, 100, 110], 90, 60),
    tdoor: T("store", "tall", "tallDoors", "tall", "Colonne à portes", "Tall unit with doors", [40, 45, 50, 60], 216, 60, { heights: [200, 216, 236] }),
    tpantry: T("store", "tall", "pantry", "pantry", "Garde-manger à tiroirs intérieurs", "Pantry with inner drawers", [30, 45, 60], 216, 60, { heights: [200, 216, 236] }),
    tbroom: T("store", "tall", "single", "tall", "Colonne balais", "Broom cupboard", [30, 40, 45], 216, 60, { heights: [200, 216, 236] }),
    tglass: T("store", "tall", "tallGlass", "glass", "Colonne vitrine", "Glass display tall unit", [40, 45, 60], 216, 45, { heights: [200, 216, 236] }),
    wdoor: T("store", "wall", "wallDoors", "wall", "Meuble haut à portes", "Wall unit with doors", [30, 40, 45, 60, 80, 90, 100], 72, 35, { y: 145, heights: [36, 72, 90] }),
    wglass: T("store", "wall", "glass", "glass", "Meuble haut vitré", "Glass wall unit", [40, 60, 80], 72, 35, { y: 145, heights: [72, 90] }),
    wlift: T("store", "wall", "lift", "lift", "Meuble haut relevable", "Lift-up wall unit", [60, 80, 90, 120], 36, 35, { y: 181, heights: [36, 48] }),
    wniche: T("store", "wall", "niche", "niche", "Niche ouverte", "Open niche", [30, 45, 60, 90], 36, 30, { y: 150, heights: [36, 72] }),
    wshelf: T("store", "wall", "shelf", "shelf", "Étagère flottante", "Floating shelf", [60, 90, 120, 180], 4, 25, { y: 160, wMin: 40, wMax: 300 }),
    hob: T("cook", "base", "hob", "hob", "Plaque à induction", "Induction hob unit", [60, 80, 90], 90, 60),
    hobgas: T("cook", "base", "gas", "gas", "Plaque gaz", "Gas hob unit", [60, 75, 90], 90, 60),
    ovenb: T("cook", "base", "ovenBase", "oven", "Four sous plan", "Built-under oven", [60], 90, 60),
    oven: T("cook", "tall", "oven", "oven", "Colonne four", "Oven tall unit", [60], 216, 60, { heights: [216, 236] }),
    oven2: T("cook", "tall", "oven2", "oven2", "Colonne four et micro-ondes", "Oven and microwave tall unit", [60], 216, 60, { heights: [216, 236] }),
    ovensteam: T("cook", "tall", "oven2", "oven2", "Colonne four et four vapeur", "Oven and steam oven tall unit", [60], 216, 60, { heights: [216, 236] }),
    hood: T("cook", "wall", "hood", "hood", "Hotte murale", "Wall hood", [60, 90, 120], 7, 50, { y: 155 }),
    hoodint: T("cook", "wall", "hoodInt", "hoodint", "Hotte intégrée", "Integrated hood", [60, 90], 36, 35, { y: 155 }),
    hoodisl: T("cook", "ceil", "hoodIsland", "hoodisl", "Hotte îlot", "Island hood", [90, 120], 30, 60, { y: 165 }),
    sink: T("sink", "base", "sink", "sink", "Évier un bac", "Single-bowl sink", [60, 80, 90, 120], 90, 60),
    sink2: T("sink", "base", "sink2", "sink", "Évier deux bacs", "Double-bowl sink", [90, 120], 90, 60),
    dish: T("sink", "base", "dish", "dish", "Lave-vaisselle intégré", "Integrated dishwasher", [45, 60], 90, 60),
    btrash: T("sink", "base", "trash", "bin", "Poubelle de tri", "Recycling bins", [30, 40, 45, 60], 90, 60),
    fridge: T("cold", "tall", "fridge", "fridge", "Réfrigérateur intégré", "Integrated fridge", [60], 216, 60, { heights: [200, 216, 236] }),
    fridge2: T("cold", "tall", "fridge2", "fridge2", "Réfrigérateur et congélateur", "Fridge-freezer", [60, 75], 216, 60, { heights: [200, 216, 236] }),
    fridgeus: T("cold", "free", "us", "us", "Réfrigérateur américain", "American fridge", [91], 178, 70),
    wine: T("cold", "tall", "wine", "wine", "Cave à vin colonne", "Wine tall unit", [60], 216, 60, { heights: [200, 216] }),
    winebase: T("cold", "base", "wineBase", "wine", "Cave à vin sous plan", "Under-counter wine fridge", [30, 60], 90, 60),
    islandmod: T("island", "free", "island", "island", "Îlot central", "Kitchen island", [120, 160, 180, 200, 240, 300], 90, 100, { depths: [90, 100, 110, 120], wMin: 100, wMax: 320 }),
    table: T("island", "free", "table", "table", "Table à manger", "Dining table", [140, 160, 180, 200, 240], 75, 90, { depths: [80, 90, 100], wMin: 80, wMax: 280 }),
    chair: T("island", "free", "chair", "chair", "Chaise", "Chair", [45], 82, 50),
    stool: T("island", "free", "stool", "stool", "Tabouret de bar", "Bar stool", [40], 66, 40, { heights: [66, 76] }),
    bench: T("island", "free", "bench", "bench", "Banquette", "Bench", [120, 160, 200], 45, 40, { wMin: 80, wMax: 240 }),
    rug: T("island", "free", "rug", "rug", "Tapis", "Rug", [160, 200, 240], 1, 120, { depths: [120, 160, 200], wMin: 100, wMax: 300 }),
    plant: T("deco", "deco", "plant", "plant", "Grande plante", "Large plant", [50], 120, 50),
    plantsmall: T("deco", "deco", "plantS", "plant", "Petite plante", "Small plant", [20], 30, 20, { counter: true }),
    fruit: T("deco", "deco", "fruit", "fruit", "Corbeille de fruits", "Fruit bowl", [30], 10, 30, { counter: true }),
    vase: T("deco", "deco", "vase", "vase", "Vase en céramique", "Ceramic vase", [18], 32, 18, { counter: true }),
    board: T("deco", "deco", "board", "board", "Planche à découper", "Chopping board", [45], 3, 30, { counter: true }),
    books: T("deco", "deco", "books", "books", "Livres de cuisine", "Cookbooks", [25], 26, 20, { counter: true }),
    coffee: T("deco", "deco", "coffee", "coffee", "Machine à café", "Coffee machine", [30], 38, 38, { counter: true }),
    pendant: T("deco", "ceil", "pendant", "pendant", "Suspension", "Pendant light", [40], 30, 40, { y: 170 }),
    cloison: T("struct", "free", "partition", "partition", "Cloison", "Partition wall", [100, 200, 300], 250, 10, { wMin: 30, wMax: 800, depths: [7, 10, 15, 20], heights: [110, 200, 250, 270, 300] }),
    muret: T("struct", "free", "partition", "muret", "Muret", "Low wall", [100, 150, 200], 110, 15, { wMin: 30, wMax: 600, heights: [90, 110, 120], depths: [10, 15, 20] }),
    poteau: T("struct", "free", "pillar", "pillar", "Poteau", "Pillar", [30, 40], 270, 30, { wMin: 15, wMax: 80, depths: [20, 30, 40], heights: [250, 270, 300] }),
}
const CATS: Cat[] = ["store", "cook", "sink", "cold", "island", "deco", "struct", "finish"]
const STEPS: Step[] = ["inspi", "room", "fit", "sum", "contact"]
const SUBS: Record<string, Kind[]> = { store: ["base", "tall", "wall"], cook: ["base", "tall", "wall", "ceil"], sink: ["base"], cold: ["tall", "base", "free"], island: ["free"], deco: ["deco", "ceil"], struct: ["free"] }

type Sw = { fr: string; en: string; c: string; grain?: boolean; vein?: boolean; r?: number; gloss?: boolean; zel?: boolean; none?: boolean }
const FRONTS: Record<string, Sw> = {
    noyer: { fr: "Noyer", en: "Walnut", c: "#6A4630", grain: true, r: 0.55 },
    chene: { fr: "Chêne clair", en: "Light oak", c: "#BF9A6E", grain: true, r: 0.6 },
    olive: { fr: "Olive mat", en: "Matt olive", c: "#4F5E36", r: 0.62 },
    graphite: { fr: "Graphite", en: "Graphite", c: "#2E3130", r: 0.55 },
    blanc: { fr: "Blanc cassé", en: "Off-white", c: "#E4DFD4", r: 0.55 },
    sable: { fr: "Sable", en: "Sand", c: "#CBB89B", r: 0.6 },
    laque: { fr: "Laque brillante", en: "Gloss lacquer", c: "#1F2A22", r: 0.18, gloss: true },
}
const TOPS: Record<string, Sw> = {
    pierre: { fr: "Pierre claire", en: "Light stone", c: "#D8D2C6", r: 0.42 },
    marbre: { fr: "Marbre", en: "Marble", c: "#EEEBE6", vein: true, r: 0.2, gloss: true },
    granit: { fr: "Granit noir", en: "Black granite", c: "#25272A", r: 0.28, gloss: true },
    travertin: { fr: "Travertin", en: "Travertine", c: "#CDB89A", r: 0.6 },
    bois: { fr: "Chêne massif", en: "Solid oak", c: "#B78F62", grain: true, r: 0.55 },
}
const HANDLES: Record<string, Sw> = {
    laiton: { fr: "Laiton", en: "Brass", c: "#B48C3C" },
    graphite: { fr: "Graphite", en: "Graphite", c: "#2A2C2E" },
    inox: { fr: "Inox", en: "Steel", c: "#B9BCBE" },
    gorge: { fr: "Sans poignée", en: "Handleless", c: "#1A1C1B" },
}
const FLOORS: Record<string, Sw> = {
    chene: { fr: "Parquet chêne", en: "Oak floor", c: "#A47B55", grain: true },
    noyer: { fr: "Parquet foncé", en: "Dark wood floor", c: "#5E4230", grain: true },
    beton: { fr: "Béton ciré", en: "Polished concrete", c: "#B3AEA6" },
    terre: { fr: "Terre cuite", en: "Terracotta", c: "#B07052" },
}
const WALLS: Record<string, Sw> = {
    pierre: { fr: "Pierre", en: "Stone", c: "#E7E2D8" },
    sauge: { fr: "Sauge", en: "Sage", c: "#C7CDB6" },
    blanc: { fr: "Blanc", en: "White", c: "#F1EFEA" },
    argile: { fr: "Argile", en: "Clay", c: "#D7B9A0" },
}
const SPLASH: Record<string, Sw> = {
    none: { fr: "Aucune", en: "None", c: "#E7E2D8", none: true },
    same: { fr: "Comme le plan", en: "Same as worktop", c: "#D8D2C6" },
    zelv: { fr: "Zellige vert", en: "Green zellige", c: "#3F6B55", zel: true },
    zelb: { fr: "Zellige blanc", en: "White zellige", c: "#ECE8DF", zel: true },
}
const PRESETS: { id: string; fr: string; en: string; f: Finish }[] = [
    { id: "noyer", fr: "Noyer & pierre claire", en: "Walnut & light stone", f: { front: "noyer", top: "pierre", handle: "laiton", floor: "chene", wall: "pierre", splash: "same" } },
    { id: "olive", fr: "Olive mat & marbre", en: "Matt olive & marble", f: { front: "olive", top: "marbre", handle: "laiton", floor: "chene", wall: "blanc", splash: "zelb" } },
    { id: "graphite", fr: "Graphite & chêne", en: "Graphite & oak", f: { front: "graphite", top: "bois", handle: "gorge", floor: "beton", wall: "pierre", splash: "none" } },
    { id: "riad", fr: "Riad : sable & zellige", en: "Riad: sand & zellige", f: { front: "sable", top: "travertin", handle: "laiton", floor: "terre", wall: "argile", splash: "zelv" } },
]

// ---------------------------------------------------------------- copy
const G_FR = {
    canvasLabel: "Plan de la pièce", fit: "Recadrer le plan", magnet: "Magnétisme 5 cm et alignements", dec: ",",
    hintDrag: "Glissez un coin ou un mur. Double-cliquez sur un mur pour ajouter un coin. Alt : sans magnétisme.",
    hintTouch: "Touchez un mur ou un coin pour saisir sa mesure, ou faites-le glisser.",
    corner: "Coin", wall: "Mur", addCorner: "Ajouter un coin au milieu de ce mur",
    err: { few: "Il faut au moins 3 coins.", short: "Chaque mur doit mesurer au moins 30 cm.", cross: "Deux murs se croisent ou se touchent.", angle: "Chaque angle doit rester entre 15° et 345°.", size: "La pièce ne peut pas dépasser 20 m.", flip: "Les murs se croisent.", max: "16 coins au maximum." } as Record<string, string>,
    view2d: "Plan 2D", view3d: "Vue 3D",
    presets: { rect: "Rectangle", square: "Carré", L: "En L", U: "En U", angled: "Pan coupé" } as Record<string, string>,
    shapeL: "Forme de départ", shapeNote: "Remplace le plan actuel. Vous ajustez ensuite chaque mur.",
    area: "Surface", perim: "Périmètre", wallsL: "Murs", cornersL: "Coins", ceilL: "Hauteur sous plafond",
    lead: "Touchez un mur ou un coin sur le plan pour saisir sa mesure exacte. Les deux modes modifient le même plan.",
    wallLen: "Longueur du mur", angle: "Angle intérieur", angleNote: "Le mur suivant pivote autour de ce coin et garde sa longueur.", lenNote: "Les angles sont conservés : les murs suivants se décalent.",
    splitWall: "Ajouter un coin sur ce mur", delCorner: "Supprimer ce coin", backPlan: "Retour au plan",
    onWall: "Ouvertures sur ce mur", none: "Aucune.", addOn: "Ajouter sur ce mur",
    fromCorner: "Distance depuis le coin", opW: "Largeur", sill: "Hauteur d’allège", opH: "Hauteur", left: "Reste jusqu’au coin", wallOf: "Mur",
    obstacles: "Contraintes fixes", obNote: "Poteaux, gaines et radiateurs : l’aménagement les contourne.",
    obKinds: { pillar: "Poteau", boxing: "Gaine / coffrage", radiator: "Radiateur" } as Record<string, string>,
    obW: "Largeur", obD: "Profondeur", obH: "Hauteur", fullH: "toute la hauteur", obRot: "Orientation",
    dropped: "Une ouverture a été retirée : son mur est devenu trop court.",
    out: " élément(s) dépassent des murs : déplacez-les ou relancez un aménagement.",
    genTitle: "Aménagement automatique", genNote: "Calculé à partir de vos murs, de leurs angles, des ouvertures et des contraintes fixes. Remplace l’aménagement actuel.",
    tooWide: "Trop large pour ce mur.", tooHigh: "Plus haut que le plafond.", outside: "Doit rester dans la pièce.",
}
const G_EN: typeof G_FR = {
    canvasLabel: "Room plan", fit: "Fit plan", magnet: "5 cm snapping and alignment", dec: ".",
    hintDrag: "Drag a corner or a wall. Double-click a wall to add a corner. Alt: no snapping.",
    hintTouch: "Tap a wall or a corner to type its measurement, or drag it.",
    corner: "Corner", wall: "Wall", addCorner: "Add a corner in the middle of this wall",
    err: { few: "A room needs at least 3 corners.", short: "Each wall must be at least 30 cm long.", cross: "Two walls cross or touch.", angle: "Each angle must stay between 15° and 345°.", size: "The room cannot exceed 20 m.", flip: "The walls cross.", max: "16 corners at most." },
    view2d: "2D plan", view3d: "3D view",
    presets: { rect: "Rectangle", square: "Square", L: "L-shaped", U: "U-shaped", angled: "Cut corner" },
    shapeL: "Starting shape", shapeNote: "Replaces the current plan. Then adjust each wall.",
    area: "Area", perim: "Perimeter", wallsL: "Walls", cornersL: "Corners", ceilL: "Ceiling height",
    lead: "Tap a wall or a corner on the plan to type its exact measurement. Both modes edit the same plan.",
    wallLen: "Wall length", angle: "Interior angle", angleNote: "The next wall turns around this corner and keeps its length.", lenNote: "Angles are kept: the following walls shift.",
    splitWall: "Add a corner on this wall", delCorner: "Delete this corner", backPlan: "Back to plan",
    onWall: "Openings on this wall", none: "None.", addOn: "Add on this wall",
    fromCorner: "Distance from corner", opW: "Width", sill: "Sill height", opH: "Height", left: "Left to corner", wallOf: "Wall",
    obstacles: "Fixed constraints", obNote: "Pillars, boxing and radiators: the layout works around them.",
    obKinds: { pillar: "Pillar", boxing: "Duct boxing", radiator: "Radiator" },
    obW: "Width", obD: "Depth", obH: "Height", fullH: "full height", obRot: "Orientation",
    dropped: "An opening was removed: its wall became too short.",
    out: " item(s) cross a wall: move them or run a layout again.",
    genTitle: "Automatic layout", genNote: "Worked out from your walls, their angles, the openings and the fixed constraints. Replaces the current layout.",
    tooWide: "Too wide for this wall.", tooHigh: "Taller than the ceiling.", outside: "Must stay inside the room.",
}
const L = {
    fr: {
        g: G_FR, brand: "Studio 3D", backSite: "Retour au site",
        shape: "Forme de la pièce", shapes: { rect: "Rectangle", L: "En L" } as Record<string, string>, cutL: "Angle retiré", cuts: { bl: "Arrière gauche", br: "Arrière droit", fl: "Avant gauche", fr: "Avant droit" } as Record<string, string>, cutW: "Largeur de l’angle", cutD: "Profondeur de l’angle",
        openings: "Fenêtres et portes", opKinds: { window: "Fenêtre", door: "Porte", french: "Porte-fenêtre" } as Record<string, string>, opWall: "Mur", opPos: "Position sur le mur", opW: "Largeur", wallN: "Mur", noOpening: "Aucune ouverture pour l’instant.",
        structHint: "Cloisons, murets et poteaux se placent librement depuis la catégorie Structure de l’aménagement.",
        estimate: "Total estimé TTC", priceTitle: "Estimation du prix", pFurn: "Meubles, façades et poignées", pAppl: "Électroménager", pTop: "Plans de travail", pSplash: "Crédence", pFree: "Mobilier", pSub: "Sous-total HT", pInstall: "Pose et livraison", pVat: "TVA", pTotal: "Total TTC", priceNote: "Estimation indicative calculée selon vos choix. Le prix définitif est confirmé par devis après la prise de mesures.", from: "dès ", ht: "HT", noPrice: "non chiffré",
        steps: { inspi: "Inspiration", room: "Votre pièce", fit: "Aménagement", sum: "Récapitulatif", contact: "Contact" } as Record<Step, string>,
        cats: { store: "Rangement", cook: "Cuisson", sink: "Évier", cold: "Froid", island: "Îlot & mobilier", deco: "Décoration", struct: "Structure", finish: "Finitions" } as Record<Cat, string>,
        kinds: { base: "Meubles bas", tall: "Colonnes", wall: "Meubles hauts", free: "Mobilier", deco: "Objets", ceil: "Plafond" } as Record<Kind, string>,
        walls: { back: "Mur du fond", left: "Mur de gauche", right: "Mur de droite" } as Record<WallId, string>,
        toSum: "Vers le récapitulatif", back: "Retour", closePanel: "Réduire le panneau", openPanel: "Catalogue", search: "Rechercher un meuble ou un objet…", noResult: "Aucun résultat.",
        tips: "Conseils", share: "Partager", save: "Enregistrer", reset: "Recommencer", undo: "Annuler", redo: "Rétablir", langLabel: "Langue",
        persp: "Vue d’ensemble", top: "Vue de dessus", eye: "Vue à hauteur d’yeux", dims: "Cotes", snap: "Aimantation aux murs et aux meubles", grid: "Grille de 10 cm", zin: "Zoomer", zout: "Dézoomer",
        edit: "Modifier", rot: "Pivoter", dup: "Dupliquer", del: "Supprimer", lock: "Verrouiller", unlock: "Déverrouiller", openF: "Ouvrir", closeF: "Fermer",
        move: "Glisser pour déplacer", rotH: "Glisser pour pivoter", liftH: "Glisser pour monter ou descendre", add: "Ajouter", overlap: "Chevauche un autre élément",
        inspiTitle: "Choisissez une ambiance", inspiLead: "Dessinez la pièce, placez librement chaque meuble et trouvez votre équilibre. Une esquisse pour commencer la conversation, pas un plan définitif.", inspiNext: "Continuer vers votre pièce",
        roomTitle: "Votre pièce", roomLead: "Indiquez des dimensions approximatives : votre conseiller les vérifiera sur place.", width: "Largeur", depth: "Profondeur", height: "Hauteur sous plafond",
        windowL: "Fenêtre", winWall: "Mur de la fenêtre", winPos: "Position de la fenêtre", roomNext: "Continuer vers l’aménagement", starter: "Point de départ", starters: { L: "Cuisine en L", I: "Cuisine linéaire", island: "Avec îlot", empty: "Pièce vide" } as Record<string, string>, starterNote: "Remplace l’aménagement actuel.", emptyRoom: "Vider la pièce", emptied: "Pièce vidée. Vous pouvez annuler.",
        fGroups: { front: "Façades", top: "Plan de travail", handle: "Poignées", splash: "Crédence", floor: "Sol", wall: "Murs" } as Record<string, string>,
        editTitle: "Modifier", posL: "Position", xL: "Depuis le mur de gauche", zL: "Depuis le mur du fond", rotL: "Orientation", yL: "Hauteur de pose", dimL: "Dimensions", wL: "Largeur", hL: "Hauteur", dL: "Profondeur",
        frontL: "Façade de cet élément", asKitchen: "Comme la cuisine", alignWall: "Coller au mur le plus proche", center: "Centrer dans la pièce", done: "Terminé",
        sumTitle: "Récapitulatif", sumLead: "Votre esquisse, prête à partager avec un conseiller.", sRoom: "Pièce", sHeight: "hauteur", sStyle: "Ambiance", sFinish: "Finitions", sBase: "Linéaire de meubles bas", sTall: "Colonnes", sWall: "Meubles hauts", sFree: "Mobilier et objets", sList: "Éléments", custom: "Personnalisée",
        download: "Télécharger", copy: "Copier", sumNext: "Continuer vers le contact", note: "Esquisse indicative : les dimensions et les matières seront précisées avec votre conseiller.",
        cTitle: "Envoyer mon esquisse", cLead: "Votre récapitulatif part avec votre message. Un conseiller vous répond en français ou en darija.", cName: "Nom et prénom", cPhone: "Téléphone", cCity: "Ville du projet", cMsg: "Un mot sur votre projet (facultatif)", cSend: "Envoyer à Mosa sur WhatsApp", cNote: "Le message s’ouvre dans WhatsApp, prêt à envoyer.", otherCity: "Autre ville",
        fab: "Contact", added: "Ajouté : ", removed: "Élément supprimé.", saved: "Esquisse enregistrée dans Mon espace.", space: "Mon espace", copied: "Récapitulatif copié.", resetDone: "Nouvelle esquisse.", locked: "Élément verrouillé : déverrouillez-le pour le déplacer.",
        tipsList: [
            "Cliquez sur un élément puis faites-le glisser directement dans la pièce. Les poignées servent à pivoter et à régler la hauteur.",
            "Avec l’aimantation, les meubles se collent aux murs et à leurs voisins. Coupez-la pour un placement totalement libre.",
            "Raccourcis : flèches pour déplacer (Maj = 10 cm), R pour pivoter, Ctrl + D pour dupliquer, Ctrl + Z pour annuler, Suppr pour effacer.",
        ],
        loading: "Préparation de la vue 3D…", error: "La vue 3D n’a pas pu démarrer sur cet appareil. Vous pouvez continuer avec le récapitulatif.",
        waHead: "Bonjour Mosa Cucina, voici mon esquisse réalisée dans le studio 3D :", kName: "Nom : ", kPhone: "Téléphone : ", kCity: "Ville : ", selected: "Sélection",
    },
    en: {
        g: G_EN, brand: "3D Studio", backSite: "Back to site",
        shape: "Room shape", shapes: { rect: "Rectangle", L: "L-shaped" } as Record<string, string>, cutL: "Removed corner", cuts: { bl: "Back left", br: "Back right", fl: "Front left", fr: "Front right" } as Record<string, string>, cutW: "Corner width", cutD: "Corner depth",
        openings: "Windows and doors", opKinds: { window: "Window", door: "Door", french: "French door" } as Record<string, string>, opWall: "Wall", opPos: "Position on the wall", opW: "Width", wallN: "Wall", noOpening: "No openings yet.",
        structHint: "Partition walls, low walls and pillars can be placed freely from the Structure category of the fit-out.",
        estimate: "Estimated total incl. VAT", priceTitle: "Price estimate", pFurn: "Units, fronts and handles", pAppl: "Appliances", pTop: "Worktops", pSplash: "Splashback", pFree: "Furniture", pSub: "Subtotal excl. VAT", pInstall: "Installation and delivery", pVat: "VAT", pTotal: "Total incl. VAT", priceNote: "Indicative estimate based on your choices. The final price is confirmed by a quote after measurements.", from: "from ", ht: "excl. VAT", noPrice: "not priced",
        steps: { inspi: "Inspiration", room: "Your room", fit: "Fit-out", sum: "Summary", contact: "Contact" } as Record<Step, string>,
        cats: { store: "Storage", cook: "Cooking", sink: "Sink", cold: "Cooling", island: "Island & furniture", deco: "Decor", struct: "Structure", finish: "Finishes" } as Record<Cat, string>,
        kinds: { base: "Base units", tall: "Tall units", wall: "Wall units", free: "Furniture", deco: "Objects", ceil: "Ceiling" } as Record<Kind, string>,
        walls: { back: "Back wall", left: "Left wall", right: "Right wall" } as Record<WallId, string>,
        toSum: "Go to summary", back: "Back", closePanel: "Collapse panel", openPanel: "Catalogue", search: "Search units or objects…", noResult: "No results.",
        tips: "Tips", share: "Share", save: "Save", reset: "Start over", undo: "Undo", redo: "Redo", langLabel: "Language",
        persp: "Overview", top: "Top view", eye: "Eye-level view", dims: "Dimensions", snap: "Snap to walls and units", grid: "10 cm grid", zin: "Zoom in", zout: "Zoom out",
        edit: "Edit", rot: "Rotate", dup: "Duplicate", del: "Delete", lock: "Lock", unlock: "Unlock", openF: "Open", closeF: "Close",
        move: "Drag to move", rotH: "Drag to rotate", liftH: "Drag to raise or lower", add: "Add", overlap: "Overlaps another item",
        inspiTitle: "Choose a mood", inspiLead: "Draw the room, place every unit freely and find your balance. A sketch to start the conversation, not a final plan.", inspiNext: "Continue to your room",
        roomTitle: "Your room", roomLead: "Enter approximate dimensions: your advisor will check them on site.", width: "Width", depth: "Depth", height: "Ceiling height",
        windowL: "Window", winWall: "Window wall", winPos: "Window position", roomNext: "Continue to fit-out", starter: "Starting point", starters: { L: "L-shaped kitchen", I: "Single-wall kitchen", island: "With island", empty: "Empty room" } as Record<string, string>, starterNote: "Replaces the current layout.", emptyRoom: "Empty room", emptied: "Room emptied. You can undo.",
        fGroups: { front: "Fronts", top: "Worktop", handle: "Handles", splash: "Splashback", floor: "Floor", wall: "Walls" } as Record<string, string>,
        editTitle: "Edit", posL: "Position", xL: "From the left wall", zL: "From the back wall", rotL: "Orientation", yL: "Mounting height", dimL: "Dimensions", wL: "Width", hL: "Height", dL: "Depth",
        frontL: "Front for this item", asKitchen: "Same as kitchen", alignWall: "Push to the nearest wall", center: "Centre in the room", done: "Done",
        sumTitle: "Summary", sumLead: "Your sketch, ready to share with an advisor.", sRoom: "Room", sHeight: "height", sStyle: "Mood", sFinish: "Finishes", sBase: "Base unit run", sTall: "Tall units", sWall: "Wall units", sFree: "Furniture and objects", sList: "Items", custom: "Custom",
        download: "Download", copy: "Copy", sumNext: "Continue to contact", note: "Indicative sketch: dimensions and materials will be confirmed with your advisor.",
        cTitle: "Send my sketch", cLead: "Your summary goes with your message. An advisor replies in French or Darija.", cName: "Full name", cPhone: "Phone", cCity: "Project city", cMsg: "A word about your project (optional)", cSend: "Send to Mosa on WhatsApp", cNote: "The message opens in WhatsApp, ready to send.", otherCity: "Other city",
        fab: "Contact", added: "Added: ", removed: "Item deleted.", saved: "Sketch saved to My space.", space: "My space", copied: "Summary copied.", resetDone: "New sketch.", locked: "This item is locked: unlock it to move it.",
        tipsList: [
            "Click an item and drag it straight across the room. The handles rotate it and set its height.",
            "With snapping on, units stick to walls and to their neighbours. Turn it off for fully free placement.",
            "Shortcuts: arrows to move (Shift = 10 cm), R to rotate, Ctrl + D to duplicate, Ctrl + Z to undo, Delete to remove.",
        ],
        loading: "Preparing the 3D view…", error: "The 3D view could not start on this device. You can continue with the summary.",
        waHead: "Hello Mosa Cucina, here is my sketch made in the 3D studio:", kName: "Name: ", kPhone: "Phone: ", kCity: "City: ", selected: "Selected",
    },
}
const CITIES = ["Agadir", "Casablanca", "Marrakech", "Rabat", "Tanger", "other"]

// ---------------------------------------------------------------- icons
const circ = (cx: number, cy: number, r: number) => "M" + (cx - r) + " " + cy + "a" + r + " " + r + " 0 1 0 " + 2 * r + " 0a" + r + " " + r + " 0 1 0 " + -2 * r + " 0"
const ICONS: Record<string, string> = {
    tips: "M9 18h6|M10 21h4|M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",
    share: circ(6, 12, 2.5) + "|" + circ(18, 6, 2.5) + "|" + circ(18, 18, 2.5) + "|M8.3 10.9l7.4-3.7|M8.3 13.1l7.4 3.7",
    save: "M5 4h11l3 3v13H5z|M8 4v5h7V4|M8 20v-6h8v6", space: "M4 4h7v7H4z|M13 4h7v7h-7z|M4 13h7v7H4z|M13 13h7v7h-7z", reset: "M4 12a8 8 0 1 0 2.4-5.7|M4 4v4h4",
    undo: "M9 14L4 9l5-5|M4 9h10a6 6 0 0 1 0 12h-3", redo: "M15 14l5-5-5-5|M20 9H10a6 6 0 0 0 0 12h3",
    inspi: "M12 3v4|M12 17v4|M3 12h4|M17 12h4|M6 6l2.5 2.5|M15.5 15.5L18 18|M18 6l-2.5 2.5|M8.5 15.5L6 18",
    room: "M4 4h16v16H4z|M4 14h6v6|M14 4v5", fit: "M4 9h16v11H4z|M4 9l3-5h10l3 5|M12 9v11", sum: "M9 6h11|M9 12h11|M9 18h11|M4.5 6h.01|M4.5 12h.01|M4.5 18h.01", contact: "M3 6h18v12H3z|M3 7l9 6 9-6",
    store: "M4 4h16v16H4z|M4 12h16|M10 8h4|M10 16h4", cook: "M3 10h18|M5 10v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8|M8 7c0-1 1-1 1-2|M12 7c0-1 1-1 1-2|M16 7c0-1 1-1 1-2",
    sinkc: "M6 21v-4h12v4|M4 17h16|M12 17V8a3 3 0 0 1 6 0", cold: "M12 2v20|M4 7l16 10|M4 17l16-10|M9 3l3 2 3-2|M9 21l3-2 3 2", finish: "M14 4l6 6-9 9H5v-6z|M12 6l6 6",
    bdoor: "M4 6h16v13H4z|M12 6v13|M10 9v3|M14 9v3", bdd: "M4 6h16v13H4z|M4 10h16|M12 10v9|M10 8h4", bdrw: "M4 6h16v13H4z|M4 10h16|M4 14.5h16|M10 8h4|M10 12.2h4|M10 16.7h4", bpan: "M4 6h16v13H4z|M4 12h16|M10 9h4|M10 15.5h4",
    bopen: "M4 6h16v13H4z|M4 10.5h16|M4 15h16", corner: "M3 8h12v11H3z|M15 8l6-3v11l-6 3|M9 8v11", tall: "M7 2h10v20H7z|M7 14h10|M15 7v3|M15 16v3", pantry: "M7 2h10v20H7z|M7 7h10|M7 12h10|M7 17h10",
    wall: "M4 5h16v9H4z|M12 5v9|M10 10.5v2|M14 10.5v2", glass: "M4 5h16v9H4z|M12 5v9|M6 7h4v5H6z|M14 7h4v5h-4z", lift: "M4 7h16v8H4z|M4 7l8-4 8 4", niche: "M4 5h16v10H4z|M7 8h10v4H7z", shelf: "M3 10h18|M3 16h18|M6 10v2|M18 10v2|M6 16v2|M18 16v2",
    hob: "M3 8h18v10H3z|" + circ(8, 13, 2.2) + "|" + circ(16, 13, 2.2), gas: "M3 8h18v10H3z|" + circ(8, 13, 2.2) + "|" + circ(16, 13, 2.2) + "|M6 13h4|M14 13h4", oven: "M5 3h14v18H5z|M5 7h14|M8 10h8v7H8z", oven2: "M5 2h14v20H5z|M8 4h8v5H8z|M8 11h8v7H8z",
    hood: "M10 3h4v7h-4z|M4 14l6-4h4l6 4z", hoodint: "M4 8h16v5H4z|M6 13h12", hoodisl: "M10 2h4v8h-4z|M5 14l5-4h4l5 4z|M5 14h14",
    sink: "M4 8h16v12H4z|M7 8v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V8|M12 8V4h3", dish: "M4 4h16v17H4z|M4 8h16|M8 6h3", bin: "M6 6h12l-1 15H7z|M4 6h16|M10 3h4|M12 10v7",
    fridge: "M6 2h12v20H6z|M6 9h12|M9 5v2|M9 12v4", fridge2: "M6 2h12v20H6z|M6 12h12|M6 16h12|M9 6v3", us: "M4 2h16v20H4z|M12 2v20|M10 8v4|M14 8v4", wine: "M7 2h10v20H7z|" + circ(12, 8, 1.6) + "|" + circ(12, 13, 1.6) + "|" + circ(12, 18, 1.6),
    island: "M3 9h18v9H3z|M2 9h20|M7 18v3|M17 18v3", table: "M3 9h18|M6 9v10|M18 9v10", chair: "M8 3v10h9|M8 13v8|M17 13v8", stool: "M7 6h10|M9 6l-2 15|M15 6l2 15|M8 14h8", bench: "M3 11h18|M5 11v7|M19 11v7", rug: "M4 6h16v12H4z|M7 9h10v6H7z",
    plant: "M12 21v-7|M12 14c-4 0-6-3-6-7 4 0 6 3 6 7z|M12 14c4 0 6-3 6-7-4 0-6 3-6 7z|M8 21h8", fruit: circ(9, 14, 3.5) + "|" + circ(15, 14, 3.5) + "|M12 7v3", vase: "M9 3h6|M10 3c0 4-4 5-4 11a6 6 0 0 0 12 0c0-6-4-7-4-11", board: "M4 9h14v7H4z|M18 11h3v3h-3", books: "M5 4h4v16H5z|M10 4h4v16h-4z|M15 5l3-.8 3 15.6-3 .8z", coffee: "M6 4h12v6H6z|M8 10v8h8v-8|M10 14h4", pendant: "M12 2v8|M6 16a6 6 0 0 1 12 0z|M10 19h4",
    partition: "M3 6h18v12H3z|M3 10h18|M3 14h18|M9 6v4|M15 10v4|M9 14v4", muret: "M3 12h18v7H3z|M3 15.5h18|M9 12v3.5|M15 15.5v3.5", pillar: "M9 3h6v18H9z|M7 3h10|M7 21h10", door: "M6 3h12v18H6z|M14 12h.01", window: "M4 4h16v16H4z|M12 4v16|M4 12h16", french: "M4 3h16v18H4z|M12 3v18|M9 12h.01|M15 12h.01",
    move: "M12 3v18|M3 12h18|M9 6l3-3 3 3|M9 18l3 3 3-3|M6 9l-3 3 3 3|M18 9l3 3-3 3", rotate: "M20 12a8 8 0 1 1-3-6.2|M20 4v4h-4", lift2: "M12 3v18|M8 7l4-4 4 4|M8 17l4 4 4-4",
    edit: "M4 20h4L19 9l-4-4L4 16z|M13 7l4 4", dup: "M8 8h12v12H8z|M4 16V4h12", trash: "M4 7h16|M9 7V4h6v3|M6 7l1 13h10l1-13|M10 11v6|M14 11v6", open: "M4 4h10v16H4z|M14 4l6 2v12l-6 2",
    lock: "M6 11h12v9H6z|M8 11V8a4 4 0 0 1 8 0v3", unlock: "M6 11h12v9H6z|M8 11V8a4 4 0 0 1 7.6-1.7",
    persp: "M12 3l8 4.5v9L12 21l-8-4.5v-9z|M12 12l8-4.5|M12 12v9|M12 12L4 7.5", eye: circ(12, 5.5, 2.5) + "|M12 8v7|M8 21l4-6 4 6|M7 11h10", dims: "M4 17L17 4l3 3L7 20z|M8 13l2 2|M11 10l2 2|M14 7l2 2",
    magnet: "M6 4v8a6 6 0 0 0 12 0V4|M6 4h4v8a2 2 0 0 0 4 0V4h4|M6 8h4|M14 8h4", grid: "M4 4h16v16H4z|M4 9.3h16|M4 14.6h16|M9.3 4v16|M14.6 4v16",
    zin: circ(11, 11, 7) + "|M21 21l-4.5-4.5|M8 11h6|M11 8v6", zout: circ(11, 11, 7) + "|M21 21l-4.5-4.5|M8 11h6", search: circ(11, 11, 7) + "|M21 21l-4.5-4.5",
    close: "M6 6l12 12|M18 6L6 18", back: "M15 5l-7 7 7 7", chev: "M9 5l7 7-7 7", arrow: "M5 12h14|M13 6l6 6-6 6", plus: "M12 5v14|M5 12h14", download: "M12 4v12|M7 11l5 5 5-5|M4 20h16", copy: "M8 8h12v12H8z|M4 16V4h12", check: "M5 12l4 4 10-10", warn: "M12 3l10 18H2z|M12 10v5|M12 18h.01",
}
function Ico(props: { n: string; s?: number }) {
    const s = props.s || 20
    return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            {(ICONS[props.n] || "").split("|").map((d, i) => <path key={i} d={d} />)}
        </svg>
    )
}
const CAT_ICON: Record<Cat, string> = { store: "store", cook: "cook", sink: "sinkc", cold: "cold", island: "island", deco: "plant", struct: "partition", finish: "finish" }
const STEP_ICON: Record<Step, string> = { inspi: "inspi", room: "room", fit: "fit", sum: "sum", contact: "contact" }

// ---------------------------------------------------------------- room geometry & placement rules (cm)
let uidN = 0
const uid = () => "u" + Date.now().toString(36) + (uidN++).toString(36)
const kindOf = (t: string): Kind => (TYPES[t] ? TYPES[t].kind : "free")
const solid = (k: Kind) => k === "base" || k === "tall" || k === "wall" || k === "free"
const norm = (r: number) => ((Math.round(r) % 360) + 360) % 360
type Pt = [number, number]
interface Edge { i: number; a: Pt; b: Pt; len: number; dir: Pt; n: Pt }
function legacyPoly(r: Room): Pt[] {
    const W = r.W
    const D = r.D
    const cw = Math.max(40, Math.min(r.cutW, W - 120))
    const cd = Math.max(40, Math.min(r.cutD, D - 120))
    if (r.shape !== "L") return [[0, 0], [W, 0], [W, D], [0, D]]
    if (r.cut === "fr") return [[0, 0], [W, 0], [W, D - cd], [W - cw, D - cd], [W - cw, D], [0, D]]
    if (r.cut === "fl") return [[0, 0], [W, 0], [W, D], [cw, D], [cw, D - cd], [0, D - cd]]
    if (r.cut === "br") return [[0, 0], [W - cw, 0], [W - cw, cd], [W, cd], [W, D], [0, D]]
    return [[cw, 0], [W, 0], [W, D], [0, D], [0, cd], [cw, cd]]
}
function roomPoly(r: Room): Pt[] {
    return r.pts && r.pts.length >= 3 ? r.pts : legacyPoly(r)
}
function edgesP(P: Pt[]): Edge[] {
    return P.map((a, i) => {
        const b = P[(i + 1) % P.length]
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
        const dir: Pt = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
        return { i, a, b, len, dir, n: [-dir[1], dir[0]] as Pt }
    })
}
function edges(r: Room): Edge[] {
    return edgesP(roomPoly(r))
}
const rotFor = (n: Pt) => norm((Math.atan2(n[0], n[1]) * 180) / Math.PI)

// ---------------------------------------------------------------- room geometry engine
// Centimetres are the source of truth for the 2D editor, the 3D view and the layout generator.
// Corners run clockwise on screen (x right, z down): wall i joins corner i to corner i+1 and
// its inward normal is (-dz, dx).
const GEO = { minWall: 30, minAng: 15, maxAng: 345, maxSize: 2000, maxPts: 16 }
const r1 = (v: number) => Math.round(v * 10) / 10
const fnum = (v: number, dec: string) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : r1(v).toFixed(1).replace(".", dec))
const cornerName = (i: number) => "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i] || String(i + 1)
function area2(P: Pt[]) {
    let s = 0
    for (let i = 0; i < P.length; i++) {
        const a = P[i]
        const b = P[(i + 1) % P.length]
        s += a[0] * b[1] - b[0] * a[1]
    }
    return s
}
function bbox(P: Pt[]) {
    let x0 = Infinity
    let z0 = Infinity
    let x1 = -Infinity
    let z1 = -Infinity
    P.forEach((p) => {
        x0 = Math.min(x0, p[0])
        z0 = Math.min(z0, p[1])
        x1 = Math.max(x1, p[0])
        z1 = Math.max(z1, p[1])
    })
    return { x0, z0, x1, z1, w: x1 - x0, d: z1 - z0 }
}
function centroid(P: Pt[]): Pt {
    const A = area2(P) / 2
    if (Math.abs(A) < 1) {
        const b = bbox(P)
        return [b.x0 + b.w / 2, b.z0 + b.d / 2]
    }
    let cx = 0
    let cz = 0
    for (let i = 0; i < P.length; i++) {
        const a = P[i]
        const b = P[(i + 1) % P.length]
        const f = a[0] * b[1] - b[0] * a[1]
        cx += (a[0] + b[0]) * f
        cz += (a[1] + b[1]) * f
    }
    return [cx / (6 * A), cz / (6 * A)]
}
function wallLen(P: Pt[], i: number) {
    const a = P[i]
    const b = P[(i + 1) % P.length]
    return Math.hypot(b[0] - a[0], b[1] - a[1])
}
// interior angle at corner i, in degrees (90 for a square corner, 270 for a re-entrant one)
function cornerAngle(P: Pt[], i: number) {
    const n = P.length
    const p = P[i]
    const u = P[(i - 1 + n) % n]
    const v = P[(i + 1) % n]
    const ux = u[0] - p[0]
    const uz = u[1] - p[1]
    const vx = v[0] - p[0]
    const vz = v[1] - p[1]
    let a = (Math.atan2(vx * uz - vz * ux, vx * ux + vz * uz) * 180) / Math.PI
    if (a < 0) a += 360
    return a
}
function segCross(a: Pt, b: Pt, c: Pt, d: Pt) {
    const o = (p: Pt, q: Pt, r: Pt) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    const d1 = o(c, d, a)
    const d2 = o(c, d, b)
    const d3 = o(a, b, c)
    const d4 = o(a, b, d)
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))
}
function segDist(p: Pt, a: Pt, b: Pt) {
    const dx = b[0] - a[0]
    const dz = b[1] - a[1]
    const L2 = dx * dx + dz * dz || 1
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2))
    return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dz * t)
}
type GeoErr = "" | "few" | "short" | "cross" | "angle" | "size" | "flip"
// a room is valid when it is a simple polygon: no crossing walls, no tiny walls, no blade-thin angles
function checkPoly(P: Pt[]): { err: GeoErr; at: number } {
    const n = P.length
    if (n < 3) return { err: "few", at: -1 }
    for (let i = 0; i < n; i++) if (wallLen(P, i) < GEO.minWall - 0.05) return { err: "short", at: i }
    for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) {
            if (j === i + 1 || (i === 0 && j === n - 1)) continue
            if (segCross(P[i], P[(i + 1) % n], P[j], P[(j + 1) % n])) return { err: "cross", at: i }
        }
    for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
            if (j === i || (j + 1) % n === i) continue
            if (segDist(P[i], P[j], P[(j + 1) % n]) < 8) return { err: "cross", at: i }
        }
    if (area2(P) <= 0) return { err: "flip", at: -1 }
    for (let i = 0; i < n; i++) {
        const a = cornerAngle(P, i)
        if (a < GEO.minAng - 0.05 || a > GEO.maxAng + 0.05) return { err: "angle", at: i }
    }
    const b = bbox(P)
    if (b.w > GEO.maxSize || b.d > GEO.maxSize) return { err: "size", at: -1 }
    return { err: "", at: -1 }
}
function presetPts(k: string, W: number, D: number): Pt[] {
    if (k === "square") {
        const s = Math.round((W + D) / 2)
        return [[0, 0], [s, 0], [s, s], [0, s]]
    }
    if (k === "L") {
        const a = Math.round(W * 0.4)
        const b = Math.round(D * 0.45)
        return [[0, 0], [W, 0], [W, D - b], [W - a, D - b], [W - a, D], [0, D]]
    }
    if (k === "U") {
        const c = Math.round(W * 0.34)
        const e = Math.round(D * 0.38)
        return [[0, 0], [c, 0], [c, e], [W - c, e], [W - c, 0], [W, 0], [W, D], [0, D]]
    }
    if (k === "angled") {
        const c = Math.round(Math.min(W, D) * 0.35)
        return [[0, 0], [W, 0], [W, D - c], [W - c, D], [0, D]]
    }
    return [[0, 0], [W, 0], [W, D], [0, D]]
}
const copyPts = (P: Pt[]) => P.map((q) => [q[0], q[1]] as Pt)
// new length for wall i: the corners after it move together up to the first wall running the
// other way, so every angle is kept; with no such wall, only the next corner moves
function setWallLen(P: Pt[], i: number, L: number): Pt[] {
    const n = P.length
    const a = P[i]
    const b = P[(i + 1) % n]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const dx = (b[0] - a[0]) / len
    const dz = (b[1] - a[1]) / len
    const mx = dx * (L - len)
    const mz = dz * (L - len)
    let m = 0
    for (let k = 1; k < n - 1 && !m; k++) {
        const c = P[(i + k) % n]
        const d = P[(i + k + 1) % n]
        const l2 = Math.hypot(d[0] - c[0], d[1] - c[1]) || 1
        if (((d[0] - c[0]) * dx + (d[1] - c[1]) * dz) / l2 < -0.999) m = k
    }
    if (!m) m = 1
    const out = copyPts(P)
    for (let k = 1; k <= m; k++) {
        const j = (i + k) % n
        out[j] = [r1(out[j][0] + mx), r1(out[j][1] + mz)]
    }
    return out
}
// new interior angle at corner i: wall i pivots around the corner and keeps its length
function setCornerAng(P: Pt[], i: number, deg: number): Pt[] {
    const n = P.length
    const d = ((cornerAngle(P, i) - deg) * Math.PI) / 180
    const p = P[i]
    const j = (i + 1) % n
    const vx = P[j][0] - p[0]
    const vz = P[j][1] - p[1]
    const c = Math.cos(d)
    const s = Math.sin(d)
    const out = copyPts(P)
    out[j] = [r1(p[0] + vx * c - vz * s), r1(p[1] + vx * s + vz * c)]
    return out
}
function splitWall(P: Pt[], i: number, f = 0.5): Pt[] {
    const n = P.length
    const a = P[i]
    const b = P[(i + 1) % n]
    const out = copyPts(P)
    out.splice(i + 1, 0, [r1(a[0] + (b[0] - a[0]) * f), r1(a[1] + (b[1] - a[1]) * f)])
    return out
}
function dropCorner(P: Pt[], i: number): Pt[] {
    return copyPts(P).filter((_, k) => k !== i)
}
function lineX(p1: Pt, d1: Pt, p2: Pt, d2: Pt): Pt | null {
    const den = d1[0] * d2[1] - d1[1] * d2[0]
    if (Math.abs(den) < 1e-6) return null
    const t = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den
    return [p1[0] + d1[0] * t, p1[1] + d1[1] * t]
}
// slide wall i parallel to itself; its corners run along the neighbouring walls, so angles stay
function moveWall(P: Pt[], i: number, off: number): Pt[] {
    const n = P.length
    const j = (i + 1) % n
    const a = P[i]
    const b = P[j]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    const d: Pt = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
    const nn: Pt = [-d[1], d[0]]
    const a2: Pt = [a[0] + nn[0] * off, a[1] + nn[1] * off]
    const pv = P[(i - 1 + n) % n]
    const nx = P[(j + 1) % n]
    const ni = lineX(a2, d, pv, [a[0] - pv[0], a[1] - pv[1]]) || a2
    const nj = lineX(a2, d, nx, [b[0] - nx[0], b[1] - nx[1]]) || ([b[0] + nn[0] * off, b[1] + nn[1] * off] as Pt)
    const out = copyPts(P)
    out[i] = [r1(ni[0]), r1(ni[1])]
    out[j] = [r1(nj[0]), r1(nj[1])]
    return out
}
// the outer face of the walls (thickness d), used to draw them on the plan
function offsetPoly(P: Pt[], d: number): Pt[] {
    const es = edgesP(P)
    const n = P.length
    return P.map((q, i) => {
        const e0 = es[(i - 1 + n) % n]
        const e1 = es[i]
        const p0: Pt = [e0.a[0] - e0.n[0] * d, e0.a[1] - e0.n[1] * d]
        const p1: Pt = [e1.a[0] - e1.n[0] * d, e1.a[1] - e1.n[1] * d]
        const x = lineX(p0, e0.dir, p1, e1.dir)
        if (!x || Math.hypot(x[0] - q[0], x[1] - q[1]) > d * 6) return [q[0] - e1.n[0] * d, q[1] - e1.n[1] * d] as Pt
        return x
    })
}
function inside(r: Room, x: number, z: number) {
    const P = roomPoly(r)
    let c = false
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
        const a = P[i]
        const b = P[j]
        if (a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1] || 1e-9) + a[0]) c = !c
    }
    return c
}
const OP_DEF: Record<string, { y0: number; h: number }> = { window: { y0: 100, h: 110 }, door: { y0: 0, h: 210 }, french: { y0: 0, h: 220 } }
const opSpec = (o: Opening) => {
    const d = OP_DEF[o.kind] || OP_DEF.door
    const y0 = o.y0 != null ? o.y0 : d.y0
    const h = o.h != null ? o.h : d.h
    return { y0: y0 / 100, y1: (y0 + h) / 100 }
}
const OB_DEF: Record<string, { w: number; d: number; h: number; y: number }> = { pillar: { w: 30, d: 30, h: 0, y: 0 }, boxing: { w: 40, d: 30, h: 0, y: 0 }, radiator: { w: 80, d: 12, h: 60, y: 15 } }
function obstacleBoxes(r: Room): Item[] {
    return (r.obstacles || []).map((o) => ({ uid: "ob" + o.id, t: "obst", w: o.w, h: o.h || r.H, d: o.d, x: o.x, z: o.z, rot: o.rot, y: o.y }))
}
function pointInQuad(p: number[], q: number[][]) {
    let sign = 0
    for (let i = 0; i < 4; i++) {
        const a = q[i]
        const b = q[(i + 1) % 4]
        const c = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
        if (Math.abs(c) < 1e-9) continue
        const sg = c > 0 ? 1 : -1
        if (!sign) sign = sg
        else if (sg !== sign) return false
    }
    return true
}
// true when part of the item stands outside the walls (corners out, or a wall corner poking in)
function outOfRoom(it: Item, r: Room) {
    const cs = corners(it)
    const out = cs.some((p) => {
        const dx = it.x - p[0]
        const dz = it.z - p[1]
        const l = Math.hypot(dx, dz) || 1
        return !inside(r, p[0] + (dx / l) * 1.5, p[1] + (dz / l) * 1.5)
    })
    if (out) return true
    const bc = corners({ ...it, w: Math.max(1, it.w - 3), d: Math.max(1, it.d - 3) })
    return roomPoly(r).some((p) => pointInQuad(p, bc))
}
function opWorld(P: Pt[], o: Opening): Pt | null {
    const n = P.length
    if (o.edge >= n) return null
    const a = P[o.edge]
    const b = P[(o.edge + 1) % n]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [a[0] + ((b[0] - a[0]) / len) * o.pos, a[1] + ((b[1] - a[1]) / len) * o.pos]
}
// keep every door and window on its wall; after corners are added or removed, each one goes
// back to the wall it physically sits on
function fitOpenings(P: Pt[], ops: Opening[], oldP?: Pt[]): { ops: Opening[]; dropped: number } {
    const es = edgesP(P)
    let dropped = 0
    const out: Opening[] = []
    ops.forEach((o) => {
        let edge = o.edge
        let pos = o.pos
        if (oldP) {
            const c = opWorld(oldP, o)
            if (c) {
                let best = -1
                let bd = Infinity
                es.forEach((e) => {
                    const dd = segDist(c, e.a, e.b)
                    if (dd < bd) {
                        bd = dd
                        best = e.i
                    }
                })
                if (best >= 0) {
                    const e = es[best]
                    edge = best
                    pos = (c[0] - e.a[0]) * e.dir[0] + (c[1] - e.a[1]) * e.dir[1]
                }
            }
        }
        const e = es[edge]
        if (!e || e.len < 50) {
            dropped++
            return
        }
        const w = Math.max(40, Math.min(o.w, Math.floor(e.len - 10)))
        out.push({ ...o, edge, w, pos: r1(Math.max(w / 2 + 5, Math.min(e.len - w / 2 - 5, pos))) })
    })
    return { ops: out, dropped }
}
// Validated room geometry as one plain object. The layout generator below reads the same model;
// any AI layout service should receive exactly this (walls, angles, openings, obstacles, in cm).
function roomSpec(r: Room) {
    const P = roomPoly(r)
    const n = P.length
    const es = edges(r)
    return {
        unit: "cm",
        height: r.H,
        area_m2: Math.round(area2(P) / 200) / 100,
        perimeter: r1(es.reduce((a, e) => a + e.len, 0)),
        corners: P.map((p, i) => ({ id: cornerName(i), x: r1(p[0]), z: r1(p[1]), angle: r1(cornerAngle(P, i)) })),
        walls: es.map((e) => ({
            id: cornerName(e.i) + cornerName((e.i + 1) % n),
            length: r1(e.len),
            heading: r1((Math.atan2(e.dir[1], e.dir[0]) * 180) / Math.PI),
            inward: [Math.round(e.n[0] * 1000) / 1000, Math.round(e.n[1] * 1000) / 1000],
            openings: r.openings
                .filter((o) => o.edge === e.i)
                .map((o) => {
                    const sp = opSpec(o)
                    return { id: o.id, kind: o.kind, from: r1(o.pos - o.w / 2), width: o.w, sill: Math.round(sp.y0 * 100), height: Math.round((sp.y1 - sp.y0) * 100) }
                }),
        })),
        obstacles: (r.obstacles || []).map((o) => ({ id: o.id, kind: o.kind, x: r1(o.x), z: r1(o.z), w: o.w, d: o.d, h: o.h || r.H, y: o.y, rot: o.rot })),
    }
}
function toPoly(r: Room): Room {
    const pts = r.pts && r.pts.length >= 3 ? r.pts : copyPts(legacyPoly(r))
    return { ...r, shape: "poly", pts, obstacles: r.obstacles || [] }
}
function openingBoxes(r: Room): Item[] {
    const es = edges(r)
    return r.openings.map((o) => {
        const e = es[o.edge] || es[0]
        const sp = opSpec(o)
        return { uid: "op" + o.id, t: "wdoor", w: o.w, h: (sp.y1 - sp.y0) * 100, d: 20, x: e.a[0] + e.dir[0] * o.pos + e.n[0] * 10, z: e.a[1] + e.dir[1] * o.pos + e.n[1] * 10, rot: rotFor(e.n), y: sp.y0 * 100 }
    })
}
function sunPos(r: Room): number[] | null {
    const o = r.openings.find((x) => x.kind !== "door")
    const e = o ? edges(r)[o.edge] : null
    if (!o || !e) return null
    const px = e.a[0] + e.dir[0] * o.pos
    const pz = e.a[1] + e.dir[1] * o.pos
    return [(px - e.n[0] * 320) / 100, 4.2, (pz - e.n[1] * 320) / 100]
}
function nearWallOf(it: Item, r: Room) {
    const a = (it.rot * Math.PI) / 180
    const bx = it.x - Math.sin(a) * (it.d / 2)
    const bz = it.z - Math.cos(a) * (it.d / 2)
    return edges(r).some((e) => {
        const t = Math.max(0, Math.min(e.len, (bx - e.a[0]) * e.dir[0] + (bz - e.a[1]) * e.dir[1]))
        return Math.hypot(bx - (e.a[0] + e.dir[0] * t), bz - (e.a[1] + e.dir[1] * t)) < 4
    })
}
function corners(it: Item) {
    const a = (it.rot * Math.PI) / 180
    const c = Math.cos(a)
    const s = Math.sin(a)
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((q) => {
        const px = (q[0] * it.w) / 2
        const pz = (q[1] * it.d) / 2
        return [it.x + px * c + pz * s, it.z - px * s + pz * c]
    })
}
function obb(a: Item, b: Item) {
    const A = corners(a)
    const B = corners(b)
    const axes: number[][] = []
    ;[A, B].forEach((P) => {
        for (let i = 0; i < 2; i++) {
            const e = [P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]]
            const len = Math.hypot(e[0], e[1]) || 1
            axes.push([-e[1] / len, e[0] / len])
        }
    })
    for (const ax of axes) {
        const pa = A.map((p) => p[0] * ax[0] + p[1] * ax[1])
        const pb = B.map((p) => p[0] * ax[0] + p[1] * ax[1])
        if (Math.min(Math.max.apply(null, pa), Math.max.apply(null, pb)) - Math.max(Math.min.apply(null, pa), Math.min.apply(null, pb)) < 0.6) return false
    }
    return true
}
const vband = (a: Item, b: Item) => Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.6
function overlaps(items: Item[]) {
    const out: Record<string, boolean> = {}
    for (let i = 0; i < items.length; i++) {
        const a = items[i]
        if (!solid(kindOf(a.t)) || a.t === "rug") continue
        for (let j = i + 1; j < items.length; j++) {
            const b = items[j]
            if (!solid(kindOf(b.t)) || b.t === "rug") continue
            if (vband(a, b) && obb(a, b)) out[a.uid] = out[b.uid] = true
        }
    }
    return out
}
function ext(it: { w: number; d: number; rot: number }) {
    const r = norm(it.rot)
    return r === 90 || r === 270 ? { ex: it.d / 2, ez: it.w / 2 } : r === 0 || r === 180 ? { ex: it.w / 2, ez: it.d / 2 } : { ex: Math.hypot(it.w, it.d) / 2, ez: Math.hypot(it.w, it.d) / 2 }
}
function clampIn(it: Item, r: Room) {
    let ex = 0
    let ez = 0
    corners(it).forEach((p) => {
        ex = Math.max(ex, Math.abs(p[0] - it.x))
        ez = Math.max(ez, Math.abs(p[1] - it.z))
    })
    let x = Math.max(ex, Math.min(r.W - ex, it.x))
    let z = Math.max(ez, Math.min(r.D - ez, it.z))
    if (r.pts) {
        // push the item back across any wall it pokes through, whatever the wall's angle
        const es = edges(r)
        for (let k = 0; k < 5; k++) {
            let moved = false
            es.forEach((ed) => {
                let worst = 0
                corners({ ...it, x, z }).forEach((p) => {
                    const t = (p[0] - ed.a[0]) * ed.dir[0] + (p[1] - ed.a[1]) * ed.dir[1]
                    if (t < 0.5 || t > ed.len - 0.5) return
                    const sd = (p[0] - ed.a[0]) * ed.n[0] + (p[1] - ed.a[1]) * ed.n[1]
                    if (sd < worst && sd > -Math.max(it.w, it.d)) worst = sd
                })
                if (worst < -0.3) {
                    x -= ed.n[0] * worst
                    z -= ed.n[1] * worst
                    moved = true
                }
            })
            if (!moved) break
        }
    }
    return { x: r1(x), z: r1(z) }
}
function supportH(items: Item[], x: number, z: number, skip: string) {
    let best = 0
    items.forEach((o) => {
        if (o.uid === skip) return
        const k = kindOf(o.t)
        if (!(k === "base" || o.t === "islandmod" || o.t === "table" || o.t === "muret")) return
        const probe: Item = { uid: "p", t: "fruit", w: 1, h: 1, d: 1, x, z, rot: 0, y: 0 }
        if (obb(probe, o)) best = Math.max(best, o.h)
    })
    return best
}
function snap(it: Item, items: Item[], r: Room, on: boolean, grid: boolean): Item {
    const n: any = { ...it }
    const g = grid ? 10 : 1
    n.x = Math.round(n.x / g) * g
    n.z = Math.round(n.z / g) * g
    const k = kindOf(n.t)
    if (on && (k === "base" || k === "tall" || k === "wall" || n.t === "fridgeus")) {
        let best: any = null
        edges(r).forEach((e) => {
            const t = (n.x - e.a[0]) * e.dir[0] + (n.z - e.a[1]) * e.dir[1]
            if (t < -n.w / 2 || t > e.len + n.w / 2) return
            const sd = (n.x - e.a[0]) * e.n[0] + (n.z - e.a[1]) * e.n[1]
            const dist = Math.abs(sd - n.d / 2)
            if (!best || dist < best.dist) best = { dist, e, t }
        })
        if (best && best.dist < 28) {
            const e: Edge = best.e
            n.rot = rotFor(e.n)
            const half = n.w / 2
            let t = best.t
            if (t - half < 18) t = half
            if (e.len - (t + half) < 18) t = e.len - half
            items.forEach((o) => {
                if (o.uid === n.uid || norm(o.rot) !== norm(n.rot) || !vband(o, n)) return
                const os = (o.x - e.a[0]) * e.n[0] + (o.z - e.a[1]) * e.n[1]
                if (Math.abs(os - n.d / 2) >= 6) return
                const ot = (o.x - e.a[0]) * e.dir[0] + (o.z - e.a[1]) * e.dir[1]
                const gapA = ot - o.w / 2 - (t + half)
                const gapB = t - half - (ot + o.w / 2)
                if (Math.abs(gapA) < 10) t = ot - o.w / 2 - half
                else if (Math.abs(gapB) < 10) t = ot + o.w / 2 + half
            })
            n.x = e.a[0] + e.dir[0] * t + e.n[0] * (n.d / 2)
            n.z = e.a[1] + e.dir[1] * t + e.n[1] * (n.d / 2)
        }
    }
    const c = clampIn(n, r)
    n.x = c.x
    n.z = c.z
    if (k === "deco" && TYPES[n.t].counter) n.y = supportH(items, n.x, n.z, n.uid)
    return n
}
function make(t: string, w: number, x: number, z: number, rot: number, extra?: Partial<Item>): Item {
    const d = TYPES[t]
    return { uid: uid(), t, w, h: d.h, d: d.d, x, z, rot, y: d.y || 0, ...(extra || {}) }
}
function findSpot(t: string, w: number, d: number, h: number, y: number, items: Item[], r: Room, near?: Item): Item {
    const k = kindOf(t)
    const probe = (x: number, z: number, rot: number): Item => ({ uid: "new", t, w, h, d, x, z, rot, y })
    const all = items.concat(openingBoxes(r), obstacleBoxes(r))
    const hit = (c: Item) => all.some((o) => solid(kindOf(o.t)) && o.t !== "rug" && vband(o, c) && obb(o, c))
    const free = (c: Item) => !outOfRoom(c, r) && !hit(c)
    if (k === "base" || k === "tall" || k === "wall") {
        const es = edges(r).slice()
        if (near) es.sort((a, b) => (rotFor(a.n) === norm(near.rot) ? 0 : 1) - (rotFor(b.n) === norm(near.rot) ? 0 : 1))
        for (const e of es) {
            const rot = rotFor(e.n)
            const at = (a: number) => probe(e.a[0] + e.dir[0] * a + e.n[0] * (d / 2), e.a[1] + e.dir[1] * a + e.n[1] * (d / 2), rot)
            const starts = [w / 2]
            if (near && rot === norm(near.rot)) starts.unshift(Math.max(w / 2, (near.x - e.a[0]) * e.dir[0] + (near.z - e.a[1]) * e.dir[1] + near.w / 2 + w / 2))
            for (const s0 of starts)
                for (let a = s0; a <= e.len - w / 2 + 0.01; a += 5) {
                    const c = at(a)
                    if (free(c)) return { ...c, uid: uid() }
                }
        }
    }
    const cen = centroid(roomPoly(r))
    const cx = near ? near.x + near.w / 2 + w / 2 + 10 : cen[0]
    const cz = near ? near.z : cen[1]
    for (let ring = 0; ring < 30; ring++) {
        for (let st = 0; st < Math.max(1, ring * 6); st++) {
            const a = (st / Math.max(1, ring * 6)) * Math.PI * 2
            const c = probe(cx + Math.cos(a) * ring * 15, cz + Math.sin(a) * ring * 15, 0)
            const cl = clampIn(c, r)
            const cc = { ...c, x: cl.x, z: cl.z }
            if (k === "deco" || k === "ceil" ? inside(r, cc.x, cc.z) : free(cc)) {
                const out = { ...cc, uid: uid() }
                if (k === "deco" && TYPES[t].counter) out.y = supportH(items, out.x, out.z, "")
                return out
            }
        }
    }
    return { ...probe(cen[0], cen[1], 0), uid: uid() }
}
// Layout generator. It reads only the validated room model (walls and their angles, doors,
// windows, fixed obstacles), so no unit lands outside the walls, across a door or in a pillar.
function seed(kind: string, r: Room): Item[] {
    if (kind === "empty") return []
    const P = roomPoly(r)
    const n = P.length
    const es = edges(r)
    const fixed = openingBoxes(r).concat(obstacleBoxes(r))
    const out: Item[] = []
    const clash = (c: Item) => out.concat(fixed).some((o) => solid(kindOf(o.t)) && o.t !== "rug" && vband(o, c) && obb(o, c))
    const put = (c: Item) => {
        if (outOfRoom(c, r) || clash(c)) return null
        out.push(c)
        return c
    }
    const along = (e: Edge, it: Item) => (it.x - e.a[0]) * e.dir[0] + (it.z - e.a[1]) * e.dir[1]
    const at = (e: Edge, t: string, w: number, a: number, extra?: Partial<Item>) => {
        const d = (extra && extra.d) || TYPES[t].d
        return make(t, w, r1(e.a[0] + e.dir[0] * a + e.n[0] * (d / 2)), r1(e.a[1] + e.dir[1] * a + e.n[1] * (d / 2)), rotFor(e.n), extra)
    }
    const run = (e: Edge, list0: [string, number][], back = false) => {
        let cur = back ? e.len : 0
        // tall units go to the far end of a run, so they never stand between the camera and the room
        const p0 = back ? e.b : e.a
        const p1 = back ? e.a : e.b
        const tall = (m: [string, number]) => kindOf(m[0]) === "tall"
        const list = p0[1] > p1[1] + 50 ? list0.filter((m) => !tall(m)).concat(list0.filter(tall)) : list0
        list.forEach((m) => {
            const t = m[0]
            const w = m[1]
            for (let s = 0; s < 400; s++) {
                const a = back ? cur - w / 2 - s * 5 : cur + w / 2 + s * 5
                if (a < w / 2 - 0.01 || a > e.len - w / 2 + 0.01) return
                if (put(at(e, t, w, a))) {
                    cur = back ? a - w / 2 : a + w / 2
                    return
                }
            }
        })
    }
    const doorCut = (e: Edge) => r.openings.filter((o) => o.edge === e.i && o.kind !== "window").reduce((a, o) => a + o.w + 20, 0)
    const obsCut = (e: Edge) => obstacleBoxes(r).filter((o) => Math.abs((o.x - e.a[0]) * e.n[0] + (o.z - e.a[1]) * e.n[1]) < 70).reduce((a, o) => a + o.w + 10, 0)
    const score = (e: Edge) => e.len - doorCut(e) - obsCut(e)
    // the opening camera looks at the room from the front, so the main run avoids front walls
    const mainScore = (e: Edge) => score(e) - (e.n[1] < -0.5 ? 1000 : 0)
    const main = es.slice().sort((a, b) => mainScore(b) - mainScore(a))[0]
    const hoodOver = (e: Edge, hob?: Item) => {
        if (hob) put(at(e, "hood", 90, along(e, hob)))
    }
    // the sink goes under the main window when there is one
    const win = r.openings.filter((o) => o.edge === main.i && o.kind === "window").sort((a, b) => b.w - a.w)[0]
    const sinkDone = !!(win && put(at(main, "sink", 90, Math.max(45, Math.min(main.len - 45, win.pos)))))
    const head: [string, number][] = [["fridge2", 60], ["oven", 60], ["bdrw", 60]]
    const sink: [string, number][] = sinkDone ? [] : [["sink", 90]]
    let layout = kind
    let second: Edge | null = null
    if (kind === "L") {
        const nx = es[(main.i + 1) % n]
        const pv = es[(main.i - 1 + n) % n]
        const okN = cornerAngle(P, (main.i + 1) % n) < 175 && mainScore(nx) >= 120
        const okP = cornerAngle(P, main.i) < 175 && mainScore(pv) >= 120
        second = okN && (!okP || mainScore(nx) >= mainScore(pv)) ? nx : okP ? pv : null
        if (!second) layout = "I"
    }
    if (layout === "I") {
        run(main, head.concat(sink, [["dish", 60], ["hob", 80], ["bdoor", 60]]))
        hoodOver(main, out.find((i) => i.t === "hob"))
    } else if (layout === "L" && second) {
        const sec = second
        const startCorner = sec.i !== (main.i + 1) % n
        // the main run starts away from the shared corner, the second run starts at the corner
        run(main, head.concat(sink, [["dish", 60], ["bdoor", 60]]), startCorner)
        run(sec, [["bdrw", 60], ["hob", 90], ["bdd", 60]], startCorner)
        hoodOver(sec, out.find((i) => i.t === "hob"))
        const bdd = out.filter((i) => i.t === "bdd").pop()
        if (bdd) put(at(sec, "wdoor", 60, along(sec, bdd)))
    } else if (layout === "island") {
        run(main, head.concat(sink, [["dish", 60], ["bdoor", 60]]))
        const idp = TYPES.islandmod.d
        const rot = rotFor(main.n)
        let isl: Item | null = null
        for (let iw = 240; iw >= 120 && !isl; iw -= 20) {
            for (const f of [0.5, 0.42, 0.58, 0.34, 0.66]) {
                const a = main.len * f
                const off = 60 + 110 + idp / 2
                const c = make("islandmod", iw, r1(main.a[0] + main.dir[0] * a + main.n[0] * off), r1(main.a[1] + main.dir[1] * a + main.n[1] * off), rot)
                const clear = { ...c, uid: "clear", w: iw + 160, d: idp + 160 }
                if (!outOfRoom(clear, r) && !clash(clear) && put(c)) {
                    isl = c
                    break
                }
            }
        }
        if (isl) {
            const I = isl
            out.push(make("hoodisl", 90, r1(I.x - main.n[0] * 20), r1(I.z - main.n[1] * 20), rot))
            const k = Math.max(2, Math.floor(I.w / 60))
            for (let j = 0; j < k; j++) {
                const a = -I.w / 2 + (I.w / k) * (j + 0.5)
                put(make("stool", 40, r1(I.x + main.dir[0] * a + main.n[0] * (idp / 2 + 30)), r1(I.z + main.dir[1] * a + main.n[1] * (idp / 2 + 30)), norm(rot + 180)))
            }
            ;[-1, 1].forEach((sg) => out.push(make("pendant", 40, r1(I.x + main.dir[0] * sg * (I.w / 4)), r1(I.z + main.dir[1] * sg * (I.w / 4)), rot)))
        } else {
            run(main, [["hob", 80]])
            hoodOver(main, out.find((i) => i.t === "hob"))
        }
    }
    put(at(main, "wglass", 60, Math.min(main.len - 30, 150)))
    // a plant in a free corner, away from the units
    for (let k = n - 1; k >= 0; k--) {
        const a = cornerAngle(P, k)
        if (a > 170) continue
        const q = P[k]
        const v = P[(k + 1) % n]
        const vl = Math.hypot(v[0] - q[0], v[1] - q[1]) || 1
        const h = ((a / 2) * Math.PI) / 180
        const vx = (v[0] - q[0]) / vl
        const vz = (v[1] - q[1]) / vl
        const bx = vx * Math.cos(h) - vz * Math.sin(h)
        const bz = vx * Math.sin(h) + vz * Math.cos(h)
        const dist = 34 / Math.max(0.2, Math.sin(h))
        if (put(make("plant", 50, r1(q[0] + bx * dist), r1(q[1] + bz * dist), 0))) break
    }
    if (layout === "L") {
        const c = centroid(P)
        const rug = make("rug", 200, r1(c[0]), r1(c[1]), rotFor(main.n), { d: 120 })
        if (!outOfRoom(rug, r)) out.push(rug)
    }
    const base = out.find((i) => i.t === "bdrw")
    if (base) out.push(make("fruit", 30, base.x, base.z, base.rot, { y: 90 }))
    const sk = out.find((i) => i.t === "sink")
    if (sk) {
        const a = (sk.rot * Math.PI) / 180
        const px = sk.w / 2 - 12
        const pz = -(sk.d / 2 - 12)
        out.push(make("plantsmall", 20, r1(sk.x + px * Math.cos(a) + pz * Math.sin(a)), r1(sk.z - px * Math.sin(a) + pz * Math.cos(a)), sk.rot, { y: 90 }))
    }
    return out.filter((i) => inside(r, i.x, i.z))
}

// ---------------------------------------------------------------- pricing (DH, indicative)
type PriceDef = { perCm?: number; appl?: number; fix?: number; handles?: number }
const PR: Record<string, PriceDef> = {
    bdoor: { perCm: 45, handles: 2 }, bdd: { perCm: 55, handles: 3 }, bdrw: { perCm: 62, handles: 3 }, bpan: { perCm: 70, handles: 2 }, bopen: { perCm: 32 }, bcorner: { perCm: 58, handles: 2 },
    tdoor: { perCm: 120, handles: 4 }, tpantry: { perCm: 165, handles: 2 }, tbroom: { perCm: 105, handles: 1 }, tglass: { perCm: 150, handles: 4 },
    wdoor: { perCm: 38, handles: 2 }, wglass: { perCm: 48, handles: 2 }, wlift: { perCm: 58, handles: 1 }, wniche: { perCm: 26 }, wshelf: { perCm: 12 },
    hob: { perCm: 50, appl: 6500, handles: 2 }, hobgas: { perCm: 50, appl: 3800, handles: 2 }, ovenb: { perCm: 40, appl: 6200, handles: 1 },
    oven: { perCm: 110, appl: 7500, handles: 3 }, oven2: { perCm: 110, appl: 11800, handles: 2 }, ovensteam: { perCm: 110, appl: 19500, handles: 2 },
    hood: { appl: 4800 }, hoodint: { perCm: 30, appl: 3200 }, hoodisl: { appl: 9800 },
    sink: { perCm: 45, appl: 2600, handles: 2 }, sink2: { perCm: 45, appl: 3600, handles: 2 }, dish: { perCm: 20, appl: 6400, handles: 1 }, btrash: { perCm: 55, appl: 1400, handles: 1 },
    fridge: { perCm: 110, appl: 8900, handles: 2 }, fridge2: { perCm: 110, appl: 11900, handles: 3 }, fridgeus: { appl: 22500 }, wine: { perCm: 110, appl: 14800, handles: 1 }, winebase: { perCm: 40, appl: 6900, handles: 1 },
    islandmod: { perCm: 140, handles: 4 }, table: { perCm: 38 }, chair: { fix: 1450 }, stool: { fix: 1250 }, bench: { perCm: 22 }, rug: { perCm: 9 },
}
const FRONT_X: Record<string, number> = { blanc: 1, sable: 1, olive: 1.05, graphite: 1.05, chene: 1.15, noyer: 1.25, laque: 1.3 }
const TOP_M: Record<string, number> = { pierre: 1800, marbre: 4600, granit: 3200, travertin: 3800, bois: 2200 }
const HANDLE_P: Record<string, number> = { laiton: 190, inox: 130, graphite: 110, gorge: 0 }
const SPLASH_M2: Record<string, number> = { none: 0, same: -1, zelv: 1350, zelb: 1150 }
interface Price { furn: number; appl: number; top: number; splash: number; free: number; total: number; priced: boolean }
function priceItem(it: Item, f: Finish, r: Room, k = 1): Price {
    const def = TYPES[it.t]
    const p = PR[it.t]
    const z: Price = { furn: 0, appl: 0, top: 0, splash: 0, free: 0, total: 0, priced: !!p }
    if (!p || !def) return z
    const cab = def.kind === "base" || def.kind === "tall" || def.kind === "wall" || it.t === "islandmod"
    const fx = FRONT_X[it.front || f.front] || 1
    const hx = def.kind === "tall" || def.kind === "wall" ? it.h / def.h : 1
    const dx = it.t === "islandmod" ? it.d / 100 : 1
    const body = (p.perCm || 0) * it.w * (cab ? fx * hx * dx * (f.handle === "gorge" ? 1.06 : 1) : 1) + (p.fix || 0)
    const handles = (p.handles || 0) * (HANDLE_P[f.handle] || 0) * (it.t === "islandmod" ? Math.max(1, Math.round(it.w / 60)) : 1)
    if (cab) z.furn = body + handles
    else z.free = body
    z.appl = p.appl || 0
    if (def.kind === "base" || it.t === "islandmod") z.top = (it.w / 100) * (TOP_M[f.top] || 1800) * (it.t === "islandmod" ? it.d / 62 : 1)
    if (def.kind === "base" && nearWallOf(it, r)) {
        const s = SPLASH_M2[f.splash]
        z.splash = (it.w / 100) * 0.55 * (s === -1 ? (TOP_M[f.top] || 1800) * 0.7 : s || 0)
    }
    ;(["furn", "appl", "top", "splash", "free"] as (keyof Price)[]).forEach((key) => ((z as any)[key] = (z as any)[key] * k))
    z.total = z.furn + z.appl + z.top + z.splash + z.free
    return z
}
function priceAll(items: Item[], f: Finish, r: Room, k: number, inst: number, vat: number) {
    const s = { furn: 0, appl: 0, top: 0, splash: 0, free: 0 }
    items.forEach((it) => {
        const p = priceItem(it, f, r, k)
        s.furn += p.furn
        s.appl += p.appl
        s.top += p.top
        s.splash += p.splash
        s.free += p.free
    })
    const sub = s.furn + s.appl + s.top + s.splash + s.free
    const install = (sub * inst) / 100
    const tax = ((sub + install) * vat) / 100
    return { ...s, sub, install, tax, ttc: sub + install + tax }
}

// ---------------------------------------------------------------- three.js
const THREE_URL = "https://esm.sh/three@0.160.0"
let threeCache: Promise<any> | null = null
function loadThree() {
    if (!threeCache) {
        threeCache = Promise.all([
            // @ts-ignore
            import(/* webpackIgnore: true */ THREE_URL),
            // @ts-ignore
            import(/* webpackIgnore: true */ THREE_URL + "/examples/jsm/controls/OrbitControls.js"),
            // @ts-ignore
            import(/* webpackIgnore: true */ THREE_URL + "/examples/jsm/environments/RoomEnvironment.js"),
        ]).then(([T, O, R]) => ({ T, OrbitControls: O.OrbitControls, RoomEnvironment: R.RoomEnvironment }))
    }
    return threeCache
}
function rng(seedN: number) {
    let s = seedN
    return () => {
        s = (s * 9301 + 49297) % 233280
        return s / 233280
    }
}
function shade(hex: string, k: number) {
    const n = parseInt(hex.slice(1), 16)
    const f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)))
    return "rgb(" + f((n >> 16) & 255) + "," + f((n >> 8) & 255) + "," + f(n & 255) + ")"
}
function canvasTex(T: any, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void) {
    const c = document.createElement("canvas")
    c.width = c.height = size
    draw(c.getContext("2d") as CanvasRenderingContext2D, size)
    const t = new T.CanvasTexture(c)
    t.colorSpace = T.SRGBColorSpace
    t.wrapS = t.wrapT = T.RepeatWrapping
    t.anisotropy = 8
    return t
}
function woodTex(T: any, base: string, planks: boolean) {
    return canvasTex(T, 1024, (g, S) => {
        const rnd = rng(planks ? 17 : 5)
        const cols = planks ? 6 : 1
        for (let p = 0; p < cols; p++) {
            const x0 = (p * S) / cols
            const pw = S / cols
            g.fillStyle = shade(base, 0.9 + rnd() * 0.2)
            g.fillRect(x0, 0, pw, S)
            for (let i = 0; i < (planks ? 70 : 340); i++) {
                const x = x0 + rnd() * pw
                g.strokeStyle = rnd() > 0.55 ? "rgba(0,0,0," + (0.04 + rnd() * 0.08).toFixed(3) + ")" : "rgba(255,240,220," + (0.03 + rnd() * 0.05).toFixed(3) + ")"
                g.lineWidth = 0.5 + rnd() * 2.2
                g.beginPath()
                g.moveTo(x, 0)
                const wob = 6 + rnd() * 18
                g.bezierCurveTo(x + rnd() * wob - wob / 2, S * 0.33, x + rnd() * wob - wob / 2, S * 0.66, x + rnd() * 8 - 4, S)
                g.stroke()
            }
            for (let k = 0; k < (planks ? 1 : 3); k++) {
                const cx = x0 + rnd() * pw
                const cy = rnd() * S
                for (let r = 4; r < 30; r += 4) {
                    g.strokeStyle = "rgba(0,0,0,0.05)"
                    g.beginPath()
                    g.ellipse(cx, cy, r * 0.5, r * 2.4, 0, 0, Math.PI * 2)
                    g.stroke()
                }
            }
            if (planks) {
                g.fillStyle = "rgba(0,0,0,0.28)"
                g.fillRect(x0, 0, 2, S)
                const cut = rnd() * S
                g.fillRect(x0, cut, pw, 2)
            }
        }
    })
}
function veinTex(T: any, base: string) {
    return canvasTex(T, 1024, (g, S) => {
        g.fillStyle = base
        g.fillRect(0, 0, S, S)
        const rnd = rng(3)
        for (let i = 0; i < 28; i++) {
            g.strokeStyle = "rgba(95,90,85," + (0.05 + rnd() * 0.16).toFixed(3) + ")"
            g.lineWidth = 0.5 + rnd() * 2.6
            g.beginPath()
            let x = 0
            let y = rnd() * S
            g.moveTo(x, y)
            while (x < S) {
                x += 30 + rnd() * 60
                y += rnd() * 70 - 35
                g.lineTo(x, y)
            }
            g.stroke()
        }
    })
}
function zelTex(T: any, base: string) {
    return canvasTex(T, 1024, (g, S) => {
        g.fillStyle = "#E8E4DA"
        g.fillRect(0, 0, S, S)
        const n = 10
        const c = S / n
        const rnd = rng(9)
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
            g.fillStyle = shade(base, 0.8 + rnd() * 0.38)
            g.fillRect(i * c + 3, j * c + 3, c - 6, c - 6)
            g.fillStyle = "rgba(255,255,255," + (0.06 + rnd() * 0.12).toFixed(3) + ")"
            g.fillRect(i * c + 6, j * c + 6, (c - 12) * rnd(), (c - 12) * 0.3)
        }
    })
}
function shadowTex(T: any) {
    const t = canvasTex(T, 128, (g, S) => {
        const gr = g.createRadialGradient(S / 2, S / 2, S * 0.1, S / 2, S / 2, S / 2)
        gr.addColorStop(0, "rgba(0,0,0,0.55)")
        gr.addColorStop(1, "rgba(0,0,0,0)")
        g.fillStyle = gr
        g.fillRect(0, 0, S, S)
    })
    t.colorSpace = T.NoColorSpace
    return t
}
function frontMat(T: any, id: string, cache: Record<string, any>) {
    if (cache["front:" + id]) return cache["front:" + id]
    const fr = FRONTS[id] || FRONTS.noyer
    const map = fr.grain ? woodTex(T, fr.c, false) : null
    const m = new T.MeshPhysicalMaterial({ color: map ? "#ffffff" : fr.c, map, roughness: fr.r || 0.6, clearcoat: fr.gloss ? 0.9 : fr.grain ? 0.08 : 0.04, clearcoatRoughness: fr.gloss ? 0.08 : 0.5 })
    cache["front:" + id] = m
    return m
}
function makeMats(T: any, f: Finish) {
    const tp = TOPS[f.top] || TOPS.pierre
    const hd = HANDLES[f.handle] || HANDLES.laiton
    const fl = FLOORS[f.floor] || FLOORS.chene
    const wl = WALLS[f.wall] || WALLS.pierre
    const sp = SPLASH[f.splash] || SPLASH.none
    const std = (o: any) => new T.MeshStandardMaterial(o)
    const phys = (o: any) => new T.MeshPhysicalMaterial(o)
    const topMap = tp.vein ? veinTex(T, tp.c) : tp.grain ? woodTex(T, tp.c, false) : null
    const cache: Record<string, any> = {}
    const M: any = {
        hk: f.handle,
        frontId: f.front,
        cache,
        top: phys({ color: topMap ? "#ffffff" : tp.c, map: topMap, roughness: tp.r || 0.45, clearcoat: tp.gloss ? 0.6 : 0.1, clearcoatRoughness: 0.2 }),
        handle: std({ color: hd.c, metalness: f.handle === "graphite" ? 0.4 : 0.9, roughness: f.handle === "laiton" ? 0.28 : 0.35 }),
        plinth: std({ color: "#232220", roughness: 0.8 }),
        steel: std({ color: "#C2C5C7", metalness: 0.85, roughness: 0.28 }),
        dark: phys({ color: "#0E0F10", metalness: 0.2, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05 }),
        ring: std({ color: "#545658", roughness: 0.4 }),
        cast: std({ color: "#1B1C1D", metalness: 0.5, roughness: 0.5 }),
        glass: phys({ color: "#DCE8E6", transparent: true, opacity: 0.22, roughness: 0.04, metalness: 0, clearcoat: 1 }),
        inside: std({ color: "#E2DCD1", roughness: 0.85 }),
        led: std({ color: "#FFF6E2", emissive: "#FFE7BC", emissiveIntensity: 2.2 }),
        floor: std({ color: fl.grain ? "#C9BFB0" : fl.c, map: fl.grain ? woodTex(T, fl.c, true) : null, roughness: fl.grain ? 0.62 : 0.5, metalness: 0 }),
        wall: std({ color: wl.c, roughness: 0.94 }),
        skirt: std({ color: shade(wl.c, 0.92), roughness: 0.8 }),
        frame: std({ color: "#F2F0EB", roughness: 0.5 }),
        sky: new T.MeshBasicMaterial({ color: "#FBF8F1" }),
        splash: sp.none ? null : sp.zel ? phys({ color: "#ffffff", map: zelTex(T, sp.c), roughness: 0.18, clearcoat: 0.8 }) : null,
        pot: std({ color: "#EFEBE3", roughness: 0.55 }),
        terra: std({ color: "#B4704E", roughness: 0.8 }),
        leaf: std({ color: "#34582F", roughness: 0.6, side: T.DoubleSide }),
        bowl: std({ color: "#8A5A35", roughness: 0.55, side: T.DoubleSide }),
        fr1: std({ color: "#B3302A", roughness: 0.4 }),
        fr2: std({ color: "#86A63C", roughness: 0.4 }),
        fr3: std({ color: "#E0892C", roughness: 0.4 }),
        bulb: std({ color: "#FFF4DA", emissive: "#FFE2A8", emissiveIntensity: 2.4 }),
        shadeM: std({ color: "#B48C3C", metalness: 0.85, roughness: 0.3, side: T.DoubleSide }),
        fabric: std({ color: "#4A4842", roughness: 0.95 }),
        oak: std({ color: "#ffffff", map: woodTex(T, "#B48A5E", false), roughness: 0.6 }),
        rug: std({ color: "#D9CFBF", roughness: 1 }),
        rugB: std({ color: "#8E7A62", roughness: 1 }),
        bottle: std({ color: "#3B1D22", roughness: 0.2, metalness: 0.1 }),
        book1: std({ color: "#5C6B4A", roughness: 0.8 }),
        book2: std({ color: "#C9A27A", roughness: 0.8 }),
        book3: std({ color: "#2F3A4B", roughness: 0.8 }),
        line: new T.LineBasicMaterial({ color: "#111219" }),
        shadow: new T.MeshBasicMaterial({ map: shadowTex(T), transparent: true, depthWrite: false, opacity: 0.75 }),
    }
    if (!M.splash && f.splash === "same") M.splash = M.top
    if (M.floor.map) M.floor.map.anisotropy = 8
    return M
}
function disposeTree(o: any) {
    o.traverse((m: any) => {
        if (m.geometry) m.geometry.dispose()
    })
}
function disposeMats(M: any) {
    if (!M) return
    const done = new Set()
    const kill = (m: any) => {
        if (!m || !m.dispose || done.has(m)) return
        done.add(m)
        if (m.map) m.map.dispose()
        m.dispose()
    }
    Object.keys(M).forEach((k) => (k === "cache" ? Object.keys(M.cache).forEach((c) => kill(M.cache[c])) : kill(M[k])))
}

function buildItem(T: any, it: Item, M: any, r: Room, anims: any[]) {
    const def = TYPES[it.t]
    const w = it.w / 100
    const d = it.d / 100
    const H = it.h / 100
    const g = new T.Group()
    g.userData.uid = it.uid
    g.position.set(it.x / 100, it.y / 100, it.z / 100)
    g.rotation.y = (it.rot * Math.PI) / 180
    const b = new T.Group()
    b.position.set(-w / 2, 0, -d / 2)
    g.add(b)
    const FM = frontMat(T, it.front || M.frontId, M.cache)
    const bx = (sw: number, sh: number, sd: number, x: number, y: number, z: number, m: any, cast = true, par?: any) => {
        const mesh = new T.Mesh(new T.BoxGeometry(Math.max(0.001, sw), Math.max(0.001, sh), Math.max(0.001, sd)), m)
        mesh.position.set(x, y, z)
        mesh.castShadow = cast
        mesh.receiveShadow = true
        ;(par || b).add(mesh)
        return mesh
    }
    const cyl = (r0: number, r1: number, hh: number, x: number, y: number, z: number, m: any, seg = 20, par?: any) => {
        const mesh = new T.Mesh(new T.CylinderGeometry(r0, r1, hh, seg), m)
        mesh.position.set(x, y, z)
        mesh.castShadow = true
        mesh.receiveShadow = true
        ;(par || b).add(mesh)
        return mesh
    }
    const panel = (x0: number, x1: number, y0: number, y1: number, mode: string, hp: string, mat?: any, slide = 0.34) => {
        const fw = x1 - x0 - 0.004
        const fh = y1 - y0 - 0.004
        const piv = new T.Group()
        const zf = d - 0.011
        let cx = 0
        let cy = 0
        if (mode === "L") { piv.position.set(x0 + 0.002, 0, zf); cx = fw / 2; cy = (y0 + y1) / 2 }
        else if (mode === "R") { piv.position.set(x1 - 0.002, 0, zf); cx = -fw / 2; cy = (y0 + y1) / 2 }
        else if (mode === "B") { piv.position.set(0, y0 + 0.002, zf); cx = (x0 + x1) / 2; cy = fh / 2 }
        else if (mode === "T") { piv.position.set(0, y1 - 0.002, zf); cx = (x0 + x1) / 2; cy = -fh / 2 }
        else { piv.position.set(0, 0, zf); cx = (x0 + x1) / 2; cy = (y0 + y1) / 2 }
        const m = mat || FM
        bx(fw, fh, 0.02, cx, cy, 0, m, true, piv)
        if (hp !== "none") {
            if (M.hk === "gorge" && m !== M.dark && m !== M.glass) {
                if (mode === "S" || hp === "top") bx(fw, 0.016, 0.006, cx, cy + fh / 2 - 0.008, 0.011, M.plinth, false, piv)
            } else if (mode === "S" || mode === "B" || mode === "T") {
                const len = Math.min(0.36, fw * 0.6)
                const hy = mode === "T" ? cy - fh / 2 + 0.035 : cy + fh / 2 - 0.045
                const hm = m === M.dark ? M.steel : M.handle
                bx(len, 0.012, 0.012, cx, hy, 0.03, hm, true, piv)
                bx(0.01, 0.012, 0.02, cx - len / 2 + 0.01, hy, 0.018, hm, false, piv)
                bx(0.01, 0.012, 0.02, cx + len / 2 - 0.01, hy, 0.018, hm, false, piv)
            } else {
                const hy = hp === "top" ? cy + fh / 2 - 0.11 : hp === "bottom" ? cy - fh / 2 + 0.11 : cy
                const hx = mode === "L" ? cx + fw / 2 - 0.04 : cx - fw / 2 + 0.04
                const hl = hp === "mid" ? 0.42 : 0.18
                bx(0.012, hl, 0.012, hx, hy, 0.03, M.handle, true, piv)
                bx(0.012, 0.01, 0.02, hx, hy - hl / 2 + 0.01, 0.018, M.handle, false, piv)
                bx(0.012, 0.01, 0.02, hx, hy + hl / 2 - 0.01, 0.018, M.handle, false, piv)
            }
        }
        b.add(piv)
        const val = mode === "L" ? -1.35 : mode === "R" ? 1.35 : mode === "B" ? 1.25 : mode === "T" ? -1.3 : slide
        const type = mode === "L" || mode === "R" ? "ry" : mode === "B" || mode === "T" ? "rx" : "z"
        anims.push({ obj: piv, type, val, base: type === "z" ? zf : 0, uid: it.uid })
        return piv
    }
    const doors = (y0: number, y1: number, hp: string, mat?: any) => {
        if (w >= 0.6) {
            panel(0, w / 2, y0, y1, "L", hp, mat)
            panel(w / 2, w, y0, y1, "R", hp, mat)
        } else panel(0, w, y0, y1, "L", hp, mat)
    }
    const inside = (y0: number, y1: number) => bx(w - 0.03, y1 - y0 - 0.03, 0.004, w / 2, (y0 + y1) / 2, d - 0.023, M.inside, false)
    const carcass = (y0: number, y1: number, dd = d) => bx(w, y1 - y0, dd - 0.022, w / 2, (y0 + y1) / 2, (dd - 0.022) / 2, FM)
    const plinth = () => bx(w - 0.004, 0.1, d - 0.07, w / 2, 0.05, (d - 0.07) / 2, M.plinth)
    const shadowUnder = (sw: number, sd: number) => {
        const p = new T.Mesh(new T.PlaneGeometry(sw + 0.22, sd + 0.22), M.shadow)
        p.rotation.x = -Math.PI / 2
        p.position.set(w / 2, 0.002, d / 2)
        p.renderOrder = -1
        b.add(p)
    }
    const nearWall = nearWallOf(it, r)
    const tap = (x: number) => {
        const m = M.hk === "laiton" ? M.handle : M.steel
        cyl(0.018, 0.022, 0.05, x, H + 0.025, 0.07, m)
        cyl(0.012, 0.012, 0.3, x, H + 0.18, 0.07, m)
        const arc = new T.Mesh(new T.TorusGeometry(0.08, 0.011, 10, 24, Math.PI), m)
        arc.position.set(x, H + 0.33, 0.15)
        arc.rotation.y = Math.PI / 2
        arc.castShadow = true
        b.add(arc)
        cyl(0.011, 0.011, 0.07, x, H + 0.3, 0.23, m)
    }
    const bowl = (cx: number, bw: number) => {
        bx(bw, 0.006, 0.4, cx, H + 0.001, d * 0.52, M.steel, false)
        bx(bw - 0.03, 0.004, 0.37, cx, H + 0.004, d * 0.52, M.dark, false)
    }

    if (def.kind === "base") {
        const top = H - 0.04
        shadowUnder(w, d)
        plinth()
        if (def.f === "open") {
            bx(0.018, top - 0.1, d - 0.02, 0.009, (top + 0.1) / 2, (d - 0.02) / 2, FM)
            bx(0.018, top - 0.1, d - 0.02, w - 0.009, (top + 0.1) / 2, (d - 0.02) / 2, FM)
            bx(w, top - 0.1, 0.012, w / 2, (top + 0.1) / 2, 0.006, M.inside, false)
            bx(w - 0.036, 0.018, d - 0.03, w / 2, 0.109, (d - 0.03) / 2, FM)
            bx(w - 0.036, 0.018, d - 0.05, w / 2, (top + 0.1) / 2, (d - 0.05) / 2, FM)
        } else {
            carcass(0.1, top)
            inside(0.1, top)
        }
        bx(w, 0.04, d + 0.02, w / 2, top + 0.02, (d + 0.02) / 2, M.top)
        if (nearWall && M.splash) bx(w, 0.55, 0.012, w / 2, H + 0.275, 0.006, M.splash, false)
        const f = def.f
        if (f === "doors") doors(0.1, top, "top")
        else if (f === "doorDrawer") { panel(0, w, top - 0.16, top, "S", "top", undefined, 0.36); doors(0.1, top - 0.16, "top") }
        else if (f === "drawers" || f === "trash") {
            const h1 = (top - 0.1) * 0.21
            panel(0, w, top - h1, top, "S", "top", undefined, 0.38)
            panel(0, w, 0.1 + (top - 0.1) * 0.4, top - h1, "S", "top", undefined, 0.32)
            panel(0, w, 0.1, 0.1 + (top - 0.1) * 0.4, "S", "top", undefined, 0.28)
        } else if (f === "pan") {
            panel(0, w, 0.1 + (top - 0.1) / 2, top, "S", "top", undefined, 0.36)
            panel(0, w, 0.1, 0.1 + (top - 0.1) / 2, "S", "top", undefined, 0.3)
        } else if (f === "sink" || f === "sink2") {
            doors(0.1, top, "top")
            if (f === "sink2") { bowl(w * 0.3, Math.min(0.4, w * 0.38)); bowl(w * 0.72, Math.min(0.3, w * 0.3)) }
            else bowl(w / 2, Math.min(w - 0.14, 0.7))
            tap(f === "sink2" ? w * 0.5 : w / 2)
        } else if (f === "hob" || f === "gas") {
            panel(0, w, top - 0.16, top, "S", "top", undefined, 0.36)
            panel(0, w, 0.1, top - 0.16, "S", "top", undefined, 0.3)
            const gw = Math.min(w - 0.06, 0.86)
            bx(gw, 0.006, 0.52, w / 2, H + 0.003, d * 0.5, f === "gas" ? M.cast : M.dark, false)
            const pts = gw > 0.7 ? [[-0.26, -0.1], [0.26, -0.1], [-0.26, 0.12], [0.26, 0.12], [0, 0]] : [[-0.15, -0.1], [0.15, -0.1], [-0.15, 0.12], [0.15, 0.12]]
            pts.forEach((pp) => {
                if (f === "gas") {
                    cyl(0.045, 0.05, 0.02, w / 2 + pp[0], H + 0.016, d * 0.5 + pp[1], M.cast, 20)
                    cyl(0.03, 0.03, 0.012, w / 2 + pp[0], H + 0.03, d * 0.5 + pp[1], M.steel, 20)
                } else {
                    const ring = new T.Mesh(new T.RingGeometry(0.07, 0.077, 48), M.ring)
                    ring.rotation.x = -Math.PI / 2
                    ring.position.set(w / 2 + pp[0], H + 0.0065, d * 0.5 + pp[1])
                    b.add(ring)
                }
            })
        } else if (f === "dish") panel(0, w, 0.1, top, "B", "top")
        else if (f === "ovenBase") {
            panel(0, w, top - 0.13, top, "S", "top", undefined, 0.3)
            panel(0, w, 0.1, top - 0.13, "B", "top", M.dark)
        } else if (f === "wineBase") {
            panel(0, w, 0.1, top, "L", "mid", M.glass)
            for (let i = 0; i < 4; i++) for (let j = 0; j < Math.max(1, Math.floor(w / 0.1)); j++) {
                const bt = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 0.3, 12), M.bottle)
                bt.rotation.x = Math.PI / 2
                bt.position.set(0.05 + j * 0.1, 0.18 + i * 0.16, d / 2)
                b.add(bt)
            }
            bx(w - 0.04, top - 0.14, 0.004, w / 2, (top + 0.1) / 2, d - 0.03, M.inside, false)
        }
    } else if (def.kind === "tall") {
        shadowUnder(w, d)
        plinth()
        carcass(0.1, H)
        inside(0.1, H)
        const f = def.f
        const split = Math.min(1.36, H - 0.6)
        if (f === "tallDoors" || f === "pantry") { doors(0.1, split, "top"); doors(split, H, "bottom") }
        else if (f === "single") panel(0, w, 0.1, H, "L", "mid")
        else if (f === "tallGlass") {
            doors(0.1, 0.8, "top")
            doors(0.8, H, "mid", M.glass)
            for (let i = 1; i < 4; i++) bx(w - 0.04, 0.012, d - 0.06, w / 2, 0.8 + i * ((H - 0.8) / 4), (d - 0.06) / 2, M.glass)
            bx(w - 0.06, 0.01, 0.01, w / 2, H - 0.03, d - 0.05, M.led, false)
        } else if (f === "oven" || f === "oven2") {
            doors(0.1, 0.62, "top")
            panel(0, w, 0.62, 1.22, "B", "top", M.dark)
            if (f === "oven2") { panel(0, w, 1.22, 1.62, "B", "top", M.dark); doors(1.62, H, "bottom") }
            else doors(1.22, H, "bottom")
        } else if (f === "fridge") { panel(0, w, 0.1, 1.3, "L", "top"); panel(0, w, 1.3, H, "L", "bottom") }
        else if (f === "fridge2") { panel(0, w, 0.1, 0.5, "S", "top", undefined, 0.3); panel(0, w, 0.5, 0.9, "S", "top", undefined, 0.3); panel(0, w, 0.9, H, "L", "mid") }
        else if (f === "wine") {
            panel(0, w, 0.1, H, "L", "mid", M.glass)
            for (let i = 0; i < 11; i++) for (let j = 0; j < 5; j++) {
                const bt = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 0.3, 12), M.bottle)
                bt.rotation.x = Math.PI / 2
                bt.position.set(0.08 + j * 0.11, 0.2 + i * 0.17, d / 2)
                b.add(bt)
            }
            bx(w - 0.06, 0.01, 0.01, w / 2, H - 0.03, d - 0.05, M.led, false)
        }
    } else if (def.kind === "wall") {
        const f = def.f
        if (f === "shelf") {
            bx(w, H, d, w / 2, H / 2, d / 2, FM)
            bx(w - 0.04, 0.006, 0.01, w / 2, -0.004, d - 0.03, M.led, false)
        } else if (f === "hood") {
            const ceil = r.H / 100 - it.y / 100
            bx(0.32, Math.max(0.1, ceil - 0.07), 0.26, w / 2, 0.07 + (ceil - 0.07) / 2, 0.13, M.steel)
            bx(w, 0.07, d, w / 2, 0.035, d / 2, M.steel)
            bx(w - 0.06, 0.004, d - 0.06, w / 2, -0.001, d / 2, M.dark, false)
        } else if (f === "hoodInt") {
            carcass(0, H)
            panel(0, w, 0.06, H, "T", "none")
            bx(w - 0.02, 0.05, d - 0.03, w / 2, 0.025, (d - 0.03) / 2, M.steel)
        } else if (f === "niche") {
            bx(w, H, 0.012, w / 2, H / 2, 0.006, M.inside, false)
            bx(w, 0.022, d, w / 2, 0.011, d / 2, FM)
            bx(w, 0.022, d, w / 2, H - 0.011, d / 2, FM)
            bx(0.022, H, d, 0.011, H / 2, d / 2, FM)
            bx(0.022, H, d, w - 0.011, H / 2, d / 2, FM)
            bx(w - 0.06, 0.006, 0.01, w / 2, H - 0.025, d - 0.04, M.led, false)
        } else {
            carcass(0, H)
            inside(0, H)
            if (f === "glass") { bx(w - 0.04, 0.012, d - 0.06, w / 2, H / 2, (d - 0.06) / 2, M.inside); doors(0, H, "bottom", M.glass) }
            else if (f === "lift") panel(0, w, 0, H, "T", "bottom")
            else doors(0, H, "bottom")
            bx(w - 0.05, 0.006, 0.012, w / 2, -0.004, d - 0.05, M.led, false)
        }
    } else if (def.kind === "ceil") {
        const ceil = r.H / 100 - it.y / 100
        if (def.f === "hoodIsland") {
            bx(w, H, d, w / 2, H / 2, d / 2, M.steel)
            bx(w - 0.06, 0.004, d - 0.06, w / 2, -0.001, d / 2, M.dark, false)
            bx(0.3, Math.max(0.05, ceil - H), 0.3, w / 2, H + (ceil - H) / 2, d / 2, M.steel)
        } else {
            cyl(0.004, 0.004, Math.max(0.05, ceil - 0.2), w / 2, 0.2 + (ceil - 0.2) / 2, d / 2, M.plinth, 6)
            const sh = new T.Mesh(new T.ConeGeometry(0.18, 0.22, 40, 1, true), M.shadeM)
            sh.position.set(w / 2, 0.11, d / 2)
            sh.castShadow = true
            b.add(sh)
            const bulb = new T.Mesh(new T.SphereGeometry(0.045, 16, 12), M.bulb)
            bulb.position.set(w / 2, 0.03, d / 2)
            b.add(bulb)
        }
    } else if (def.kind === "free") {
        const f = def.f
        if (f === "partition" || f === "pillar") {
            bx(w, H, d, w / 2, H / 2, d / 2, M.wall)
            bx(w + 0.003, 0.08, d + 0.03, w / 2, 0.04, d / 2, M.skirt, false)
            if (it.t === "muret") bx(w + 0.02, 0.03, d + 0.03, w / 2, H + 0.015, d / 2, M.top)
        } else if (f === "island") {
            shadowUnder(w, d)
            const cd = 0.6
            bx(w - 0.004, 0.1, cd - 0.07, w / 2, 0.05, d - cd + 0.035, M.plinth)
            bx(w, H - 0.14, cd - 0.022, w / 2, 0.1 + (H - 0.14) / 2, d - cd + (cd - 0.022) / 2, FM)
            bx(0.04, H - 0.04, d - 0.02, 0.02, (H - 0.04) / 2, (d - 0.02) / 2, FM)
            bx(0.04, H - 0.04, d - 0.02, w - 0.02, (H - 0.04) / 2, (d - 0.02) / 2, FM)
            bx(w, 0.04, d + 0.04, w / 2, H - 0.02, d / 2, M.top)
            const n = Math.max(1, Math.round(w / 0.6))
            for (let i = 0; i < n; i++) {
                const x0 = (i * w) / n
                const x1 = ((i + 1) * w) / n
                panel(x0, x1, H - 0.2, H - 0.04, "S", "top", undefined, 0.36)
                panel(x0, x1, 0.1, H - 0.2, "S", "top", undefined, 0.3)
            }
        } else if (f === "table") {
            shadowUnder(w, d)
            bx(w, 0.04, d, w / 2, H - 0.02, d / 2, M.oak)
            ;[[0.06, 0.06], [w - 0.06, 0.06], [0.06, d - 0.06], [w - 0.06, d - 0.06]].forEach((p) => bx(0.05, H - 0.04, 0.05, p[0], (H - 0.04) / 2, p[1], M.oak))
        } else if (f === "chair") {
            shadowUnder(w, d)
            bx(w, 0.04, d - 0.06, w / 2, 0.46, d / 2 + 0.02, M.oak)
            bx(w, 0.4, 0.03, w / 2, 0.66, 0.04, M.oak)
            ;[[0.03, 0.06], [w - 0.03, 0.06], [0.03, d - 0.04], [w - 0.03, d - 0.04]].forEach((p) => bx(0.026, 0.44, 0.026, p[0], 0.22, p[1], M.oak))
        } else if (f === "stool") {
            shadowUnder(w, d)
            cyl(0.18, 0.17, 0.05, w / 2, H - 0.025, d / 2, M.fabric, 32)
            ;[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach((q) => {
                const leg = cyl(0.011, 0.012, H - 0.04, w / 2 + q[0] * 0.12, (H - 0.04) / 2, d / 2 + q[1] * 0.12, M.handle, 10)
                leg.rotation.set(q[1] * 0.06, 0, -q[0] * 0.06)
            })
            const ring = new T.Mesh(new T.TorusGeometry(0.15, 0.008, 8, 32), M.handle)
            ring.rotation.x = Math.PI / 2
            ring.position.set(w / 2, 0.24, d / 2)
            b.add(ring)
        } else if (f === "bench") {
            shadowUnder(w, d)
            bx(w, 0.08, d, w / 2, H - 0.04, d / 2, M.fabric)
            bx(w, H - 0.08, d - 0.04, w / 2, (H - 0.08) / 2, d / 2, M.oak)
        } else if (f === "rug") {
            const p = new T.Mesh(new T.BoxGeometry(w, 0.01, d), M.rug)
            p.position.set(w / 2, 0.005, d / 2)
            p.receiveShadow = true
            b.add(p)
            const p2 = new T.Mesh(new T.BoxGeometry(w - 0.16, 0.011, d - 0.16), M.rugB)
            p2.position.set(w / 2, 0.006, d / 2)
            p2.receiveShadow = true
            b.add(p2)
            const p3 = new T.Mesh(new T.BoxGeometry(w - 0.3, 0.012, d - 0.3), M.rug)
            p3.position.set(w / 2, 0.007, d / 2)
            p3.receiveShadow = true
            b.add(p3)
        } else if (f === "us") {
            shadowUnder(w, d)
            bx(w, H - 0.02, d - 0.04, w / 2, (H - 0.02) / 2 + 0.02, (d - 0.04) / 2, M.steel)
            panel(0, w / 2, 0.04, H, "L", "mid", M.steel)
            panel(w / 2, w, 0.04, H, "R", "mid", M.steel)
        }
    } else if (def.kind === "deco") {
        const f = def.f
        if (f === "plant" || f === "plantS") {
            const s = f === "plant" ? 1 : 0.32
            cyl(0.17 * s, 0.13 * s, 0.36 * s, w / 2, 0.18 * s, d / 2, f === "plant" ? M.pot : M.terra, 24)
            for (let i = 0; i < 18; i++) {
                const a = i * 2.39
                const rise = (0.42 + (i / 18) * 0.6) * s
                const reach = (0.06 + (i % 4) * 0.04) * s
                const leaf = new T.Mesh(new T.SphereGeometry(0.11 * s, 12, 8), M.leaf)
                leaf.scale.set(1, 0.14, 0.42)
                leaf.position.set(w / 2 + Math.cos(a) * reach, rise, d / 2 + Math.sin(a) * reach)
                leaf.rotation.set(0.35 + (i % 3) * 0.2, -a, 0.5 + (i % 2) * 0.3)
                leaf.castShadow = true
                b.add(leaf)
                cyl(0.004 * s, 0.006 * s, rise - 0.3 * s, w / 2 + Math.cos(a) * reach * 0.5, 0.3 * s + (rise - 0.3 * s) / 2, d / 2 + Math.sin(a) * reach * 0.5, M.leaf, 5)
            }
        } else if (f === "fruit") {
            const bowlM = new T.Mesh(new T.SphereGeometry(0.15, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.bowl)
            bowlM.scale.y = 0.5
            bowlM.position.set(w / 2, 0.075, d / 2)
            bowlM.castShadow = true
            b.add(bowlM)
            ;[M.fr1, M.fr2, M.fr3, M.fr1, M.fr2, M.fr3, M.fr1].forEach((m: any, i: number) => {
                const a = (i / 7) * Math.PI * 2
                const s = new T.Mesh(new T.SphereGeometry(0.04, 16, 12), m)
                s.position.set(w / 2 + Math.cos(a) * (i === 6 ? 0 : 0.07), 0.07 + (i === 6 ? 0.05 : (i % 2) * 0.02), d / 2 + Math.sin(a) * (i === 6 ? 0 : 0.07))
                s.castShadow = true
                b.add(s)
            })
        } else if (f === "vase") {
            const pts: any[] = []
            for (let i = 0; i <= 12; i++) {
                const t = i / 12
                pts.push(new T.Vector2(0.03 + Math.sin(t * Math.PI) * 0.06 + (t > 0.85 ? 0.01 : 0), t * H))
            }
            const v = new T.Mesh(new T.LatheGeometry(pts, 32), M.pot)
            v.position.set(w / 2, 0, d / 2)
            v.castShadow = true
            b.add(v)
            for (let i = 0; i < 4; i++) {
                const br = cyl(0.002, 0.003, 0.35, w / 2 + (i - 1.5) * 0.02, H + 0.15, d / 2, M.bowl, 4)
                br.rotation.z = (i - 1.5) * 0.25
            }
        } else if (f === "board") {
            bx(w, H, d, w / 2, H / 2, d / 2, M.oak)
        } else if (f === "books") {
            bx(0.04, 0.26, 0.2, 0.05, 0.13, d / 2, M.book1)
            bx(0.05, 0.24, 0.19, 0.1, 0.12, d / 2, M.book2)
            const bk = bx(0.04, 0.25, 0.2, 0.16, 0.125, d / 2, M.book3)
            bk.rotation.z = -0.2
        } else if (f === "coffee") {
            bx(w, H, d * 0.8, w / 2, H / 2, d * 0.4, M.steel)
            bx(w * 0.6, 0.06, d * 0.3, w / 2, H * 0.62, d * 0.85, M.dark)
            bx(w * 0.8, 0.02, d * 0.35, w / 2, 0.01, d * 0.82, M.plinth)
            cyl(0.035, 0.03, 0.08, w / 2, 0.06, d * 0.82, M.pot)
        }
    }
    return g
}

function wallGroup(T: any, L: number, Hm: number, M: any, ops: { x0: number; x1: number; y0: number; y1: number; kind: string }[]) {
    const g = new T.Group()
    const t = 0.1
    const add = (x0: number, x1: number, y0: number, y1: number) => {
        if (x1 - x0 < 0.002 || y1 - y0 < 0.002) return
        const m = new T.Mesh(new T.BoxGeometry(x1 - x0, y1 - y0, t), M.wall)
        m.position.set((x0 + x1) / 2, (y0 + y1) / 2, -t / 2)
        m.receiveShadow = true
        g.add(m)
    }
    const box = (par: any, sw: number, sh: number, sd: number, x: number, y: number, z: number, mat: any, cast = true) => {
        const m = new T.Mesh(new T.BoxGeometry(sw, sh, sd), mat)
        m.position.set(x, y, z)
        m.castShadow = cast
        m.receiveShadow = true
        par.add(m)
        return m
    }
    const skirt = (x0: number, x1: number) => {
        if (x1 - x0 > 0.01) box(g, x1 - x0, 0.08, 0.015, (x0 + x1) / 2, 0.04, 0.0075, M.skirt, false)
    }
    const list = ops.slice().sort((a, b) => a.x0 - b.x0)
    let cur = 0
    let sk = 0
    const f = 0.05
    list.forEach((o) => {
        const x0 = Math.max(cur, o.x0)
        const x1 = Math.min(L, o.x1)
        if (x1 - x0 < 0.2) return
        const ww = x1 - x0
        const hh = o.y1 - o.y0
        add(cur, x0, 0, Hm)
        add(x0, x1, 0, o.y0)
        add(x0, x1, o.y1, Hm)
        box(g, ww + 0.02, f, 0.12, (x0 + x1) / 2, o.y1 - f / 2, -0.05, M.frame)
        box(g, f, hh, 0.12, x0 + f / 2, (o.y0 + o.y1) / 2, -0.05, M.frame)
        box(g, f, hh, 0.12, x1 - f / 2, (o.y0 + o.y1) / 2, -0.05, M.frame)
        const back = new T.Mesh(new T.PlaneGeometry(ww, hh), o.kind === "door" ? M.skirt : M.sky)
        back.position.set((x0 + x1) / 2, (o.y0 + o.y1) / 2, -0.12)
        g.add(back)
        if (o.kind === "window") {
            box(g, ww, f, 0.09, (x0 + x1) / 2, o.y0 + f / 2, -0.045, M.frame)
            box(g, 0.035, hh, 0.06, (x0 + x1) / 2, (o.y0 + o.y1) / 2, -0.06, M.frame)
            box(g, ww + 0.08, 0.03, 0.2, (x0 + x1) / 2, o.y0 - 0.015, 0.05, M.frame)
        } else {
            const leaves = o.kind === "french" ? 2 : 1
            const lw = (ww - 2 * f) / leaves
            const lh = hh - f - 0.01
            for (let i = 0; i < leaves; i++) {
                const left = i === 0
                const piv = new T.Group()
                piv.position.set(left ? x0 + f : x1 - f, o.y0, 0)
                piv.rotation.y = left ? -0.5 : 0.5
                const sx = left ? 1 : -1
                if (o.kind === "french") {
                    box(piv, lw, lh, 0.012, (sx * lw) / 2, lh / 2, 0.02, M.glass, false)
                    box(piv, 0.05, lh, 0.05, sx * 0.025, lh / 2, 0.02, M.frame)
                    box(piv, 0.05, lh, 0.05, sx * (lw - 0.025), lh / 2, 0.02, M.frame)
                    box(piv, lw, 0.05, 0.05, (sx * lw) / 2, lh - 0.025, 0.02, M.frame)
                    box(piv, lw, 0.1, 0.05, (sx * lw) / 2, 0.05, 0.02, M.frame)
                } else box(piv, lw, lh, 0.04, (sx * lw) / 2, lh / 2, 0.02, M.oak)
                box(piv, 0.02, 0.15, 0.03, sx * (lw - 0.07), 1.05, 0.06, M.handle)
                g.add(piv)
            }
        }
        if (o.y0 < 0.01) {
            skirt(sk, x0)
            sk = x1
        }
        cur = x1
    })
    add(cur, L, 0, Hm)
    skirt(sk, L)
    return g
}

function buildScene(T: any, st: { room: Room; items: Item[]; dims: boolean }, M: any) {
    const r = st.room
    const W = r.W / 100
    const D = r.D / 100
    const Hm = r.H / 100
    const root = new T.Group()
    const groups: Record<string, any> = {}
    const anims: any[] = []
    const P = roomPoly(r)
    const shape = new T.Shape(P.map((p) => new T.Vector2(p[0] / 100, -p[1] / 100)))
    M.floor.side = T.DoubleSide
    const fl = new T.Mesh(new T.ShapeGeometry(shape), M.floor)
    fl.rotation.x = -Math.PI / 2
    fl.receiveShadow = true
    if (M.floor.map) M.floor.map.repeat.set(1 / 1.8, 1 / 1.8)
    root.add(fl)
    const walls: any[] = []
    edges(r).forEach((e) => {
        const ops = r.openings
            .filter((o) => o.edge === e.i)
            .map((o) => {
                const sp = opSpec(o)
                return { x0: (o.pos - o.w / 2) / 100, x1: (o.pos + o.w / 2) / 100, y0: sp.y0, y1: Math.min(sp.y1, Hm - 0.1), kind: o.kind }
            })
        const wg = wallGroup(T, e.len / 100, Hm, M, ops)
        wg.position.set(e.a[0] / 100, 0, e.a[1] / 100)
        wg.rotation.y = Math.atan2(-e.dir[1], e.dir[0])
        wg.userData = { n: e.n, c: [(e.a[0] + e.b[0]) / 200, (e.a[1] + e.b[1]) / 200] }
        root.add(wg)
        walls.push(wg)
    })
    ;(r.obstacles || []).forEach((o) => {
        const hh = (o.h || r.H) / 100
        const m = new T.Mesh(new T.BoxGeometry(o.w / 100, hh, o.d / 100), o.kind === "radiator" ? M.frame : M.wall)
        m.position.set(o.x / 100, o.y / 100 + hh / 2, o.z / 100)
        m.rotation.y = (o.rot * Math.PI) / 180
        m.castShadow = true
        m.receiveShadow = true
        root.add(m)
    })
    st.items.forEach((it) => {
        const g = buildItem(T, it, M, r, anims)
        groups[it.uid] = g
        root.add(g)
    })
    if (st.dims) {
        ;[[[0, 0.01, D + 0.04], [W, 0.01, D + 0.04]], [[W + 0.04, 0.01, 0], [W + 0.04, 0.01, D]]].forEach((ln) => {
            const geo = new T.BufferGeometry().setFromPoints(ln.map((q: number[]) => new T.Vector3(q[0], q[1], q[2])))
            root.add(new T.Line(geo, M.line))
        })
    }
    return { root, groups, anims, walls }
}

// ---------------------------------------------------------------- precise number field
// typed values are kept while the field has focus and applied on Enter or when leaving it
function NumField(props: { label: string; val: number; unit: string; steps: [number, number]; onSet: (v: number) => void; dec?: string }) {
    const { label, val, unit, steps, onSet } = props
    const shown = fnum(val, props.dec || ",")
    const [draft, setDraft] = React.useState<string | null>(null)
    const cancel = React.useRef(false)
    const apply = () => {
        const d = draft
        setDraft(null)
        if (cancel.current || d == null) {
            cancel.current = false
            return
        }
        const v = parseFloat(d.replace(",", ".").replace(/[^0-9.\-]/g, ""))
        if (!isNaN(v)) onSet(v)
    }
    return (
        <div className="ks-field">
            <span>{label}</span>
            <div className="ks-num">
                <button type="button" aria-label={label + " −" + steps[1]} onClick={() => onSet(val - steps[1])}>−{steps[1]}</button>
                <button type="button" aria-label={label + " −" + steps[0]} onClick={() => onSet(val - steps[0])}>−{steps[0]}</button>
                <input
                    aria-label={label + " (" + unit + ")"}
                    inputMode="decimal"
                    value={draft != null ? draft : shown + " " + unit}
                    onFocus={(e) => {
                        setDraft(shown)
                        const el = e.target
                        window.setTimeout(() => el.select(), 0)
                    }}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={apply}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") (e.target as HTMLInputElement).blur()
                        if (e.key === "Escape") {
                            cancel.current = true
                            ;(e.target as HTMLInputElement).blur()
                        }
                    }}
                />
                <button type="button" aria-label={label + " +" + steps[0]} onClick={() => onSet(val + steps[0])}>+{steps[0]}</button>
                <button type="button" aria-label={label + " +" + steps[1]} onClick={() => onSet(val + steps[1])}>+{steps[1]}</button>
            </div>
        </div>
    )
}

// ---------------------------------------------------------------- 2D room editor
// Drag corners, slide walls, move doors, windows and obstacles. It edits the same model (cm) that
// the measurement panel, the 3D view and the layout generator read.
type GeoSel = { k: "wall" | "corner" | "op" | "ob"; i: number; id?: string } | null
interface RPProps {
    room: Room
    items: Item[]
    bad: Record<string, boolean>
    sel: GeoSel
    t: any
    onSel: (s: GeoSel) => void
    onPts: (pts: Pt[], old?: Pt[]) => boolean
    onOp: (id: string, pos: number) => void
    onOb: (id: string, x: number, z: number) => void
    onErr: (m: string) => void
}
function RoomPlan(p: RPProps) {
    const tg = p.t.g
    const wrap = React.useRef<HTMLDivElement>(null)
    const svgRef = React.useRef<SVGSVGElement>(null)
    const [size, setSize] = React.useState({ w: 900, h: 600 })
    const [view, setView] = React.useState({ z: 1, px: 0, py: 0 })
    const [live, setLiveS] = React.useState<Pt[] | null>(null)
    const [liveErr, setLiveErr] = React.useState("")
    const [liveOp, setLiveOp] = React.useState<{ id: string; pos: number } | null>(null)
    const [liveOb, setLiveOb] = React.useState<{ id: string; x: number; z: number } | null>(null)
    const [magnet, setMagnet] = React.useState(true)
    const [touch, setTouch] = React.useState(false)
    const drag = React.useRef<any>(null)
    const st = React.useRef<any>({})
    React.useEffect(() => {
        const el = wrap.current
        if (!el) return
        const upd = () => setSize({ w: Math.max(200, el.clientWidth), h: Math.max(200, el.clientHeight) })
        upd()
        const RO = (window as any).ResizeObserver
        const ro = RO ? new RO(upd) : null
        if (ro) ro.observe(el)
        else window.addEventListener("resize", upd)
        setTouch(window.matchMedia("(hover: none)").matches)
        return () => {
            if (ro) ro.disconnect()
            else window.removeEventListener("resize", upd)
        }
    }, [])
    const committed = roomPoly(p.room)
    const base = React.useMemo(() => {
        const b = bbox(roomPoly(p.room))
        const pad = 70
        const sc = Math.min((size.w - 40) / (b.w + pad * 2), (size.h - 130) / (b.d + pad * 2))
        return { sc: Math.max(0.04, sc), cx: b.x0 + b.w / 2, cz: b.z0 + b.d / 2 }
    }, [p.room, size.w, size.h])
    // the frame is frozen while dragging, so the plan never jumps under the pointer
    const fr = drag.current && drag.current.frame ? drag.current.frame : base
    const sc = fr.sc * view.z
    const ox = size.w / 2 + view.px - fr.cx * sc
    const oy = size.h / 2 + 8 + view.py - fr.cz * sc
    const S = (q: number[]) => [ox + q[0] * sc, oy + q[1] * sc]
    const Wd = (sx: number, sy: number): Pt => [(sx - ox) / sc, (sy - oy) / sc]
    st.current = { sc, ox, oy, view, size, base }
    const zoomAt = (k: number, mx: number, my: number) => {
        const c = st.current
        const z = Math.max(0.35, Math.min(8, c.view.z * k))
        const wx = (mx - c.ox) / c.sc
        const wz = (my - c.oy) / c.sc
        const sc2 = c.base.sc * z
        setView({ z, px: mx - c.size.w / 2 + c.base.cx * sc2 - wx * sc2, py: my - c.size.h / 2 - 8 + c.base.cz * sc2 - wz * sc2 })
    }
    React.useEffect(() => {
        const el = svgRef.current
        if (!el) return
        const onWheel = (e: WheelEvent) => {
            e.preventDefault()
            const r = el.getBoundingClientRect()
            zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top)
        }
        el.addEventListener("wheel", onWheel, { passive: false })
        return () => el.removeEventListener("wheel", onWheel)
    }, [])
    const loc = (e: { clientX: number; clientY: number }) => {
        const r = svgRef.current ? svgRef.current.getBoundingClientRect() : { left: 0, top: 0 }
        return [e.clientX - r.left, e.clientY - r.top]
    }
    const setLive = (pts: Pt[] | null) => {
        setLiveS(pts)
        const c = pts ? checkPoly(pts) : null
        setLiveErr(c && c.err ? tg.err[c.err] : "")
    }
    const down = (e: React.PointerEvent, info: any) => {
        if (e.pointerType === "mouse" && e.button !== 0) return
        e.stopPropagation()
        const xy = loc(e)
        drag.current = { ...info, sx: xy[0], sy: xy[1], frame: base, P0: copyPts(committed), moved: false, view0: view }
        try {
            ;(svgRef.current as any).setPointerCapture(e.pointerId)
        } catch (er) {}
        if (info.sel) p.onSel(info.sel)
    }
    const move = (e: React.PointerEvent) => {
        const d = drag.current
        if (!d) return
        const xy = loc(e)
        if (!d.moved && Math.hypot(xy[0] - d.sx, xy[1] - d.sy) < 4) return
        d.moved = true
        if (d.k === "pan") {
            setView({ z: d.view0.z, px: d.view0.px + xy[0] - d.sx, py: d.view0.py + xy[1] - d.sy })
            return
        }
        const w = Wd(xy[0], xy[1])
        const w0 = Wd(d.sx, d.sy)
        const free = e.altKey
        const gr = free ? 1 : 5
        const snapTo = (v: number) => Math.round(v / gr) * gr
        if (d.k === "corner") {
            const P0: Pt[] = d.P0
            const n = P0.length
            const i = d.i
            let x = P0[i][0] + (w[0] - w0[0])
            let z = P0[i][1] + (w[1] - w0[1])
            let ax = false
            let az = false
            if (magnet && !free) {
                const tol = 12 / sc
                ;[P0[(i - 1 + n) % n], P0[(i + 1) % n]].forEach((q) => {
                    if (!ax && Math.abs(x - q[0]) < tol) {
                        x = q[0]
                        ax = true
                    }
                    if (!az && Math.abs(z - q[1]) < tol) {
                        z = q[1]
                        az = true
                    }
                })
            }
            if (!ax) x = snapTo(x)
            if (!az) z = snapTo(z)
            const pts = copyPts(P0)
            pts[i] = [r1(x), r1(z)]
            d.res = pts
            setLive(pts)
        } else if (d.k === "wall") {
            const P0: Pt[] = d.P0
            const a = P0[d.i]
            const b = P0[(d.i + 1) % P0.length]
            const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
            const off = snapTo((w[0] - w0[0]) * (-(b[1] - a[1]) / L) + (w[1] - w0[1]) * ((b[0] - a[0]) / L))
            const pts = moveWall(P0, d.i, off)
            d.res = pts
            setLive(pts)
        } else if (d.k === "op") {
            const e2 = edges(p.room)[d.edge]
            if (!e2) return
            const tt = (w[0] - e2.a[0]) * e2.dir[0] + (w[1] - e2.a[1]) * e2.dir[1] - d.grab
            const pos = Math.max(d.w / 2 + 5, Math.min(e2.len - d.w / 2 - 5, snapTo(tt)))
            d.res = pos
            setLiveOp({ id: d.id, pos })
        } else if (d.k === "ob") {
            const x = snapTo(d.x0 + w[0] - w0[0])
            const z = snapTo(d.z0 + w[1] - w0[1])
            d.res = [x, z]
            setLiveOb({ id: d.id, x, z })
        }
    }
    const up = (e: React.PointerEvent, cancel = false) => {
        const d = drag.current
        drag.current = null
        if (!d) return
        try {
            ;(svgRef.current as any).releasePointerCapture(e.pointerId)
        } catch (er) {}
        setLive(null)
        setLiveOp(null)
        setLiveOb(null)
        if (d.k === "pan") {
            if (!d.moved && !cancel) p.onSel(null)
            return
        }
        if (!d.moved || cancel || d.res == null) return
        if (d.k === "corner" || d.k === "wall") {
            const c = checkPoly(d.res)
            if (c.err) p.onErr(tg.err[c.err])
            else p.onPts(d.res)
        } else if (d.k === "op") p.onOp(d.id, d.res)
        else if (d.k === "ob") p.onOb(d.id, d.res[0], d.res[1])
    }
    const keyCorner = (e: React.KeyboardEvent, i: number) => {
        const s = e.shiftKey ? 10 : 1
        let dx = 0
        let dz = 0
        if (e.key === "ArrowLeft") dx = -s
        else if (e.key === "ArrowRight") dx = s
        else if (e.key === "ArrowUp") dz = -s
        else if (e.key === "ArrowDown") dz = s
        else if ((e.key === "Delete" || e.key === "Backspace") && committed.length > 3) {
            e.preventDefault()
            e.stopPropagation()
            if (p.onPts(dropCorner(committed, i), committed)) p.onSel(null)
            return
        } else if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            p.onSel({ k: "corner", i })
            return
        } else return
        e.preventDefault()
        e.stopPropagation()
        const pts = copyPts(committed)
        pts[i] = [r1(pts[i][0] + dx), r1(pts[i][1] + dz)]
        p.onPts(pts)
    }
    const addCornerOn = (i: number, f: number) => {
        if (committed.length >= GEO.maxPts) return p.onErr(tg.err.max)
        if (p.onPts(splitWall(committed, i, Math.max(0.08, Math.min(0.92, f))), committed)) p.onSel({ k: "corner", i: i + 1 })
    }

    const P = live || committed
    const n = P.length
    const es = edgesP(P)
    const path = (Q: number[][]) => "M" + Q.map((q) => S(q).map((v) => v.toFixed(1)).join(" ")).join("L") + "Z"
    const tl = Wd(0, 0)
    const br = Wd(size.w, size.h)
    const step = sc * 20 >= 10 ? 20 : sc * 50 >= 10 ? 50 : 100
    let minor = ""
    let major = ""
    for (let x = Math.floor(tl[0] / step) * step; x <= br[0]; x += step) {
        const X = (ox + x * sc).toFixed(1)
        const seg = "M" + X + " 0V" + size.h
        if (Math.round(x) % 100 === 0) major += seg
        else minor += seg
    }
    for (let z = Math.floor(tl[1] / step) * step; z <= br[1]; z += step) {
        const Y = (oy + z * sc).toFixed(1)
        const seg = "M0 " + Y + "H" + size.w
        if (Math.round(z) % 100 === 0) major += seg
        else minor += seg
    }
    const sel = p.sel
    const selW = sel && sel.k === "wall" ? sel.i : -1
    const selC = sel && sel.k === "corner" ? sel.i : -1
    const T = 10
    const dec = tg.dec
    const hitW = touch ? 30 : 20
    const labels: { i: number; x: number; y: number; ang: number; w: number; txt: string }[] = []
    const boxes: { x: number; y: number; hw: number; hh: number }[] = []
    es.forEach((e) => {
        const m = S([(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2])
        let ang = (Math.atan2(e.dir[1], e.dir[0]) * 180) / Math.PI
        if (ang > 90) ang -= 180
        if (ang <= -90) ang += 180
        const txt = fnum(e.len, dec) + " cm"
        const w = txt.length * 7 + 18
        const ra = (ang * Math.PI) / 180
        const hw = (Math.abs(Math.cos(ra)) * w) / 2 + Math.abs(Math.sin(ra)) * 11
        const hh = (Math.abs(Math.sin(ra)) * w) / 2 + Math.abs(Math.cos(ra)) * 11
        const out = T * sc + 22
        const tries = [-out, out - T * sc + 4, -out - 26, -out - 52]
        let pick = tries[0]
        for (const off of tries) {
            const x = m[0] + e.n[0] * off
            const y = m[1] + e.n[1] * off
            const hit = boxes.some((bx) => Math.abs(bx.x - x) < bx.hw + hw + 2 && Math.abs(bx.y - y) < bx.hh + hh + 2)
            if (!hit) {
                pick = off
                break
            }
        }
        const x = m[0] + e.n[0] * pick
        const y = m[1] + e.n[1] * pick
        boxes.push({ x, y, hw, hh })
        labels.push({ i: e.i, x, y, ang, w, txt })
    })

    return (
        <div ref={wrap} className="ks-plan" data-bad={liveErr ? "true" : "false"}>
            <svg ref={svgRef} role="img" aria-label={tg.canvasLabel} width={size.w} height={size.h} onPointerDown={(e) => down(e, { k: "pan" })} onPointerMove={move} onPointerUp={(e) => up(e)} onPointerCancel={(e) => up(e, true)}>
                <defs>
                    <pattern id="ks-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                        <rect width="8" height="8" fill="#D9D4C7" />
                        <line x1="0" y1="0" x2="0" y2="8" stroke="#111219" strokeOpacity=".35" strokeWidth="2" />
                    </pattern>
                </defs>
                <path d={minor} stroke="rgba(17,18,25,.05)" strokeWidth={1} fill="none" />
                <path d={major} stroke="rgba(17,18,25,.1)" strokeWidth={1} fill="none" />
                <path d={path(P)} className="pf" />
                {p.items
                    .filter((it) => kindOf(it.t) !== "ceil" && it.t !== "rug")
                    .map((it) => (
                        <polygon key={it.uid} className={"pg" + (p.bad[it.uid] ? " is-bad" : "")} points={corners(it).map((q) => S(q).map((v) => v.toFixed(1)).join(",")).join(" ")} />
                    ))}
                <path d={path(offsetPoly(P, T)) + path(P)} fillRule="evenodd" className="pwb" />
                {selW >= 0 && es[selW] && <line x1={S([es[selW].a[0] - es[selW].n[0] * 5, es[selW].a[1] - es[selW].n[1] * 5])[0]} y1={S([es[selW].a[0] - es[selW].n[0] * 5, es[selW].a[1] - es[selW].n[1] * 5])[1]} x2={S([es[selW].b[0] - es[selW].n[0] * 5, es[selW].b[1] - es[selW].n[1] * 5])[0]} y2={S([es[selW].b[0] - es[selW].n[0] * 5, es[selW].b[1] - es[selW].n[1] * 5])[1]} className="pws" />}
                {p.room.openings.map((o) => {
                    const e = es[o.edge]
                    if (!e) return null
                    const pos = liveOp && liveOp.id === o.id ? liveOp.pos : Math.max(o.w / 2, Math.min(e.len - o.w / 2, o.pos))
                    const A: Pt = [e.a[0] + e.dir[0] * (pos - o.w / 2), e.a[1] + e.dir[1] * (pos - o.w / 2)]
                    const B: Pt = [e.a[0] + e.dir[0] * (pos + o.w / 2), e.a[1] + e.dir[1] * (pos + o.w / 2)]
                    const off = (q: Pt, k: number) => [q[0] - e.n[0] * k, q[1] - e.n[1] * k]
                    const on = !!(sel && sel.k === "op" && sel.id === o.id)
                    const SA = S(A)
                    const SB = S(B)
                    const leaves: [Pt, number][] = o.kind === "french" ? [[A, 1], [B, -1]] : o.kind === "door" ? [[A, 1]] : []
                    const lw = o.kind === "french" ? o.w / 2 : o.w
                    return (
                        <g key={o.id} className={"pop" + (on ? " is-on" : "")} onPointerDown={(ev) => {
                            const xy = loc(ev)
                            const w = Wd(xy[0], xy[1])
                            const ee = edges(p.room)[o.edge]
                            const grab = ee ? (w[0] - ee.a[0]) * ee.dir[0] + (w[1] - ee.a[1]) * ee.dir[1] - o.pos : 0
                            down(ev, { k: "op", id: o.id, edge: o.edge, w: o.w, grab, sel: { k: "op", i: o.edge, id: o.id } })
                        }}>
                            <path d={path([A, B, off(B, T), off(A, T)])} className="pgap" />
                            {o.kind === "window" ? (
                                <path d={"M" + S(off(A, 3.3)).join(" ") + "L" + S(off(B, 3.3)).join(" ") + "M" + S(off(A, 6.7)).join(" ") + "L" + S(off(B, 6.7)).join(" ")} className="pwin" />
                            ) : (
                                leaves.map((lf, k) => {
                                    const h = lf[0]
                                    const sg = lf[1]
                                    const tip = S([h[0] + e.n[0] * lw, h[1] + e.n[1] * lw])
                                    const end = S([h[0] + e.dir[0] * lw * sg, h[1] + e.dir[1] * lw * sg])
                                    const H = S(h)
                                    const R = lw * sc
                                    return <path key={k} d={"M" + H.join(" ") + "L" + tip.join(" ") + "A" + R + " " + R + " 0 0 " + (sg === 1 ? 0 : 1) + " " + end.join(" ")} className="pdoor" />
                                })
                            )}
                            <line x1={SA[0]} y1={SA[1]} x2={SB[0]} y2={SB[1]} stroke="transparent" strokeWidth={hitW} />
                        </g>
                    )
                })}
                {(p.room.obstacles || []).map((o) => {
                    const x = liveOb && liveOb.id === o.id ? liveOb.x : o.x
                    const z = liveOb && liveOb.id === o.id ? liveOb.z : o.z
                    const cs = corners({ uid: "", t: "obst", w: o.w, d: o.d, h: 1, x, z, rot: o.rot, y: 0 })
                    const on = !!(sel && sel.k === "ob" && sel.id === o.id)
                    return <polygon key={o.id} className={"pob" + (on ? " is-on" : "") + (o.kind === "radiator" ? " is-rad" : "")} points={cs.map((q) => S(q).map((v) => v.toFixed(1)).join(",")).join(" ")} onPointerDown={(ev) => down(ev, { k: "ob", id: o.id, x0: o.x, z0: o.z, sel: { k: "ob", i: 0, id: o.id } })} />
                })}
                {es.map((e) => {
                    const a = S([e.a[0] - e.n[0] * 5, e.a[1] - e.n[1] * 5])
                    const b = S([e.b[0] - e.n[0] * 5, e.b[1] - e.n[1] * 5])
                    return (
                        <line key={"h" + e.i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="pw-hit" stroke="transparent" strokeWidth={hitW} onPointerDown={(ev) => down(ev, { k: "wall", i: e.i, sel: { k: "wall", i: e.i } })} onDoubleClick={(ev) => {
                            const xy = loc(ev)
                            const w = Wd(xy[0], xy[1])
                            addCornerOn(e.i, ((w[0] - e.a[0]) * e.dir[0] + (w[1] - e.a[1]) * e.dir[1]) / e.len)
                        }} />
                    )
                })}
                {labels.map((l) => (
                    <g key={"l" + l.i} className={"plab" + (selW === l.i ? " is-on" : "")} transform={"translate(" + l.x.toFixed(1) + " " + l.y.toFixed(1) + ") rotate(" + l.ang.toFixed(2) + ")"} onPointerDown={(ev) => down(ev, { k: "lab", sel: { k: "wall", i: l.i } })}>
                        <rect x={-l.w / 2} y={-11} width={l.w} height={22} rx={11} />
                        <text y={4} textAnchor="middle">{l.txt}</text>
                    </g>
                ))}
                {P.map((q, i) => {
                    const ang = cornerAngle(P, i)
                    const v = P[(i + 1) % n]
                    const u = P[(i - 1 + n) % n]
                    const vl = Math.hypot(v[0] - q[0], v[1] - q[1]) || 1
                    const ul = Math.hypot(u[0] - q[0], u[1] - q[1]) || 1
                    const vh = [(v[0] - q[0]) / vl, (v[1] - q[1]) / vl]
                    const uh = [(u[0] - q[0]) / ul, (u[1] - q[1]) / ul]
                    const Q = S(q)
                    const R = 22
                    const a0 = [Q[0] + vh[0] * R, Q[1] + vh[1] * R]
                    const a1 = [Q[0] + uh[0] * R, Q[1] + uh[1] * R]
                    const h = ((ang / 2) * Math.PI) / 180
                    const bx = vh[0] * Math.cos(h) - vh[1] * Math.sin(h)
                    const bz = vh[0] * Math.sin(h) + vh[1] * Math.cos(h)
                    const odd = Math.abs(ang - 90) > 0.5 && Math.abs(ang - 270) > 0.5
                    const on = selC === i
                    const lab = [Q[0] - bx * (T * sc + 16), Q[1] - bz * (T * sc + 16)]
                    return (
                        <g key={"c" + i}>
                            <path d={"M" + a0[0].toFixed(1) + " " + a0[1].toFixed(1) + "A" + R + " " + R + " 0 " + (ang > 180 ? 1 : 0) + " 1 " + a1[0].toFixed(1) + " " + a1[1].toFixed(1)} className={"parc" + (odd ? " is-odd" : "")} />
                            <text x={Q[0] + bx * 44} y={Q[1] + bz * 44 + 4} textAnchor="middle" className={"pang" + (odd ? " is-odd" : "")}>{fnum(ang, dec) + "°"}</text>
                            <text x={lab[0]} y={lab[1] + 4} textAnchor="middle" className="pname">{cornerName(i)}</text>
                            <g className={"pc" + (on ? " is-on" : "")} tabIndex={0} role="button" aria-label={tg.corner + " " + cornerName(i) + ", " + fnum(ang, dec) + "°"} onPointerDown={(ev) => down(ev, { k: "corner", i, sel: { k: "corner", i } })} onKeyDown={(ev) => keyCorner(ev, i)}>
                                <circle cx={Q[0]} cy={Q[1]} r={touch ? 22 : 15} fill="transparent" />
                                <circle cx={Q[0]} cy={Q[1]} r={7} className="pc-dot" />
                            </g>
                        </g>
                    )
                })}
                {selW >= 0 && es[selW] && !live && (() => {
                    const e = es[selW]
                    const m = S([(e.a[0] + e.b[0]) / 2 + e.n[0] * 4, (e.a[1] + e.b[1]) / 2 + e.n[1] * 4])
                    const cx = m[0] + e.n[0] * 22
                    const cy = m[1] + e.n[1] * 22
                    return (
                        <g className="pplus" role="button" tabIndex={0} aria-label={tg.addCorner} onPointerDown={(ev) => { ev.stopPropagation(); addCornerOn(selW, 0.5) }} onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); addCornerOn(selW, 0.5) } }}>
                            <circle cx={cx} cy={cy} r={13} />
                            <path d={"M" + (cx - 5) + " " + cy + "h10M" + cx + " " + (cy - 5) + "v10"} />
                        </g>
                    )
                })()}
            </svg>
            <div className="ks-plan-tools" role="toolbar" aria-label={tg.canvasLabel}>
                <button type="button" className="ks-ib" aria-label={p.t.zout} title={p.t.zout} onClick={() => zoomAt(1 / 1.25, size.w / 2, size.h / 2)}><Ico n="zout" /></button>
                <button type="button" className="ks-ib" aria-label={tg.fit} title={tg.fit} onClick={() => setView({ z: 1, px: 0, py: 0 })}>
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
                </button>
                <button type="button" className="ks-ib" aria-label={p.t.zin} title={p.t.zin} onClick={() => zoomAt(1.25, size.w / 2, size.h / 2)}><Ico n="zin" /></button>
                <button type="button" className="ks-ib" aria-label={tg.magnet} title={tg.magnet} aria-pressed={magnet} onClick={() => setMagnet(!magnet)}><Ico n="magnet" /></button>
            </div>
            {liveErr ? <p className="ks-plan-err" role="alert">{liveErr}</p> : <p className="ks-plan-hint">{touch ? tg.hintTouch : tg.hintDrag}</p>}
        </div>
    )
}

// ---------------------------------------------------------------- viewport
interface VPProps {
    room: Room
    items: Item[]
    finish: Finish
    dims: boolean
    snapOn: boolean
    grid: boolean
    view: View
    selected: string | null
    bad: Record<string, boolean>
    zoomReq: { n: number; dir: number }
    t: any
    lang: Lang
    onSelect: (u: string | null) => void
    onLive: (it: Item) => void
    onCommit: (it: Item) => void
    onLocked: () => void
}
function Viewport(props: VPProps) {
    const host = React.useRef<HTMLDivElement>(null)
    const gizmo = React.useRef<HTMLDivElement>(null)
    const labs = React.useRef<(HTMLSpanElement | null)[]>([])
    const eng = React.useRef<any>(null)
    const pr = React.useRef(props)
    pr.current = props
    const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading")

    React.useEffect(() => {
        let dead = false
        let raf = 0
        let cleanup = () => {}
        loadThree()
            .then(({ T, OrbitControls, RoomEnvironment }) => {
                const el = host.current
                if (dead || !el) return
                let renderer: any
                try {
                    renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance" })
                } catch (e) {
                    setStatus("error")
                    return
                }
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
                renderer.outputColorSpace = T.SRGBColorSpace
                renderer.toneMapping = T.ACESFilmicToneMapping
                renderer.toneMappingExposure = 0.9
                renderer.shadowMap.enabled = true
                renderer.shadowMap.type = T.PCFSoftShadowMap
                renderer.domElement.style.display = "block"
                renderer.domElement.style.touchAction = "none"
                el.appendChild(renderer.domElement)
                const scene = new T.Scene()
                scene.background = new T.Color("#E7E3DA")
                const pmrem = new T.PMREMGenerator(renderer)
                scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.03).texture
                const hemi = new T.HemisphereLight("#fffaf0", "#b9ae9c", 0.45)
                scene.add(hemi)
                const sun = new T.DirectionalLight("#FFF1D8", 2.6)
                sun.castShadow = true
                sun.shadow.mapSize.set(2048, 2048)
                sun.shadow.bias = -0.0003
                sun.shadow.normalBias = 0.025
                sun.shadow.radius = 4
                scene.add(sun, sun.target)
                const fill = new T.DirectionalLight("#E8EEF5", 0.5)
                scene.add(fill)
                const camera = new T.PerspectiveCamera(40, 1, 0.05, 80)
                const controls = new OrbitControls(camera, renderer.domElement)
                controls.enableDamping = true
                controls.dampingFactor = 0.08
                controls.maxPolarAngle = Math.PI * 0.49
                controls.minDistance = 0.8
                controls.maxDistance = 18
                controls.screenSpacePanning = true
                const ray = new T.Raycaster()
                let touched = false
                controls.addEventListener("start", () => (touched = true))
                let root: any = null
                let groups: Record<string, any> = {}
                let anims: any[] = []
                let walls: any[] = []
                let M: any = null
                let mKey = ""
                let helper: any = null
                let tween: any = null
                const openSeen: Record<string, boolean> = {}
                const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
                let drag: any = null
                const apply = (a: any) => {
                    const v = a.cur * a.val
                    if (a.type === "ry") a.obj.rotation.y = v
                    else if (a.type === "rx") a.obj.rotation.x = v
                    else a.obj.position.z = a.base + v
                }
                const rebuild = () => {
                    const p = pr.current
                    const key = JSON.stringify(p.finish)
                    if (key !== mKey) {
                        disposeMats(M)
                        M = makeMats(T, p.finish)
                        mKey = key
                    }
                    if (root) {
                        scene.remove(root)
                        disposeTree(root)
                    }
                    const built = buildScene(T, { room: p.room, items: p.items, dims: p.dims }, M)
                    root = built.root
                    groups = built.groups
                    anims = built.anims
                    walls = built.walls
                    scene.add(root)
                    const W = p.room.W / 100
                    const D = p.room.D / 100
                    const sp = sunPos(p.room)
                    if (sp) sun.position.set(sp[0], sp[1], sp[2])
                    else sun.position.set(W * 0.8 + 1.5, 5, D + 2.5)
                    sun.target.position.set(W / 2, 0, D / 2)
                    fill.position.set(W / 2 - 2, 3, D + 3)
                    fill.target = sun.target
                    const S = Math.max(W, D) + 3
                    Object.assign(sun.shadow.camera, { left: -S, right: S, top: S, bottom: -S, near: 0.5, far: 25 })
                    sun.shadow.camera.updateProjectionMatrix()
                    const isOpen: Record<string, boolean> = {}
                    p.items.forEach((i) => (isOpen[i.uid] = !!i.open))
                    anims.forEach((a) => {
                        const target = isOpen[a.uid] ? 1 : 0
                        const start = openSeen[a.uid] === undefined ? target : openSeen[a.uid] ? 1 : 0
                        a.cur = reduced ? target : start
                        a.target = target
                        apply(a)
                    })
                    p.items.forEach((i) => (openSeen[i.uid] = !!i.open))
                    setSel()
                }
                const setSel = () => {
                    if (helper) {
                        scene.remove(helper)
                        helper.geometry.dispose()
                        helper = null
                    }
                    const sel = pr.current.selected
                    if (sel && groups[sel]) {
                        const box = new T.Box3().setFromObject(groups[sel])
                        helper = new T.Box3Helper(box, new T.Color(pr.current.bad[sel] ? "#C2412D" : "#6E8F3A"))
                        scene.add(helper)
                    }
                }
                const camFor = (v: View) => {
                    const p = pr.current
                    const W = p.room.W / 100
                    const D = p.room.D / 100
                    if (v === "top") return { pos: new T.Vector3(W / 2, (camera.aspect < 1 ? Math.max(W / camera.aspect, D) : Math.max(W, D)) * 1.5 + 1.6, D / 2 + 0.01), tgt: new T.Vector3(W / 2, 0, D / 2) }
                    if (v === "eye") return { pos: new T.Vector3(W / 2, 1.62, D - 0.3), tgt: new T.Vector3(W / 2, 1.15, 0) }
                    const tgt = new T.Vector3(W * 0.45, 0.85, D * 0.42)
                    const off = new T.Vector3(W + 1.6, 2.6, D + 2.4).sub(tgt).multiplyScalar(Math.max(1, Math.pow(1.35 / Math.max(0.3, camera.aspect), 0.75)))
                    return { pos: tgt.clone().add(off), tgt }
                }
                const setView = (v: View, instant: boolean) => {
                    controls.enableRotate = v !== "top"
                    const c = camFor(v)
                    if (instant || reduced) {
                        camera.position.copy(c.pos)
                        controls.target.copy(c.tgt)
                        controls.update()
                        tween = null
                        return
                    }
                    tween = { p0: camera.position.clone(), p1: c.pos, t0: controls.target.clone(), t1: c.tgt, s: performance.now(), dur: 850 }
                }
                const zoom = (dir: number) => {
                    const off = camera.position.clone().sub(controls.target)
                    off.setLength(Math.max(controls.minDistance, Math.min(controls.maxDistance, dir > 0 ? off.length() * 0.8 : off.length() * 1.25)))
                    const pos = controls.target.clone().add(off)
                    if (reduced) camera.position.copy(pos)
                    else tween = { p0: camera.position.clone(), p1: pos, t0: controls.target.clone(), t1: controls.target.clone(), s: performance.now(), dur: 380 }
                }
                const ndc = (cx: number, cy: number) => {
                    const rc = renderer.domElement.getBoundingClientRect()
                    return new T.Vector2(((cx - rc.left) / rc.width) * 2 - 1, -((cy - rc.top) / rc.height) * 2 + 1)
                }
                const pick = (cx: number, cy: number) => {
                    if (!root) return null
                    ray.setFromCamera(ndc(cx, cy), camera)
                    const hits = ray.intersectObjects(Object.keys(groups).map((k) => groups[k]), true)
                    for (const h of hits) {
                        let o = h.object
                        if (!o.visible) continue
                        while (o && !(o.userData && o.userData.uid)) o = o.parent
                        if (o) return o.userData.uid
                    }
                    return null
                }
                const floorHit = (cx: number, cy: number, y: number) => {
                    ray.setFromCamera(ndc(cx, cy), camera)
                    const out = new T.Vector3()
                    return ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -y), out) ? out : null
                }
                const begin = (e: PointerEvent, mode: "move" | "rot" | "lift") => {
                    const p = pr.current
                    const it = p.items.find((i) => i.uid === p.selected)
                    if (!it) return
                    if (it.lock) {
                        p.onLocked()
                        return
                    }
                    const plane = (it.y + it.h / 2) / 100
                    const hit = floorHit(e.clientX, e.clientY, plane)
                    drag = { it: { ...it }, cur: { ...it }, mode, plane, ox: hit ? hit.x * 100 - it.x : 0, oz: hit ? hit.z * 100 - it.z : 0, sx: e.clientX, sy: e.clientY }
                    controls.enabled = false
                    const mv = (ev: PointerEvent) => {
                        if (!drag) return
                        const q = pr.current
                        let n: Item = { ...drag.it }
                        if (drag.mode === "move") {
                            const h = floorHit(ev.clientX, ev.clientY, drag.plane)
                            if (!h) return
                            n.x = h.x * 100 - drag.ox
                            n.z = h.z * 100 - drag.oz
                            n = snap(n, q.items, q.room, q.snapOn && !ev.altKey, q.grid)
                        } else if (drag.mode === "rot") {
                            const raw = drag.it.rot + (ev.clientX - drag.sx) * 0.6
                            n.rot = norm(ev.shiftKey ? raw : Math.round(raw / 15) * 15)
                            const c = clampIn(n, q.room)
                            n.x = c.x
                            n.z = c.z
                        } else {
                            n.y = Math.max(0, Math.min(q.room.H - n.h, Math.round(drag.it.y - (ev.clientY - drag.sy) * 0.5)))
                        }
                        drag.cur = n
                        const g = groups[n.uid]
                        if (g) {
                            g.position.set(n.x / 100, n.y / 100, n.z / 100)
                            g.rotation.y = (n.rot * Math.PI) / 180
                        }
                        q.onLive(n)
                    }
                    const up = () => {
                        window.removeEventListener("pointermove", mv)
                        window.removeEventListener("pointerup", up)
                        controls.enabled = true
                        if (drag) {
                            const a = drag.it
                            const c = drag.cur
                            if (a.x !== c.x || a.z !== c.z || a.rot !== c.rot || a.y !== c.y) pr.current.onCommit(c)
                        }
                        drag = null
                    }
                    window.addEventListener("pointermove", mv)
                    window.addEventListener("pointerup", up)
                }
                let down: { x: number; y: number; uid: string | null } | null = null
                const onDown = (e: PointerEvent) => {
                    const u = pick(e.clientX, e.clientY)
                    down = { x: e.clientX, y: e.clientY, uid: u }
                    if (u && u === pr.current.selected && e.button === 0) begin(e, "move")
                }
                const onUp = (e: PointerEvent) => {
                    if (!down) return
                    const dx = Math.abs(e.clientX - down.x) + Math.abs(e.clientY - down.y)
                    const u = down.uid
                    down = null
                    if (dx > 6) return
                    pr.current.onSelect(u)
                }
                renderer.domElement.addEventListener("pointerdown", onDown)
                renderer.domElement.addEventListener("pointerup", onUp)
                const resize = () => {
                    const w = el.clientWidth || 800
                    const h = el.clientHeight || 500
                    renderer.setSize(w, h, false)
                    renderer.domElement.style.width = "100%"
                    renderer.domElement.style.height = "100%"
                    camera.aspect = w / h
                    camera.updateProjectionMatrix()
                    if (!touched && eng.current) eng.current.setView(pr.current.view, true)
                }
                const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null
                if (ro) ro.observe(el)
                resize()
                const v3 = new T.Vector3()
                const place = (node: HTMLElement | null, x: number, y: number, z: number, show: boolean) => {
                    if (!node) return
                    if (!show) {
                        node.style.opacity = "0"
                        node.style.visibility = "hidden"
                        return
                    }
                    v3.set(x, y, z).project(camera)
                    if (v3.z > 1) {
                        node.style.opacity = "0"
                        node.style.visibility = "hidden"
                        return
                    }
                    node.style.visibility = "visible"
                    node.style.opacity = "1"
                    node.style.transform = "translate(" + (((v3.x + 1) / 2) * el.clientWidth).toFixed(1) + "px," + (((1 - v3.y) / 2) * el.clientHeight).toFixed(1) + "px) translate(-50%,-50%)"
                }
                const loop = (now: number) => {
                    raf = requestAnimationFrame(loop)
                    if (tween) {
                        const k = Math.min(1, (now - tween.s) / tween.dur)
                        const e = 1 - Math.pow(1 - k, 3)
                        camera.position.lerpVectors(tween.p0, tween.p1, e)
                        controls.target.lerpVectors(tween.t0, tween.t1, e)
                        if (k >= 1) tween = null
                    }
                    anims.forEach((a) => {
                        if (Math.abs(a.cur - a.target) > 0.001) {
                            a.cur += (a.target - a.cur) * 0.14
                            apply(a)
                        }
                    })
                    controls.update()
                    walls.forEach((wg) => {
                        const u = wg.userData
                        const vx = camera.position.x - u.c[0]
                        const vz = camera.position.z - u.c[1]
                        wg.visible = vx * u.n[0] + vz * u.n[1] > -0.05
                    })
                    const p = pr.current
                    const sel = p.selected && groups[p.selected]
                    if (helper && sel) {
                        helper.box.setFromObject(sel)
                        helper.material.color.set(p.bad[p.selected as string] ? "#C2412D" : "#6E8F3A")
                    }
                    const W = p.room.W / 100
                    const D = p.room.D / 100
                    if (sel) {
                        const bb = new T.Box3().setFromObject(sel)
                        const c = bb.getCenter(new T.Vector3())
                        place(gizmo.current, c.x, bb.max.y + 0.1, c.z, true)
                        const it = p.items.find((i) => i.uid === p.selected)
                        if (labs.current[2] && it) labs.current[2].textContent = it.w + " × " + it.d + " cm"
                        place(labs.current[2], c.x, bb.min.y + 0.03, c.z, p.dims)
                    } else {
                        place(gizmo.current, 0, 0, 0, false)
                        place(labs.current[2], 0, 0, 0, false)
                    }
                    place(labs.current[0], W / 2, 0.02, D + 0.02, p.dims)
                    place(labs.current[1], W + 0.02, 0.02, D / 2, p.dims)
                    renderer.render(scene, camera)
                }
                // Lets a save take a small picture of what the visitor sees in 3D (the HTML labels are not part of it).
                ;(renderer.domElement as any).__shot = () => {
                    try {
                        renderer.render(scene, camera)
                        const src = renderer.domElement
                        const W = 640
                        const H = 400
                        const c = document.createElement("canvas")
                        c.width = W
                        c.height = H
                        const g = c.getContext("2d")
                        if (!g || !src.width || !src.height) return null
                        const r = Math.max(W / src.width, H / src.height)
                        g.drawImage(src, (W - src.width * r) / 2, (H - src.height * r) / 2, src.width * r, src.height * r)
                        return c.toDataURL("image/jpeg", 0.74)
                    } catch (e) {
                        return null
                    }
                }
                rebuild()
                setView(pr.current.view, true)
                raf = requestAnimationFrame(loop)
                eng.current = { rebuild, setSel, setView, zoom, begin }
                setStatus("ready")
                cleanup = () => {
                    cancelAnimationFrame(raf)
                    if (ro) ro.disconnect()
                    renderer.domElement.removeEventListener("pointerdown", onDown)
                    renderer.domElement.removeEventListener("pointerup", onUp)
                    controls.dispose()
                    if (root) disposeTree(root)
                    disposeMats(M)
                    pmrem.dispose()
                    renderer.dispose()
                    if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement)
                    eng.current = null
                }
            })
            .catch(() => {
                if (!dead) setStatus("error")
            })
        return () => {
            dead = true
            cleanup()
        }
    }, [])

    React.useEffect(() => {
        if (eng.current) eng.current.rebuild()
    }, [props.room, props.items, props.finish, props.dims])
    React.useEffect(() => {
        if (eng.current) eng.current.setSel()
    }, [props.selected])
    React.useEffect(() => {
        if (eng.current) eng.current.setView(props.view, false)
    }, [props.view, props.room.W, props.room.D])
    React.useEffect(() => {
        if (eng.current && props.zoomReq.n > 0) eng.current.zoom(props.zoomReq.dir)
    }, [props.zoomReq.n])

    const t = props.t
    const fm = (cm: number) => (cm / 100).toFixed(2).replace(".", props.lang === "fr" ? "," : ".") + " m"
    const sel = props.items.find((i) => i.uid === props.selected)
    const k = sel ? kindOf(sel.t) : "base"
    const handle = (mode: "move" | "rot" | "lift") => (e: React.PointerEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (eng.current) eng.current.begin(e.nativeEvent, mode)
    }
    return (
        <div className="ks-vp" ref={host}>
            {status !== "ready" && (
                <div className="ks-status" role="status">
                    {status === "loading" ? <span className="ks-spin" aria-hidden="true" /> : null}
                    <p>{status === "loading" ? t.loading : t.error}</p>
                </div>
            )}
            <span className="ks-dim" ref={(n) => { labs.current[0] = n }}>{fm(props.room.W)}</span>
            <span className="ks-dim" ref={(n) => { labs.current[1] = n }}>{fm(props.room.D)}</span>
            <span className="ks-dim ks-dim-s" ref={(n) => { labs.current[2] = n }} />
            <div className="ks-gizmo" ref={gizmo} style={{ opacity: 0, visibility: "hidden" }}>
                <button type="button" className="ks-g ks-g-move" aria-label={t.move} title={t.move} onPointerDown={handle("move")}><Ico n="move" s={18} /></button>
                <button type="button" className="ks-g ks-g-rot" aria-label={t.rotH} title={t.rotH} onPointerDown={handle("rot")}><Ico n="rotate" s={16} /></button>
                {(k === "wall" || k === "deco" || k === "ceil") && (
                    <button type="button" className="ks-g ks-g-lift" aria-label={t.liftH} title={t.liftH} onPointerDown={handle("lift")}><Ico n="lift2" s={16} /></button>
                )}
            </div>
        </div>
    )
}

// ---------------------------------------------------------------- styles
const css = [
    '@view-transition{navigation:auto}',
    '::view-transition-old(root){animation:.22s ease-out both mosa-vt-out}',
    '::view-transition-new(root){animation:.42s cubic-bezier(.23,1,.32,1) both mosa-vt-in}',
    '@keyframes mosa-vt-out{to{opacity:0}}',
    '@keyframes mosa-vt-in{from{opacity:0}}',
    '@media (prefers-reduced-motion:reduce){::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none !important}}',
    '.ks{--stone:#F0F0F7;--paper:#F7F7FB;--mist:#E2E2EB;--olive:#2E3BFF;--olive2:#2E3BFF;--ink:#111219;--muted:#6F707D;--sage:#8FA0FF;--line:rgba(17,18,25,.12);--e:cubic-bezier(.23,1,.32,1);position:relative;width:100%;height:calc(100vh - var(--site-bar-h));height:calc(100dvh - var(--site-bar-h));margin-top:var(--site-bar-h);min-height:600px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr);background:var(--paper);color:var(--ink);font-family:"Inter",system-ui,sans-serif;-webkit-font-smoothing:antialiased;container-type:inline-size;overflow:hidden}',
    '.ks *{box-sizing:border-box}',
    '.ks button{font-family:inherit}',
    '.ks button:focus-visible,.ks a:focus-visible,.ks input:focus-visible,.ks select:focus-visible{outline:2px solid var(--olive);outline-offset:2px}',
    '.ks-top{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:16px;padding:10px 16px;background:#fff;border-bottom:1px solid var(--line)}',
    '.ks-brand{display:flex;align-items:center;gap:12px;min-width:0;color:inherit;text-decoration:none}',
    '.ks-mark{width:28px;height:34px;border-radius:999px 999px 3px 3px;background:#111219;flex:0 0 auto;position:relative}',
    '.ks-mark::after{content:"";position:absolute;left:7px;right:7px;bottom:0;height:16px;border-radius:999px 999px 0 0;background:#fff;opacity:.9}',
    '.ks-brand b{font-size:17px;font-weight:500;letter-spacing:-.02em;white-space:nowrap}',
    '.ks-brand small{display:flex;align-items:center;gap:4px;font-size:12px;color:var(--muted);margin-top:2px;transition:color .2s var(--e)}',
    '@media (hover:hover){.ks-brand:hover small{color:var(--olive)}}',
    '.ks-steps{display:inline-flex;padding:4px;gap:2px;border-radius:8px;background:var(--stone);box-shadow:inset 0 0 0 1px var(--line)}',
    '.ks-step{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:0;border-radius:6px;background:transparent;color:var(--ink);font-size:14px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e)}',
    '.ks-step[aria-current=step]{background:#111219;color:#fff;box-shadow:0 6px 14px -8px rgba(17,18,25,.6)}',
    '.ks-step:active{transform:scale(.97)}',
    '@media (hover:hover){.ks-step:not([aria-current=step]):hover{background:rgba(46,59,255,.08)}}',
    '.ks-tools{display:flex;justify-content:flex-end;align-items:center;gap:2px}',
    '.ks-ib{width:40px;height:40px;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:8px;background:transparent;color:var(--ink);cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e),opacity .2s}',
    '.ks-ib:active{transform:scale(.94)}',
    '.ks-ib:disabled{opacity:.3;cursor:default}',
    '@media (hover:hover){.ks-ib:not(:disabled):hover{background:var(--stone)}}',
    '.ks-ib[aria-pressed=true]{background:#111219;color:#fff}',
    '.ks-sep{width:1px;height:22px;background:var(--line);margin:0 4px}',
    '.ks-lang{display:inline-flex;gap:2px;padding:3px;margin-left:6px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line)}',
    '.ks-lang button{min-width:38px;height:32px;border:0;border-radius:999px;background:transparent;color:var(--muted);font-size:12px;font-weight:500;letter-spacing:.06em;cursor:pointer}',
    '.ks-lang button[aria-pressed=true]{background:var(--ink);color:#fff}',
    '.ks-sub{display:flex;align-items:center;gap:8px;padding:10px 16px;background:var(--paper);border-bottom:1px solid var(--line);min-height:60px}',
    '.ks-cats{display:flex;gap:6px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none}',
    '.ks-cats::-webkit-scrollbar{display:none}',
    '.ks-cat{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 13px;border:0;border-radius:6px;background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font-size:14px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background-color .2s var(--e),color .2s var(--e),box-shadow .2s var(--e),transform .14s var(--e)}',
    '.ks-cat[aria-pressed=true]{background:#111219;color:#fff;box-shadow:none}',
    '.ks-cat:active{transform:scale(.97)}',
    '@media (hover:hover){.ks-cat[aria-pressed=false]:hover{box-shadow:inset 0 0 0 1px rgba(17,18,25,.4)}}',
    '.ks-hint{flex:1;margin:0;font-size:14px;color:var(--muted)}',
    '.ks-go{display:inline-flex;align-items:center;gap:10px;height:42px;padding:0 18px;border:0;border-radius:6px;background:#111219;color:#fff;font-size:14px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.ks-go:active{transform:scale(.97)}',
    '@media (hover:hover){.ks-go:hover{background:var(--olive2)}}',
    '.ks-main{position:relative;display:grid;grid-template-columns:350px minmax(0,1fr);min-height:0;min-width:0}','.ks-top,.ks-sub{min-width:0}','.ks-pb>*{min-width:0}','.ks-row>span:nth-child(2){min-width:0}',
    '.ks-main[data-panel=closed]{grid-template-columns:0 minmax(0,1fr)}',
    '.ks-panel{position:relative;display:flex;flex-direction:column;min-height:0;background:#fff;border-right:1px solid var(--line);overflow:hidden}',
    '.ks-ph{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line);min-height:52px}',
    '.ks-ph b{text-align:center;font-size:14px;font-weight:500}',
    '.ks-tb{display:inline-flex;align-items:center;gap:4px;height:34px;padding:0 8px;border:0;border-radius:6px;background:transparent;color:var(--ink);font-size:13px;cursor:pointer}',
    '@media (hover:hover){.ks-tb:hover{background:var(--stone)}}',
    '.ks-tb[disabled]{visibility:hidden}',
    '.ks-pb{flex:1;min-height:0;overflow-y:auto;padding:14px 14px 28px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}',
    '.ks-searchw{position:relative;display:flex;align-items:center}',
    '.ks-searchw svg{position:absolute;left:12px;color:var(--muted)}',
    '.ks-search{width:100%;height:42px;padding:0 12px 0 38px;border:0;border-radius:8px;background:var(--stone);color:var(--ink);font:400 14px/1 "Inter",system-ui,sans-serif}',
    '.ks-search:focus{outline:none;background:#fff;box-shadow:inset 0 0 0 1.5px var(--olive)}',
    '.ks-kinds{display:flex;flex-wrap:wrap;gap:6px}',
    '.ks-kind{height:34px;padding:0 12px;border:0;border-radius:6px;background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font-size:13px;cursor:pointer;transition:background-color .2s var(--e),color .2s var(--e)}',
    '.ks-kind[aria-pressed=true]{background:#111219;color:#fff;box-shadow:none}',
    '.ks-row{display:grid;grid-template-columns:48px minmax(0,1fr) 20px;align-items:center;gap:12px;width:100%;min-height:66px;padding:9px 12px;border:0;border-radius:8px;background:#fff;color:var(--ink);box-shadow:0 0 0 1px var(--line),0 6px 14px -12px rgba(17,18,25,.4);text-align:left;font-size:14px;cursor:pointer;transition:box-shadow .2s var(--e),transform .14s var(--e)}',
    '.ks-row:active{transform:scale(.99)}',
    '@media (hover:hover){.ks-row:hover{box-shadow:0 0 0 1px rgba(46,59,255,.55),0 10px 22px -14px rgba(17,18,25,.5)}}',
    '.ks-row .ic{width:48px;height:48px;border-radius:6px;background:var(--stone);display:flex;align-items:center;justify-content:center;color:var(--olive)}',
    '.ks-row small{display:block;font-size:12px;color:var(--muted);margin-top:3px}',
    '.ks-w{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px 14px;border-radius:8px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}',
    '.ks-w b{font-size:15px;font-weight:500}',
    '.ks-w small{display:block;font-size:12px;color:var(--muted);margin-top:3px}',
    '.ks-add{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 12px;border:0;border-radius:6px;background:#111219;color:#fff;font-size:13px;font-weight:500;cursor:pointer;transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.ks-add:active{transform:scale(.96)}',
    '@media (hover:hover){.ks-add:hover{background:var(--olive2)}}',
    '.ks-h{margin:0;font-size:21px;font-weight:500;letter-spacing:-.02em;line-height:1.2}',
    '.ks-p{margin:0;font-size:14px;line-height:1.6;color:var(--muted)}',
    '.ks-label{margin:10px 0 2px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}',
    '.ks-preset{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:center;width:100%;padding:12px;border:0;border-radius:8px;background:#fff;box-shadow:0 0 0 1px var(--line);text-align:left;cursor:pointer;transition:box-shadow .2s var(--e),transform .14s var(--e)}',
    '.ks-preset[aria-pressed=true]{box-shadow:0 0 0 2px var(--olive)}',
    '.ks-preset:active{transform:scale(.99)}',
    '.ks-board{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:3px;height:72px;border-radius:6px;overflow:hidden}',
    '.ks-board i{display:block}',
    '.ks-board i:first-child{grid-row:1/3}',
    '.ks-preset b{display:block;font-size:15px;font-weight:500}',
    '.ks-preset small{display:block;font-size:12px;color:var(--muted);margin-top:4px;line-height:1.45}',
    '.ks-sw{display:flex;flex-wrap:wrap;gap:6px}',
    '.ks-swb{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 12px 0 6px;border:0;border-radius:999px;background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px var(--line);font-size:13px;cursor:pointer;transition:box-shadow .2s var(--e),transform .14s var(--e)}',
    '.ks-swb.t{padding-left:12px}',
    '.ks-swb:active{transform:scale(.96)}',
    '.ks-swb i{width:24px;height:24px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}',
    '.ks-swb[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--olive)}',
    '.ks-num{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto auto;align-items:center;border-radius:8px;box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;background:#fff}',
    '.ks-num button{height:40px;min-width:38px;border:0;background:var(--stone);font-size:13px;font-weight:500;cursor:pointer;color:var(--ink);transition:background-color .15s}',
    '.ks-num button:active{background:var(--mist)}',
    '.ks-num input{width:100%;height:40px;border:0;text-align:center;font:500 15px/1 "Inter",system-ui,sans-serif;color:var(--ink);background:transparent;font-variant-numeric:tabular-nums}',
    '.ks-num input:focus{outline:none;background:var(--paper)}',
    '.ks-field{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:500}',
    '.ks-field>span{display:flex;justify-content:space-between;gap:8px}',
    '.ks-field>span em{font-style:normal;color:var(--muted);font-weight:400;font-variant-numeric:tabular-nums}',
    '.ks-rots{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}',
    '.ks-rots button{height:38px;border:0;border-radius:6px;background:var(--stone);color:var(--ink);font-size:13px;font-weight:500;cursor:pointer;font-variant-numeric:tabular-nums}',
    '.ks-rots button:active{transform:scale(.96)}',
    '.ks-start{display:grid;grid-template-columns:1fr 1fr;gap:8px}',
    '.ks-check{display:flex;align-items:center;gap:10px;font-size:14px;cursor:pointer;min-height:40px}',
    '.ks-check input{width:18px;height:18px;accent-color:#2E3BFF}',
    '.ks-primary{display:inline-flex;align-items:center;justify-content:space-between;gap:10px;height:48px;padding:0 18px;margin-top:8px;border:0;border-radius:6px;background:#111219;color:#fff;font-size:15px;font-weight:500;cursor:pointer;text-decoration:none;transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.ks-primary:active{transform:scale(.98)}',
    '@media (hover:hover){.ks-primary:hover{background:var(--olive2)}}',
    '.ks-secondary{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:42px;padding:0 14px;border:0;border-radius:6px;background:#fff;color:var(--olive);box-shadow:inset 0 0 0 1.5px var(--olive);font-size:14px;font-weight:500;cursor:pointer;text-align:left;transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.ks-secondary:active{transform:scale(.98)}',
    '@media (hover:hover){.ks-secondary:hover{background:rgba(46,59,255,.06)}}',
    '.ks-sumrow{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid var(--line);font-size:14px}',
    '.ks-sumrow span{color:var(--muted)}',
    '.ks-sumrow b{font-weight:500;text-align:right}',
    '.ks-sumrun{padding:12px 14px;border-radius:8px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}',
    '.ks-sumrun ul{margin:0;padding-left:18px}',
    '.ks-sumrun li{font-size:14px;line-height:1.55}',
    '.ks-input{width:100%;height:44px;padding:0 12px;border:0;border-radius:6px;background:var(--stone);color:var(--ink);font:400 15px/1.4 "Inter",system-ui,sans-serif}',
    'textarea.ks-input{height:84px;padding:10px 12px;resize:vertical}',
    '.ks-input:focus{outline:none;box-shadow:inset 0 0 0 1.5px var(--olive);background:#fff}',
    '.ks-range{width:100%;accent-color:#2E3BFF}',
    '.ks-warn{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:8px;background:#F6E3DD;color:#8A3B2B;font-size:13px}',
    '.ks-vpw{position:relative;min-width:0;min-height:0}',
    '.ks-vp{position:absolute;inset:0;overflow:hidden;background:#E7E3DA}',
    '.ks-vp canvas{cursor:grab}',
    '.ks-vp canvas:active{cursor:grabbing}',
    '.ks-status{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;color:var(--muted);font-size:15px}',
    '.ks-status p{margin:0;max-width:320px;line-height:1.5}',
    '.ks-spin{width:28px;height:28px;border-radius:50%;border:2px solid rgba(17,18,25,.15);border-top-color:var(--olive);animation:ks-spin .9s linear infinite}',
    '@keyframes ks-spin{to{transform:rotate(360deg)}}',
    '.ks-dim{position:absolute;left:0;top:0;z-index:3;padding:4px 9px;border-radius:999px;background:var(--ink);color:#fff;font-size:12px;font-weight:500;font-variant-numeric:tabular-nums;pointer-events:none;opacity:0;transition:opacity .25s var(--e);white-space:nowrap}',
    '.ks-dim-s{background:#111219}',
    '.ks-gizmo{position:absolute;left:0;top:0;z-index:4;width:96px;height:96px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.95),0 0 0 1px rgba(17,18,25,.08);pointer-events:none;transition:opacity .2s var(--e)}',
    '.ks-g{position:absolute;display:flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:#fff;color:var(--ink);pointer-events:auto;touch-action:none;box-shadow:0 4px 12px -4px rgba(17,18,25,.45);transition:transform .14s var(--e),background-color .2s var(--e)}',
    '.ks-g-move{left:50%;top:50%;width:42px;height:42px;transform:translate(-50%,-50%);cursor:grab}',
    '.ks-g-move:active{cursor:grabbing;transform:translate(-50%,-50%) scale(.94)}',
    '.ks-g-rot{right:-16px;top:50%;width:32px;height:32px;transform:translateY(-50%);cursor:ew-resize}',
    '.ks-g-rot:active{transform:translateY(-50%) scale(.92)}',
    '.ks-g-lift{left:50%;top:-16px;width:32px;height:32px;transform:translateX(-50%);cursor:ns-resize}',
    '.ks-g-lift:active{transform:translateX(-50%) scale(.92)}',
    '@media (hover:hover){.ks-g:hover{background:var(--sage)}}',
    '.ks-rail{position:absolute;right:14px;top:50%;z-index:5;transform:translateY(-50%);display:flex;flex-direction:column;gap:3px;padding:6px;border-radius:10px;background:#fff;box-shadow:0 10px 30px -16px rgba(17,18,25,.5),0 0 0 1px var(--line)}',
    '.ks-rail .ks-ib{width:40px;height:40px}',
    '.ks-rail .t2{font-size:13px;font-weight:600}',
    '.ks-rail hr{width:24px;height:1px;border:0;margin:3px auto;background:var(--line)}',
    '.ks-bar{position:absolute;left:50%;bottom:16px;z-index:6;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:8px 8px 8px 16px;border-radius:10px;background:#fff;box-shadow:0 16px 40px -20px rgba(17,18,25,.55),0 0 0 1px var(--line);max-width:calc(100% - 150px)}',
    '.ks[data-motion=on] .ks-bar{animation:ks-up .32s var(--e) backwards}',
    '@keyframes ks-up{from{opacity:0;translate:0 12px}to{opacity:1;translate:0 0}}',
    '.ks-bar-t{display:flex;flex-direction:column;gap:2px;padding-right:12px;margin-right:4px;border-right:1px solid var(--line);min-width:0}',
    '.ks-bar-t b{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:200px}',
    '.ks-bar-t small{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.ks-bar-t small.bad{color:#B23A26}',
    '.ks-act{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:58px;height:54px;padding:6px 4px 4px;border:0;border-radius:8px;background:transparent;color:var(--ink);font-size:11px;cursor:pointer;transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.ks-act:active{transform:scale(.95)}',
    '@media (hover:hover){.ks-act:hover{background:var(--stone)}}',
    '.ks-act[aria-pressed=true]{background:var(--sage)}',
    '.ks-act[data-danger]{color:#8A3B2B}',
    '.ks-fab{position:absolute;right:16px;bottom:16px;z-index:6;display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 18px;border:0;border-radius:8px;background:#111219;color:#fff;font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 12px 28px -14px rgba(17,18,25,.7);transition:background-color .2s var(--e),transform .14s var(--e)}',
    '.ks-fab:active{transform:scale(.97)}',
    '@media (hover:hover){.ks-fab:hover{background:var(--olive2)}}',
    '.ks-reopen{position:absolute;left:14px;top:14px;z-index:6;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:0;border-radius:8px;background:#fff;color:var(--ink);font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 8px 20px -12px rgba(17,18,25,.5),0 0 0 1px var(--line)}',
    '.ks-empty{position:absolute;left:14px;top:14px;z-index:6;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;border:0;border-radius:8px;background:#fff;color:var(--ink);font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 8px 20px -12px rgba(17,18,25,.5),0 0 0 1px var(--line);transition:background-color .2s var(--e),color .2s var(--e),transform .14s var(--e),opacity .2s}',
    '.ks-empty:active{transform:scale(.97)}',
    '.ks-empty:disabled{opacity:.45;cursor:default;transform:none}',
    '@media (hover:hover){.ks-empty:not(:disabled):hover{background:#F6E9E4;color:#8A3B2B}}',
    '.ks-main[data-panel=closed] .ks-empty{top:62px}',
    '.ks-toast{position:absolute;left:50%;top:14px;z-index:8;transform:translateX(-50%);display:flex;align-items:center;gap:14px;padding:10px 12px 10px 16px;border-radius:8px;background:var(--ink);color:#fff;font-size:14px;box-shadow:0 14px 30px -16px rgba(0,0,0,.6);max-width:calc(100% - 120px)}',
    '.ks[data-motion=on] .ks-toast{animation:ks-down .3s var(--e) backwards}',
    '@keyframes ks-down{from{opacity:0;translate:0 -10px}to{opacity:1;translate:0 0}}',
    '.ks-pop{position:absolute;right:16px;top:62px;z-index:9;width:min(360px,calc(100% - 32px));padding:18px;border-radius:10px;background:#fff;box-shadow:0 20px 50px -20px rgba(17,18,25,.55),0 0 0 1px var(--line);display:flex;flex-direction:column;gap:10px}',
    '.ks[data-motion=on] .ks-pop{animation:ks-down .25s var(--e) backwards}',
    '.ks-pop ol{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.5;color:var(--muted)}',
    '.ks[data-motion=on] .ks-pb>*{animation:ks-in .4s var(--e) backwards}',
    '.ks[data-motion=on] .ks-pb>*:nth-child(2){animation-delay:.03s}',
    '.ks[data-motion=on] .ks-pb>*:nth-child(3){animation-delay:.06s}',
    '.ks[data-motion=on] .ks-pb>*:nth-child(4){animation-delay:.09s}',
    '.ks[data-motion=on] .ks-pb>*:nth-child(n+5){animation-delay:.12s}',
    '@keyframes ks-in{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}',
    '.ks-sheet-h{display:none}',
    '@container (max-width:1360px){.ks-step span{display:none}.ks-step{padding:0 12px}.ks-step[aria-current=step] span{display:inline}.ks-go span{display:none}.ks-go{padding:0 12px}.ks-tools .ks-hide{display:none}}',
    '@container (max-width:960px){.ks-main{grid-template-columns:310px minmax(0,1fr)}.ks-bar-t b{max-width:120px}.ks-act{min-width:48px;height:44px;justify-content:center}.ks-act span{display:none}.ks-tools .ks-hide{display:none}}',
    '@container (max-width:760px){',
    '.ks-top{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"brand tools" "steps steps";padding:8px 10px;row-gap:8px}',
    '.ks-brand{grid-area:brand;min-width:0}.ks-brand b{font-size:15px}.ks-tools{grid-area:tools}.ks-steps{grid-area:steps;display:flex;justify-self:stretch;min-width:0;overflow-x:auto;scrollbar-width:none}',
    '.ks-steps::-webkit-scrollbar{display:none}',
    '.ks-step{flex:1 0 auto;justify-content:center;padding:0 10px}',
    '.ks-step[aria-current=step] span{display:inline}',
    '.ks-tools .ks-ib{width:36px;height:36px}',
    '.ks-lang,.ks-sep{display:none}',
    '.ks-sub{padding:8px 10px;min-height:54px}',
    '.ks-go span{display:none}',
    '.ks-go{padding:0 12px}',
    '.ks-cat:not([aria-pressed=true]){font-size:0;gap:0;padding:0 11px}',
    '.ks-cats{gap:4px}',
    '.ks-main,.ks-main[data-panel=closed]{grid-template-columns:minmax(0,1fr)}',
    '.ks-panel{position:absolute;left:0;right:0;bottom:0;z-index:7;height:58%;max-height:calc(100% - 56px);border-right:0;border-radius:14px 14px 0 0;box-shadow:0 -14px 40px -20px rgba(17,18,25,.5);transition:transform .45s var(--e)}',
    '.ks-main[data-panel=closed] .ks-panel{transform:translateY(calc(100% - 52px))}',
    '.ks-sheet-h{display:flex;justify-content:center;padding:8px 0 0;border:0;background:transparent;width:100%;cursor:pointer}',
    '.ks-sheet-h i{display:block;width:40px;height:4px;border-radius:4px;background:rgba(17,18,25,.2)}',
    '.ks-reopen,.ks-fab{display:none}',
    '.ks-rail{top:10px;transform:none;right:8px;padding:4px}',
    '.ks-empty,.ks-main[data-panel=closed] .ks-empty{top:10px;left:8px;height:36px;padding:0 12px;font-size:13px}',
    '.ks-rail .ks-ib{width:36px;height:36px}',
    '.ks-bar{bottom:calc(56% + 10px);max-width:calc(100% - 20px);padding:6px}',
    '.ks-main[data-panel=closed] .ks-bar{bottom:64px}',
    '.ks-bar-t{display:none}',
    '.ks-toast{top:8px;max-width:calc(100% - 70px)}',
    '}',
    '.ks-total{display:inline-flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:1px;height:42px;padding:0 14px;border:0;border-radius:6px;background:#fff;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink);cursor:pointer;white-space:nowrap;transition:box-shadow .2s var(--e),transform .14s var(--e)}',
    '.ks-total:active{transform:scale(.97)}',
    '@media (hover:hover){.ks-total:hover{box-shadow:inset 0 0 0 1px rgba(46,59,255,.6)}}',
    '.ks-total small{font-size:11px;color:var(--muted);letter-spacing:.03em}',
    '.ks-total b{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}',
    '.ks[data-motion=on] .ks-total b{animation:ks-in .35s var(--e) backwards}',
    '.ks-op{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:8px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}',
    '.ks-op-h{display:flex;justify-content:space-between;align-items:center;gap:8px}',
    '.ks-op-h b{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:500}',
    '.ks-shape{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 8px;min-height:84px}',
    '.ks-shape[aria-pressed=true]{background:#111219;color:#fff;box-shadow:none}',
    '.ks-shape svg{width:46px;height:34px}',
    '.ks-price{border-radius:8px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);padding:2px 14px}',
    '.ks-price .ks-sumrow:last-child{border-bottom:0}',
    '.ks-price .tot b{font-size:18px;font-weight:600;color:var(--olive)}',
    '.ks-pr{color:var(--olive);font-weight:500}',
    '@container (max-width:760px){.ks-total small{display:none}.ks-total{padding:0 10px}}',
    '@media (prefers-reduced-motion:reduce){.ks *{animation:none!important;transition-duration:.01ms!important}}',
    '.ks-plan{position:absolute;inset:0;z-index:7;background:var(--paper);overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}',
    '.ks-plan svg{display:block;cursor:grab}',
    '.ks-plan svg:active{cursor:grabbing}',
    '.ks-plan .pf{fill:#F7F7FB;transition:fill .2s}',
    '.ks-plan[data-bad=true] .pf{fill:#F6E3DD}',
    '.ks-plan .pwb{fill:url(#ks-hatch);stroke:var(--ink);stroke-width:1.2;stroke-linejoin:round}',
    '.ks-plan[data-bad=true] .pwb{stroke:#B4442C}',
    '.ks-plan .pws{stroke:var(--olive);stroke-width:7;stroke-linecap:round;opacity:.55;pointer-events:none}',
    '.ks-plan .pw-hit{cursor:move}',
    '.ks-plan .pg{fill:rgba(46,59,255,.1);stroke:rgba(46,59,255,.35);stroke-width:1;pointer-events:none}',
    '.ks-plan .pg.is-bad{fill:rgba(180,68,44,.14);stroke:#B4442C}',
    '.ks-plan .pgap{fill:#F7F7FB;stroke:none}',
    '.ks-plan .pwin{stroke:#5E7FA0;stroke-width:1.6;fill:none}',
    '.ks-plan .pdoor{stroke:var(--ink);stroke-width:1.1;fill:none;stroke-dasharray:3 3}',
    '.ks-plan .pop{cursor:ew-resize}',
    '.ks-plan .pop.is-on .pgap{fill:var(--sage)}',
    '.ks-plan .pob{fill:#CFC9B8;stroke:var(--ink);stroke-width:1.2;cursor:move}',
    '.ks-plan .pob.is-rad{fill:#E2DED2}',
    '.ks-plan .pob.is-on{fill:var(--sage);stroke:var(--olive);stroke-width:2}',
    '.ks-plan .plab{cursor:pointer}',
    '.ks-plan .plab rect{fill:#fff;stroke:var(--line);stroke-width:1}',
    '.ks-plan .plab text{font:600 12px/1 "Inter",system-ui,sans-serif;fill:var(--ink);font-variant-numeric:tabular-nums}',
    '.ks-plan .plab.is-on rect{fill:var(--olive);stroke:var(--olive)}',
    '.ks-plan .plab.is-on text{fill:#fff}',
    '.ks-plan .parc{fill:none;stroke:rgba(17,18,25,.35);stroke-width:1.2}',
    '.ks-plan .parc.is-odd{stroke:var(--olive);stroke-width:1.6}',
    '.ks-plan .pang{font:500 11px/1 "Inter",system-ui,sans-serif;fill:var(--muted);font-variant-numeric:tabular-nums;pointer-events:none}',
    '.ks-plan .pang.is-odd{fill:var(--olive);font-weight:700}',
    '.ks-plan .pname{font:700 11px/1 "Inter",system-ui,sans-serif;fill:var(--muted);letter-spacing:.06em;pointer-events:none}',
    '.ks-plan .pc{cursor:move;outline:none}',
    '.ks-plan .pc-dot{fill:#fff;stroke:var(--ink);stroke-width:2;transition:r .15s,fill .15s}',
    '.ks-plan .pc:hover .pc-dot,.ks-plan .pc:focus-visible .pc-dot{fill:var(--sage)}',
    '.ks-plan .pc.is-on .pc-dot{fill:var(--olive);stroke:var(--olive)}',
    '.ks-plan .pplus{cursor:pointer;outline:none}',
    '.ks-plan .pplus circle{fill:var(--olive)}',
    '.ks-plan .pplus path{stroke:#fff;stroke-width:2;stroke-linecap:round}',
    '.ks-plan-tools{position:absolute;right:14px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:3px;padding:6px;border-radius:10px;background:#fff;box-shadow:0 10px 30px -16px rgba(17,18,25,.5),0 0 0 1px var(--line)}',
    '.ks-plan-hint,.ks-plan-err{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);margin:0;max-width:calc(100% - 40px);padding:9px 14px;border-radius:8px;font-size:13px;line-height:1.35;text-align:center;pointer-events:none}',
    '.ks-plan-hint{background:rgba(255,255,255,.92);color:var(--muted);box-shadow:0 0 0 1px var(--line)}',
    '.ks-plan-err{background:#B4442C;color:#fff}',
    '.ks-seg{position:absolute;left:14px;top:14px;z-index:9;display:flex;padding:3px;border-radius:9px;background:#fff;box-shadow:0 8px 24px -16px rgba(17,18,25,.5),0 0 0 1px var(--line)}',
    '.ks-seg button{height:34px;padding:0 14px;border:0;border-radius:7px;background:transparent;color:var(--ink);font-size:13px;font-weight:500;cursor:pointer;transition:background-color .15s,color .15s}',
    '.ks-seg button[aria-pressed=true]{background:#111219;color:#fff}',
    '.ks-main:has(.ks-seg) .ks-empty,.ks-main:has(.ks-seg) .ks-reopen{top:62px}',
    '.ks-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}',
    '.ks-stats span{display:flex;flex-direction:column;gap:3px;padding:10px 12px;border-radius:8px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line)}',
    '.ks-stats small{font-size:11px;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}',
    '.ks-stats b{font-size:17px;font-weight:600;font-variant-numeric:tabular-nums}',
    '.ks-list{display:flex;flex-direction:column;gap:4px}',
    '.ks-row{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;width:100%;padding:10px 12px;border:0;border-radius:8px;background:#fff;box-shadow:inset 0 0 0 1px var(--line);text-align:left;color:var(--ink);font-size:14px;font-weight:500;cursor:pointer;transition:box-shadow .15s,transform .15s}',
    '.ks-row:hover{box-shadow:inset 0 0 0 1px var(--olive)}',
    '.ks-row:active{transform:scale(.99)}',
    '.ks-row span{display:flex;flex-direction:column;gap:2px;font-variant-numeric:tabular-nums}',
    '.ks-row small{font-size:12px;font-weight:400;color:var(--muted)}',
    '.ks-tag{display:inline-grid;place-items:center;min-width:40px;height:26px;padding:0 6px;border-radius:6px;background:var(--stone);font-size:12px;font-weight:700;letter-spacing:.04em}',
    '.ks-tag-ob{min-width:18px;width:18px;height:18px;padding:0;background:#CFC9B8;box-shadow:inset 0 0 0 1.2px var(--ink)}',
    '.ks-chip{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px}',
    '.ks-chip b{font-variant-numeric:tabular-nums}',
    '.ks-danger{display:inline-flex;align-items:center;justify-content:center;gap:8px;color:#8A3B2B}',
    '.ks-small{font-size:12.5px}',
    '.ks-shapes{grid-template-columns:repeat(3,1fr)}',
    '.ks-ob{font-size:12.5px;min-height:44px}',
].join("\n")

// ---------------------------------------------------------------- app
interface Props {
    defaultLang?: Lang
    whatsappUrl?: string
    homeUrl?: string; spaceUrl?: string
    showPrices?: boolean
    priceFactor?: number
    currency?: string
    installPct?: number
    vatPct?: number
    startStep?: "room" | "fit"
    startShape?: "rect" | "square" | "L" | "U" | "angled"
    style?: React.CSSProperties
}
type Saved = { v: 2; room: Room; items: Item[]; finish: Finish; preset: string }
const DEFAULT_ROOM_0: Room = { W: 480, D: 380, H: 270, shape: "rect", cut: "fr", cutW: 160, cutD: 140, openings: [{ id: "w1", kind: "window", edge: 0, pos: 240, w: 120 }, { id: "d1", kind: "door", edge: 1, pos: 290, w: 90 }] }
const DEFAULT_ROOM: Room = toPoly(DEFAULT_ROOM_0)
type GeoSnap = { room: Room; items: Item[] }
const SAVE_KEY = "mosa-studio-pro"
const CUR_KEY = "mosa-studio-pro-current"
function shapeRoom(k: string): Room {
    if (!k || k === "rect") return DEFAULT_ROOM
    const pts = presetPts(k, 480, 380)
    const b = bbox(pts)
    return { ...DEFAULT_ROOM, pts, W: b.w, D: b.d, openings: fitOpenings(pts, DEFAULT_ROOM.openings).ops }
}

/**
 * Mosa Cucina — Studio 3D pro. Same planner as Studio 3D, plus a hybrid room editor: a 2D plan
 * with draggable corners and walls, exact lengths and angles typed in a panel, any polygon,
 * fixed obstacles, and a layout generator that reads that geometry. A full-screen kitchen planner: free placement with snapping,
 * rotation, height and size control, a large catalogue with search, finishes per item,
 * undo/redo, summary and WhatsApp contact.
 *
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */
export default function MosaKitchenStudioPro(props: Props) {
    const { defaultLang = "fr", whatsappUrl = "https://wa.me/212662585897", homeUrl = ROUTES.home, spaceUrl = ROUTES.space, showPrices = true, priceFactor = 1, currency = "DH", installPct = 8, vatPct = 20, startStep = "room", startShape = "rect", style } = props
    const initRoom = React.useMemo(() => shapeRoom(startShape), [])
    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const rootRef = React.useRef<HTMLDivElement>(null)
    const [motion, setMotion] = React.useState<"off" | "on">("off")
    const [lang, setLang] = React.useState<Lang>(defaultLang === "en" ? "en" : "fr")
    useSiteLang(setLang)
    const [step, setStep] = React.useState<Step>(startStep === "fit" ? "fit" : "room")
    const [cat, setCat] = React.useState<Cat>("store")
    const [kind, setKind] = React.useState<Kind>("base")
    const [q, setQ] = React.useState("")
    const [openType, setOpenType] = React.useState<string | null>(null)
    const [mode, setMode] = React.useState<"catalog" | "edit">("catalog")
    const [panel, setPanel] = React.useState(true)
    const [room, setRoom] = React.useState<Room>(initRoom)
    const [items, setItemsRaw] = React.useState<Item[]>(() => seed("L", initRoom))
    const [past, setPast] = React.useState<Item[][]>([])
    const [future, setFuture] = React.useState<Item[][]>([])
    const [geoPast, setGeoPast] = React.useState<GeoSnap[]>([])
    const [geoFuture, setGeoFuture] = React.useState<GeoSnap[]>([])
    const [geoSel, setGeoSel] = React.useState<GeoSel>(null)
    const [roomView, setRoomView] = React.useState<"2d" | "3d">("2d")
    const [preset, setPreset] = React.useState("noyer")
    const [designId, setDesignId] = React.useState<string | null>(null)
    const [finish, setFinish] = React.useState<Finish>(PRESETS[0].f)
    const [selected, setSelected] = React.useState<string | null>(null)
    const [live, setLive] = React.useState<Item | null>(null)
    const [view, setView] = React.useState<View>("persp")
    const [dims, setDims] = React.useState(false)
    const [snapOn, setSnapOn] = React.useState(true)
    const [grid, setGrid] = React.useState(false)
    const [zoomReq, setZoomReq] = React.useState({ n: 0, dir: 1 })
    const [tips, setTips] = React.useState(false)
    const [toast, setToast] = React.useState<{ msg: string; k: number } | null>(null)
    const [name, setName] = React.useState("")
    const [phone, setPhone] = React.useState("")
    const [city, setCity] = React.useState("Agadir")
    const [msg, setMsg] = React.useState("")
    const t = L[lang]
    const number = (whatsappUrl.match(/wa\.me\/(\d+)/) || [])[1] || "212662585897"
    const shown = live ? items.map((i) => (i.uid === live.uid ? live : i)) : items
    const bad = React.useMemo(() => {
        const b = overlaps(shown.concat(openingBoxes(room), obstacleBoxes(room)))
        shown.forEach((i) => {
            if (kindOf(i.t) !== "ceil" && outOfRoom(i, room)) b[i.uid] = true
        })
        return b
    }, [shown, room])
    const totals = React.useMemo(() => priceAll(items, finish, room, priceFactor, installPct, vatPct), [items, finish, room, priceFactor, installPct, vatPct])
    const money = (v: number) => (Math.round(v / 10) * 10).toLocaleString(lang === "fr" ? "fr-FR" : "en-US").replace(/[\u202f\u00a0]/g, " ") + " " + currency
    const itemPrice = (it: Item) => priceItem(it, finish, room, priceFactor)
    const fromPrice = (tk: string, w: number) => { const d = TYPES[tk]; return priceItem({ uid: "p", t: tk, w, h: d.h, d: d.d, x: 0, z: 0, rot: 0, y: 0 }, finish, room, priceFactor) }
    const sel = shown.find((i) => i.uid === selected) || null
    const fmt = (cm: number) => (cm / 100).toFixed(2).replace(".", lang === "fr" ? "," : ".")
    const tname = (k: string) => (TYPES[k] ? (lang === "fr" ? TYPES[k].fr : TYPES[k].en) : k)

    const commit = (next: Item[]) => {
        setPast((p) => p.slice(-49).concat([items]))
        setFuture([])
        setItemsRaw(next)
        setLive(null)
    }
    const undo = () => {
        if (!past.length) return
        setFuture((f) => [items].concat(f))
        setItemsRaw(past[past.length - 1])
        setPast(past.slice(0, -1))
    }
    const redo = () => {
        if (!future.length) return
        setPast((p) => p.concat([items]))
        setItemsRaw(future[0])
        setFuture(future.slice(1))
    }
    const patchSel = (patch: Partial<Item>, doSnap = false) => {
        if (!sel) return
        let n: Item = { ...sel, ...patch }
        if (doSnap) n = snap(n, items, room, snapOn, grid)
        else {
            const c = clampIn(n, room)
            n.x = c.x
            n.z = c.z
        }
        commit(items.map((i) => (i.uid === sel.uid ? n : i)))
    }

    // room geometry: its own history, so undo in the plan never touches the furniture edits
    const geoCommit = (nextRoom: Room, nextItems?: Item[]) => {
        setGeoPast((p) => p.slice(-49).concat([{ room, items }]))
        setGeoFuture([])
        setRoom(nextRoom)
        if (nextItems) setItemsRaw(nextItems)
    }
    const geoUndo = () => {
        if (!geoPast.length) return
        const prev = geoPast[geoPast.length - 1]
        setGeoFuture((f) => [{ room, items }].concat(f))
        setRoom(prev.room)
        setItemsRaw(prev.items)
        setGeoPast(geoPast.slice(0, -1))
        setGeoSel(null)
    }
    const geoRedo = () => {
        if (!geoFuture.length) return
        const nx = geoFuture[0]
        setGeoPast((p) => p.concat([{ room, items }]))
        setRoom(nx.room)
        setItemsRaw(nx.items)
        setGeoFuture(geoFuture.slice(1))
        setGeoSel(null)
    }
    const doUndo = () => (step === "room" ? geoUndo() : undo())
    const doRedo = () => (step === "room" ? geoRedo() : redo())
    // every change of corners goes through here: validate, move the origin back to 0, keep doors
    // and windows on their walls, carry obstacles and furniture along, then record one undo step
    const applyPts = (pts: Pt[], oldP?: Pt[]): boolean => {
        const c = checkPoly(pts)
        if (c.err) {
            say(t.g.err[c.err])
            return false
        }
        const b = bbox(pts)
        const dx = -b.x0
        const dz = -b.z0
        const P = pts.map((q) => [r1(q[0] + dx), r1(q[1] + dz)] as Pt)
        const old = oldP ? oldP.map((q) => [q[0] + dx, q[1] + dz] as Pt) : undefined
        const fo = fitOpenings(P, room.openings, old)
        if (fo.dropped) say(t.g.dropped)
        const obs = (room.obstacles || []).map((o) => ({ ...o, x: r1(o.x + dx), z: r1(o.z + dz) }))
        const next: Room = { ...room, shape: "poly", pts: P, W: r1(b.w), D: r1(b.d), openings: fo.ops, obstacles: obs }
        const its = items.map((i) => {
            const m = { ...i, x: i.x + dx, z: i.z + dz }
            return { ...m, ...clampIn(m, next) }
        })
        geoCommit(next, its)
        return true
    }
    const setOpening = (id: string, patch: Partial<Opening>) => {
        const es = edges(room)
        const ops = room.openings.map((o) => {
            if (o.id !== id) return o
            const n = { ...o, ...patch }
            const e = es[n.edge] || es[0]
            n.edge = e.i
            n.w = Math.max(40, Math.min(Math.round(n.w), Math.floor(e.len - 10)))
            n.pos = r1(Math.max(n.w / 2 + 5, Math.min(e.len - n.w / 2 - 5, n.pos)))
            const sp = opSpec(n)
            if (sp.y1 * 100 > room.H) {
                say(t.g.tooHigh)
                n.h = Math.max(30, Math.round(room.H - sp.y0 * 100))
            }
            return n
        })
        geoCommit({ ...room, openings: ops })
    }
    const addOpening = (kind: Opening["kind"], edge?: number) => {
        const es = edges(room)
        const w = kind === "window" ? 120 : kind === "door" ? 90 : 160
        const order = edge != null ? [es[edge]] : es.slice().sort((a, b) => b.len - a.len)
        for (const e of order) {
            if (!e || e.len < w + 20) continue
            for (let a = w / 2 + 10; a <= e.len - w / 2 - 10; a += 10) {
                const clash = room.openings.some((o) => o.edge === e.i && Math.abs(o.pos - a) < (o.w + w) / 2 + 10)
                if (clash) continue
                const o: Opening = { id: uid(), kind, edge: e.i, pos: r1(a), w }
                geoCommit({ ...room, openings: room.openings.concat([o]) })
                setGeoSel({ k: "op", i: e.i, id: o.id })
                return
            }
        }
        say(t.g.tooWide)
    }
    const setObstacle = (id: string, patch: Partial<Obstacle>) => {
        const obs = (room.obstacles || []).map((o) => {
            if (o.id !== id) return o
            const n = { ...o, ...patch }
            n.w = Math.max(5, Math.min(400, Math.round(n.w)))
            n.d = Math.max(5, Math.min(400, Math.round(n.d)))
            n.h = Math.max(0, Math.min(room.H, Math.round(n.h)))
            const c = clampIn({ uid: "", t: "obst", w: n.w, d: n.d, h: 1, x: n.x, z: n.z, rot: n.rot, y: 0 }, room)
            n.x = c.x
            n.z = c.z
            return n
        })
        geoCommit({ ...room, obstacles: obs })
    }
    const addObstacle = (kind: Obstacle["kind"]) => {
        const d = OB_DEF[kind]
        const P = roomPoly(room)
        const es = edges(room)
        let x = 0
        let z = 0
        let rot = 0
        if (kind === "radiator") {
            const e = es.slice().sort((a, b) => b.len - a.len)[0]
            rot = rotFor(e.n)
            x = e.a[0] + e.dir[0] * (e.len / 2) + e.n[0] * (d.d / 2 + 4)
            z = e.a[1] + e.dir[1] * (e.len / 2) + e.n[1] * (d.d / 2 + 4)
        } else {
            const c = centroid(P)
            const k = P.findIndex((_, i) => Math.abs(cornerAngle(P, i) - 90) < 1)
            const q = P[k >= 0 ? k : 0]
            const e = es[k >= 0 ? k : 0]
            rot = rotFor(e.n)
            x = q[0] + e.dir[0] * (d.w / 2) + e.n[0] * (d.d / 2)
            z = q[1] + e.dir[1] * (d.w / 2) + e.n[1] * (d.d / 2)
            if (!inside(room, x, z)) {
                x = c[0]
                z = c[1]
            }
        }
        const o: Obstacle = { id: uid(), kind, x: r1(x), z: r1(z), w: d.w, d: d.d, h: d.h, y: d.y, rot }
        geoCommit({ ...room, obstacles: (room.obstacles || []).concat([o]) })
        setGeoSel({ k: "ob", i: 0, id: o.id })
    }
    const removeOpening = (id: string) => {
        geoCommit({ ...room, openings: room.openings.filter((o) => o.id !== id) })
        setGeoSel(null)
    }
    const removeObstacle = (id: string) => {
        geoCommit({ ...room, obstacles: (room.obstacles || []).filter((o) => o.id !== id) })
        setGeoSel(null)
    }
    const usePreset = (k: string) => {
        const b = bbox(roomPoly(room))
        const P = presetPts(k, Math.max(240, Math.round(b.w)), Math.max(200, Math.round(b.d)))
        if (applyPts(P, roomPoly(room))) setGeoSel(null)
    }

    React.useLayoutEffect(() => {
        if (isCanvas) return
        try {
            const l = window.localStorage.getItem("mosa-lang")
            if (l === "fr" || l === "en") setLang(l)
            const qs = new URLSearchParams(window.location.search)
            const want = qs.get("design")
            const fresh = !!qs.get("new")
            // The old Studio 3D is gone: its unsaved draft and current design carry over here.
            let raw = fresh ? null : window.localStorage.getItem(SAVE_KEY) || window.localStorage.getItem("mosa-studio-v2")
            if (!want && !fresh) {
                const cur = window.localStorage.getItem(CUR_KEY) || window.localStorage.getItem("mosa-studio-current")
                if (cur) setDesignId(cur)
            }
            if (want) {
                try {
                    const ls = JSON.parse(window.localStorage.getItem("mosa-designs") || "[]")
                    const d = Array.isArray(ls) ? ls.find((x: any) => x && x.id === want) : null
                    if (d) {
                        raw = JSON.stringify(d)
                        const wantV = qs.get("v")
                        const vv = wantV && Array.isArray(d.versions) ? d.versions.find((x: any) => x && x.vid === wantV) : null
                        if (vv) raw = JSON.stringify({ ...vv, v: 2 })
                        setDesignId(want)
                    }
                } catch (e) {}
            }
            if (raw) {
                const s: Saved = JSON.parse(raw)
                if (s && s.v === 2 && s.room && Array.isArray(s.items)) {
                    if ((s.room as any).openings) setRoom(toPoly(s.room))
                    setItemsRaw(s.items.filter((i) => TYPES[i.t]))
                    if (s.finish) setFinish(s.finish)
                    if (s.preset) setPreset(s.preset)
                }
            }
        } catch (e) {}
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion("on")
        if (rootRef.current && rootRef.current.clientWidth <= 760) setPanel(false)
    }, [isCanvas])
    React.useEffect(() => {
        if (!toast) return
        const id = window.setTimeout(() => setToast(null), 3200)
        return () => window.clearTimeout(id)
    }, [toast])

    const say = (m: string) => setToast({ msg: m, k: Date.now() })
    const chooseLang = (l: Lang) => {
        setLang(l)
        try {
            setSiteLang(l)
        } catch (e) {}
    }
    const goStep = (s: Step) => {
        setStep(s)
        setPanel(true)
        setTips(false)
        if (s !== "fit") setMode("catalog")
    }
    const addItem = (tk: string, w: number) => {
        const def = TYPES[tk]
        const it = findSpot(tk, w, def.d, def.h, def.y || 0, items, room, sel && kindOf(sel.t) === def.kind ? sel : undefined)
        commit(items.concat([it]))
        setSelected(it.uid)
        say(t.added + tname(tk) + " " + w + " cm")
        if (rootRef.current && rootRef.current.clientWidth <= 760) setPanel(false)
    }
    const removeSel = () => {
        if (!sel) return
        commit(items.filter((i) => i.uid !== sel.uid))
        setSelected(null)
        setMode("catalog")
        say(t.removed)
    }
    const dupSel = () => {
        if (!sel) return
        const it = findSpot(sel.t, sel.w, sel.d, sel.h, sel.y, items, room, sel)
        const copy = { ...sel, uid: it.uid, x: it.x, z: it.z, rot: kindOf(sel.t) === "deco" || kindOf(sel.t) === "free" || kindOf(sel.t) === "ceil" ? sel.rot : it.rot, lock: false, open: false }
        commit(items.concat([copy]))
        setSelected(copy.uid)
    }
    const rotateSel = (deg: number) => sel && (sel.lock ? say(t.locked) : patchSel({ rot: norm(sel.rot + deg) }))
    const alignWall = () => {
        if (!sel) return
        let best: { d: number; e: Edge; t: number } | null = null
        edges(room).forEach((e) => {
            const tt = (sel.x - e.a[0]) * e.dir[0] + (sel.z - e.a[1]) * e.dir[1]
            if (tt < -sel.w / 2 || tt > e.len + sel.w / 2) return
            const d = Math.abs((sel.x - e.a[0]) * e.n[0] + (sel.z - e.a[1]) * e.n[1])
            if (!best || d < best.d) best = { d, e, t: tt }
        })
        if (!best) return
        const B: { d: number; e: Edge; t: number } = best
        const e = B.e
        const tt = Math.max(sel.w / 2, Math.min(e.len - sel.w / 2, B.t))
        patchSel({ x: r1(e.a[0] + e.dir[0] * tt + e.n[0] * (sel.d / 2)), z: r1(e.a[1] + e.dir[1] * tt + e.n[1] * (sel.d / 2)), rot: rotFor(e.n) })
    }
    const changeRoom = (patch: Partial<Room>) => {
        const next: Room = { ...room, ...patch }
        next.cutW = Math.max(60, Math.min(next.W - 120, next.cutW))
        next.cutD = Math.max(60, Math.min(next.D - 120, next.cutD))
        const es = edges(next)
        next.openings = next.openings.map((o) => {
            const edge = es[o.edge] ? o.edge : 0
            const e = es[edge]
            const w = Math.max(50, Math.min(o.w, e.len - 20))
            return { ...o, edge, w, pos: Math.max(w / 2 + 5, Math.min(e.len - w / 2 - 5, o.pos)) }
        })
        setRoom(next)
        setItemsRaw((list) => list.map((i) => ({ ...i, ...clampIn(i, next) })))
    }
    const starter = (k: string) => {
        commit(seed(k, room))
        setSelected(null)
    }
    const applyPreset = (id: string) => {
        const p = PRESETS.find((x) => x.id === id)
        if (!p) return
        setPreset(id)
        setFinish(p.f)
    }
    const setFin = (k: keyof Finish, v: string) => {
        setFinish({ ...finish, [k]: v })
        setPreset("custom")
    }

    const presetName = preset === "custom" ? t.custom : ((PRESETS.find((p) => p.id === preset) as any) || PRESETS[0])[lang]
    const baseLen = items.filter((i) => kindOf(i.t) === "base").reduce((a, i) => a + i.w, 0)
    const summary = () => {
        const out: string[] = []
        const sep = lang === "fr" ? " : " : ": "
        {
            const P = roomPoly(room)
            const es = edges(room)
            const n = P.length
            const m2 = (area2(P) / 20000).toFixed(1).replace(".", lang === "fr" ? "," : ".")
            out.push(t.sRoom + sep + m2 + " m², " + t.sHeight + " " + fmt(room.H) + " m")
            out.push(t.g.wallsL + sep + es.map((e) => cornerName(e.i) + "–" + cornerName((e.i + 1) % n) + " " + fmt(e.len) + " m").join(", "))
            const odd = P.map((_, i) => ({ i, a: cornerAngle(P, i) })).filter((c) => Math.abs(c.a - 90) > 0.5 && Math.abs(c.a - 270) > 0.5)
            if (odd.length) out.push(t.g.cornersL + sep + odd.map((c) => cornerName(c.i) + " " + fnum(c.a, t.g.dec) + "°").join(", "))
            if (room.openings.length) out.push(t.openings + sep + room.openings.map((o) => t.opKinds[o.kind] + " " + o.w + " cm (" + cornerName(o.edge) + "–" + cornerName((o.edge + 1) % n) + ")").join(", "))
            if ((room.obstacles || []).length) out.push(t.g.obstacles + sep + (room.obstacles || []).map((o) => t.g.obKinds[o.kind] + " " + o.w + "×" + o.d).join(", "))
        }
        out.push(t.sStyle + sep + presetName)
        out.push(t.sFinish + sep + FRONTS[finish.front][lang] + " · " + TOPS[finish.top][lang] + " · " + HANDLES[finish.handle][lang] + " · " + SPLASH[finish.splash][lang] + " · " + FLOORS[finish.floor][lang])
        ;(["base", "tall", "wall", "free", "ceil", "deco"] as Kind[]).forEach((k) => {
            const list = items.filter((i) => kindOf(i.t) === k)
            if (list.length) out.push(t.kinds[k] + sep + list.map((i) => tname(i.t) + " " + i.w + (i.front ? " (" + FRONTS[i.front][lang] + ")" : "")).join(", "))
        })
        out.push(t.sBase + sep + fmt(baseLen) + " m")
        if (showPrices) {
            out.push(t.pSub + sep + money(totals.sub))
            out.push(t.pInstall + sep + money(totals.install))
            out.push(t.pVat + " " + vatPct + " %" + sep + money(totals.tax))
            out.push(t.pTotal + sep + money(totals.ttc) + " (" + t.priceNote + ")")
        }
        return out.join("\n")
    }
    const download = () => {
        try {
            const blob = new Blob([t.waHead + "\n\n" + summary()], { type: "text/plain;charset=utf-8" })
            const a = document.createElement("a")
            a.href = URL.createObjectURL(blob)
            a.download = "mosa-esquisse.txt"
            document.body.appendChild(a)
            a.click()
            a.remove()
            window.setTimeout(() => URL.revokeObjectURL(a.href), 1000)
        } catch (e) {}
    }
    const copy = () => {
        try {
            navigator.clipboard.writeText(t.waHead + "\n\n" + summary()).then(() => say(t.copied))
        } catch (e) {}
    }
    const share = () => {
        const nav: any = navigator
        if (nav.share) nav.share({ title: "Mosa Cucina", text: t.waHead + "\n\n" + summary() }).catch(() => {})
        else copy()
    }
    const save = () => {
        try {
            window.localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 2, room, items, finish, preset }))
            const now = Date.now()
            let list: any[] = []
            try {
                list = JSON.parse(window.localStorage.getItem("mosa-designs") || "[]")
                if (!Array.isArray(list)) list = []
            } catch (e) {
                list = []
            }
            let id = designId
            const idx = id ? list.findIndex((d) => d && d.id === id) : -1
            const pr = PRESETS.find((p) => p.id === preset)
            const snap = {
                v: 2, room, items, finish, preset, pro: true, geometry: roomSpec(room),
                presetFr: pr ? pr.fr : "", presetEn: pr ? pr.en : "",
                count: items.length, total: totals.ttc, sub: totals.sub, install: totals.install, tax: totals.tax, currency, updatedAt: now,
                plan: items.map((i) => ({ x: i.x, z: i.z, w: i.w, d: i.d, rot: i.rot, k: TYPES[i.t] ? TYPES[i.t].kind : "base", n: TYPES[i.t] ? TYPES[i.t].fr : i.t, ne: TYPES[i.t] ? TYPES[i.t].en : i.t })),
            }
            const cv = (rootRef.current ? Array.from(rootRef.current.querySelectorAll("canvas")) : []).find((c: any) => typeof c.__shot === "function") as any
            const shot: string | null = cv ? cv.__shot() : null
            let ver: { versions: any[]; vid: string; dropped: string[] }
            if (idx >= 0) {
                ver = mosaVersion(list[idx], snap, now)
                list[idx] = { ...list[idx], ...snap, versions: ver.versions, shotAt: shot ? now : list[idx].shotAt }
            } else {
                id = "d" + now.toString(36)
                ver = mosaVersion(null, snap, now)
                list.unshift({ id, name: (lang === "fr" ? "Esquisse " : "Sketch ") + (list.length + 1), createdAt: now, ...snap, versions: ver.versions, shotAt: shot ? now : undefined })
                setDesignId(id)
            }
            window.localStorage.setItem("mosa-designs", JSON.stringify(list))
            mosaShot(id || "", ver.vid, shot, ver.dropped)
            window.localStorage.setItem(CUR_KEY, id || "")
            say(t.saved)
        } catch (e) {}
    }
    const reset = () => {
        commit(seed("L", initRoom))
        setRoom(initRoom)
        setGeoPast([])
        setGeoFuture([])
        setGeoSel(null)
        setFinish(PRESETS[0].f)
        setPreset("noyer")
        setDesignId(null)
        try {
            window.localStorage.removeItem(CUR_KEY)
        } catch (e) {}
        setSelected(null)
        setView("persp")
        say(t.resetDone)
    }
    const emptyAll = () => {
        if (!items.length) return
        commit([])
        setSelected(null)
        setMode("catalog")
        say(t.emptied)
    }
    const waText = () => {
        const head = [t.waHead, ""]
        if (name.trim()) head.push(t.kName + name.trim())
        if (phone.trim()) head.push(t.kPhone + phone.trim())
        head.push(t.kCity + (city === "other" ? t.otherCity : city))
        head.push("")
        return head.concat([summary()]).concat(msg.trim() ? ["", msg.trim()] : []).join("\n")
    }

    const onKey = (e: React.KeyboardEvent) => {
        const tag = (e.target as HTMLElement).tagName
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
        const mod = e.ctrlKey || e.metaKey
        if (mod && e.key.toLowerCase() === "z") {
            e.preventDefault()
            if (e.shiftKey) doRedo()
            else doUndo()
            return
        }
        if (mod && e.key.toLowerCase() === "y") {
            e.preventDefault()
            doRedo()
            return
        }
        if (step === "room" && roomView === "2d") {
            if (e.key === "Escape") setGeoSel(null)
            else if ((e.key === "Delete" || e.key === "Backspace") && geoSel) {
                e.preventDefault()
                if (geoSel.k === "op" && geoSel.id) removeOpening(geoSel.id)
                else if (geoSel.k === "ob" && geoSel.id) removeObstacle(geoSel.id)
                else if (geoSel.k === "corner" && roomPoly(room).length > 3 && applyPts(dropCorner(roomPoly(room), geoSel.i), roomPoly(room))) setGeoSel(null)
            }
            return
        }
        if (e.key === "Escape") {
            if (tips) setTips(false)
            else {
                setSelected(null)
                setMode("catalog")
            }
            return
        }
        if (!sel) return
        if (mod && e.key.toLowerCase() === "d") {
            e.preventDefault()
            dupSel()
        } else if (e.key === "Delete" || e.key === "Backspace") {
            e.preventDefault()
            removeSel()
        } else if (e.key === "r" || e.key === "R") rotateSel(e.shiftKey ? -90 : 90)
        else if (e.key.indexOf("Arrow") === 0) {
            e.preventDefault()
            if (sel.lock) return say(t.locked)
            const s = e.shiftKey ? 10 : 1
            const dx = e.key === "ArrowLeft" ? -s : e.key === "ArrowRight" ? s : 0
            const dz = e.key === "ArrowUp" ? -s : e.key === "ArrowDown" ? s : 0
            patchSel({ x: sel.x + dx, z: sel.z + dz })
        }
    }
    const select = (u: string | null) => {
        setSelected(u)
        if (!u) setMode("catalog")
        else if (step !== "fit") setStep("fit")
    }

    const subsOf = (c: Cat) => (SUBS[c] || []).filter((k) => Object.keys(TYPES).some((tk) => TYPES[tk].cat === c && TYPES[tk].kind === k))
    const activeKind = subsOf(cat).indexOf(kind) >= 0 ? kind : subsOf(cat)[0]
    const dimsOf = (tk: string, w: number, h?: number, d?: number) => "L " + w + " / H " + (h || TYPES[tk].h) + " / P " + (d || TYPES[tk].d) + " cm"
    const board = (f: Finish) => (
        <span className="ks-board" aria-hidden="true">
            <i style={{ background: FRONTS[f.front].grain ? "repeating-linear-gradient(90deg," + FRONTS[f.front].c + " 0 6px,rgba(0,0,0,.12) 6px 7px)" : FRONTS[f.front].c }} />
            <i style={{ background: TOPS[f.top].c }} />
            <i style={{ background: SPLASH[f.splash].zel ? "repeating-linear-gradient(0deg," + SPLASH[f.splash].c + " 0 7px,#E8E4DA 7px 8px)" : HANDLES[f.handle].c }} />
        </span>
    )
    const swatchBg = (s: Sw) => (s.grain ? "repeating-linear-gradient(90deg," + s.c + " 0 4px,rgba(0,0,0,.14) 4px 5px)" : s.zel ? "repeating-linear-gradient(0deg," + s.c + " 0 6px,#fff 6px 7px)" : s.c)
    const numRow = (label: string, val: number, onSet: (v: number) => void, steps: [number, number], unit = "cm") => (
        <div className="ks-field">
            <span>{label}</span>
            <div className="ks-num">
                <button type="button" aria-label={label + " −" + steps[1]} onClick={() => onSet(val - steps[1])}>−{steps[1]}</button>
                <button type="button" aria-label={label + " −" + steps[0]} onClick={() => onSet(val - steps[0])}>−{steps[0]}</button>
                <input aria-label={label} inputMode="numeric" value={Math.round(val) + " " + unit} onChange={() => {}} onBlur={(e) => { const v = parseFloat(e.target.value.replace(",", ".")); if (!isNaN(v)) onSet(v) }} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur() }} />
                <button type="button" aria-label={label + " +" + steps[0]} onClick={() => onSet(val + steps[0])}>+{steps[0]}</button>
                <button type="button" aria-label={label + " +" + steps[1]} onClick={() => onSet(val + steps[1])}>+{steps[1]}</button>
            </div>
        </div>
    )

    let panelTitle = t.steps[step]
    let canBack = false
    let onBack = () => {}
    let body: React.ReactNode = null
    if (step === "inspi") {
        body = (
            <>
                <h2 className="ks-h">{t.inspiTitle}</h2>
                <p className="ks-p">{t.inspiLead}</p>
                {PRESETS.map((p) => (
                    <button key={p.id} type="button" className="ks-preset" aria-pressed={preset === p.id} onClick={() => applyPreset(p.id)}>
                        {board(p.f)}
                        <span><b>{p[lang]}</b><small>{FRONTS[p.f.front][lang] + " · " + TOPS[p.f.top][lang] + " · " + SPLASH[p.f.splash][lang]}</small></span>
                    </button>
                ))}
                <button type="button" className="ks-primary" onClick={() => goStep("room")}>{t.inspiNext} <Ico n="arrow" s={18} /></button>
            </>
        )
    } else if (step === "room") {
        const P = roomPoly(room)
        const es = edges(room)
        const n = P.length
        const dec = t.g.dec
        const wn = (i: number) => cornerName(i) + "–" + cornerName((i + 1) % n)
        const cm = (v: number) => fnum(v, dec) + " cm"
        const gs = geoSel
        const opSel = gs && gs.k === "op" ? room.openings.find((o) => o.id === gs.id) : undefined
        const obSel = gs && gs.k === "ob" ? (room.obstacles || []).find((o) => o.id === gs.id) : undefined
        const wallSel = gs && gs.k === "wall" && es[gs.i] ? gs.i : -1
        const cornerSel = gs && gs.k === "corner" && P[gs.i] ? gs.i : -1
        const back = () => {
            canBack = true
            onBack = () => setGeoSel(null)
        }
        const mini = (Q: Pt[]) => {
            const b = bbox(Q)
            const k = Math.min(40 / (b.w || 1), 28 / (b.d || 1))
            const d = "M" + Q.map((q) => ((q[0] - b.x0) * k + 3 + (40 - b.w * k) / 2).toFixed(1) + " " + ((q[1] - b.z0) * k + 3 + (28 - b.d * k) / 2).toFixed(1)).join("L") + "Z"
            return (
                <svg viewBox="0 0 46 34" aria-hidden="true">
                    <path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                </svg>
            )
        }
        const opRow = (o: Opening) => (
            <button key={o.id} type="button" className="ks-row" onClick={() => setGeoSel({ k: "op", i: o.edge, id: o.id })}>
                <Ico n={o.kind} s={18} />
                <span>{t.opKinds[o.kind]}<small>{t.g.wallOf + " " + wn(o.edge) + " · " + o.w + " cm"}</small></span>
                <Ico n="arrow" s={16} />
            </button>
        )
        const addOps = (edge?: number) => (
            <div className="ks-start" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
                {(["window", "door", "french"] as Opening["kind"][]).map((k) => (
                    <button key={k} type="button" className="ks-secondary ks-shape" onClick={() => addOpening(k, edge)}><Ico n={k} s={22} />+ {t.opKinds[k]}</button>
                ))}
            </div>
        )
        if (wallSel >= 0) {
            const e = es[wallSel]
            const i = wallSel
            back()
            panelTitle = t.g.wall + " " + wn(i)
            const ops = room.openings.filter((o) => o.edge === i)
            body = (
                <>
                    <h2 className="ks-h">{t.g.wall + " " + wn(i)}</h2>
                    <NumField label={t.g.wallLen} val={e.len} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => applyPts(setWallLen(P, i, Math.max(GEO.minWall, Math.min(GEO.maxSize, v))))} />
                    <p className="ks-p ks-small">{t.g.lenNote}</p>
                    <div className="ks-start">
                        {[i, (i + 1) % n].map((c) => (
                            <button key={c} type="button" className="ks-secondary ks-chip" onClick={() => setGeoSel({ k: "corner", i: c })}>{t.g.corner + " " + cornerName(c)}<b>{fnum(cornerAngle(P, c), dec)}°</b></button>
                        ))}
                    </div>
                    <button type="button" className="ks-secondary" disabled={n >= GEO.maxPts || e.len < GEO.minWall * 2} onClick={() => { if (applyPts(splitWall(P, i), P)) setGeoSel({ k: "corner", i: i + 1 }) }}>+ {t.g.splitWall}</button>
                    <p className="ks-label">{t.g.onWall}</p>
                    {ops.length ? ops.map(opRow) : <p className="ks-p ks-small">{t.g.none}</p>}
                    <p className="ks-label">{t.g.addOn}</p>
                    {addOps(i)}
                    <button type="button" className="ks-primary" onClick={() => setGeoSel(null)}>{t.done} <Ico n="check" s={18} /></button>
                </>
            )
        } else if (cornerSel >= 0) {
            const i = cornerSel
            const a = cornerAngle(P, i)
            back()
            panelTitle = t.g.corner + " " + cornerName(i)
            body = (
                <>
                    <h2 className="ks-h">{t.g.corner + " " + cornerName(i)}</h2>
                    <NumField label={t.g.angle} val={a} unit="°" steps={[1, 15]} dec={dec} onSet={(v) => applyPts(setCornerAng(P, i, Math.max(GEO.minAng, Math.min(GEO.maxAng, v))))} />
                    <div className="ks-sw">
                        {[90, 120, 135, 225, 270].map((v) => (
                            <button key={v} type="button" className="ks-swb t" aria-pressed={Math.abs(a - v) < 0.05} onClick={() => applyPts(setCornerAng(P, i, v))}>{v}°</button>
                        ))}
                    </div>
                    <p className="ks-p ks-small">{t.g.angleNote + " (" + wn(i) + ")"}</p>
                    <div className="ks-start">
                        {[(i - 1 + n) % n, i].map((w) => (
                            <button key={w} type="button" className="ks-secondary ks-chip" onClick={() => setGeoSel({ k: "wall", i: w })}>{t.g.wall + " " + wn(w)}<b>{cm(es[w].len)}</b></button>
                        ))}
                    </div>
                    <button type="button" className="ks-secondary ks-danger" disabled={n <= 3} onClick={() => { if (applyPts(dropCorner(P, i), P)) setGeoSel(null) }}><Ico n="trash" s={16} />{t.g.delCorner}</button>
                    <button type="button" className="ks-primary" onClick={() => setGeoSel(null)}>{t.done} <Ico n="check" s={18} /></button>
                </>
            )
        } else if (opSel) {
            const o = opSel
            const e = es[o.edge] || es[0]
            const sp = opSpec(o)
            back()
            panelTitle = t.opKinds[o.kind]
            body = (
                <>
                    <h2 className="ks-h">{t.opKinds[o.kind]}</h2>
                    <label className="ks-field">{t.opWall}
                        <select className="ks-input" value={o.edge} onChange={(ev) => { const k = Number(ev.target.value); setOpening(o.id, { edge: k, pos: es[k] ? es[k].len / 2 : o.pos }) }}>
                            {es.map((w) => <option key={w.i} value={w.i}>{t.g.wall + " " + wn(w.i) + " · " + cm(w.len)}</option>)}
                        </select>
                    </label>
                    <NumField label={t.g.fromCorner + " " + cornerName(o.edge)} val={o.pos - o.w / 2} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => setOpening(o.id, { pos: v + o.w / 2 })} />
                    <NumField label={t.g.opW} val={o.w} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => { if (v > e.len - 10) say(t.g.tooWide); setOpening(o.id, { w: v, pos: o.pos - o.w / 2 + Math.min(v, e.len - 10) / 2 }) }} />
                    {o.kind === "window" && <NumField label={t.g.sill} val={sp.y0 * 100} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => setOpening(o.id, { y0: Math.max(0, Math.min(room.H - 30, Math.round(v))), h: Math.round((sp.y1 - sp.y0) * 100) })} />}
                    <NumField label={t.g.opH} val={(sp.y1 - sp.y0) * 100} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => setOpening(o.id, { y0: Math.round(sp.y0 * 100), h: Math.max(30, Math.round(v)) })} />
                    <p className="ks-p ks-small">{t.g.left + " " + cornerName((o.edge + 1) % n) + " : " + cm(Math.max(0, e.len - o.pos - o.w / 2))}</p>
                    <button type="button" className="ks-secondary ks-danger" onClick={() => removeOpening(o.id)}><Ico n="trash" s={16} />{t.del + " " + t.opKinds[o.kind].toLowerCase()}</button>
                    <button type="button" className="ks-primary" onClick={() => setGeoSel(null)}>{t.done} <Ico n="check" s={18} /></button>
                </>
            )
        } else if (obSel) {
            const o = obSel
            back()
            panelTitle = t.g.obKinds[o.kind]
            body = (
                <>
                    <h2 className="ks-h">{t.g.obKinds[o.kind]}</h2>
                    <NumField label={t.g.obW} val={o.w} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => setObstacle(o.id, { w: v })} />
                    <NumField label={t.g.obD} val={o.d} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => setObstacle(o.id, { d: v })} />
                    <NumField label={t.g.obH + (o.h ? "" : " (" + t.g.fullH + ")")} val={o.h || room.H} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => setObstacle(o.id, { h: v >= room.H ? 0 : v })} />
                    <p className="ks-label">{t.g.obRot + " · " + o.rot + "°"}</p>
                    <div className="ks-rots">
                        {[-90, -15, 15, 90].map((dg) => <button key={dg} type="button" onClick={() => setObstacle(o.id, { rot: norm(o.rot + dg) })}>{dg > 0 ? "+" + dg : dg}°</button>)}
                    </div>
                    <button type="button" className="ks-secondary ks-danger" onClick={() => removeObstacle(o.id)}><Ico n="trash" s={16} />{t.del}</button>
                    <button type="button" className="ks-primary" onClick={() => setGeoSel(null)}>{t.done} <Ico n="check" s={18} /></button>
                </>
            )
        } else {
            const outN = items.filter((i) => bad[i.uid] && outOfRoom(i, room)).length
            const per = es.reduce((acc, e) => acc + e.len, 0)
            body = (
                <>
                    <h2 className="ks-h">{t.roomTitle}</h2>
                    <p className="ks-p">{t.g.lead}</p>
                    <div className="ks-stats">
                        <span><small>{t.g.area}</small><b>{(area2(P) / 20000).toFixed(1).replace(".", dec)} m²</b></span>
                        <span><small>{t.g.perim}</small><b>{(per / 100).toFixed(2).replace(".", dec)} m</b></span>
                        <span><small>{t.g.cornersL}</small><b>{n}</b></span>
                    </div>
                    {outN > 0 && <p className="ks-warn"><Ico n="warn" s={18} />{outN + t.g.out}</p>}
                    <p className="ks-label">{t.g.shapeL}</p>
                    <div className="ks-start ks-shapes">
                        {["rect", "square", "L", "U", "angled"].map((k) => (
                            <button key={k} type="button" className="ks-secondary ks-shape" onClick={() => usePreset(k)}>{mini(presetPts(k, 480, 380))}{t.g.presets[k]}</button>
                        ))}
                    </div>
                    <p className="ks-p ks-small">{t.g.shapeNote}</p>
                    <p className="ks-label">{t.g.wallsL}</p>
                    <div className="ks-list">
                        {es.map((e) => (
                            <button key={e.i} type="button" className="ks-row" onClick={() => setGeoSel({ k: "wall", i: e.i })}>
                                <b className="ks-tag">{wn(e.i)}</b>
                                <span>{cm(e.len)}<small>{t.g.corner + " " + cornerName((e.i + 1) % n) + " · " + fnum(cornerAngle(P, (e.i + 1) % n), dec) + "°"}</small></span>
                                <Ico n="edit" s={16} />
                            </button>
                        ))}
                    </div>
                    <NumField label={t.g.ceilL} val={room.H} unit="cm" steps={[1, 10]} dec={dec} onSet={(v) => geoCommit({ ...room, H: Math.max(220, Math.min(450, Math.round(v))) })} />
                    <p className="ks-label">{t.openings}</p>
                    {room.openings.length ? <div className="ks-list">{room.openings.map(opRow)}</div> : <p className="ks-p ks-small">{t.noOpening}</p>}
                    {addOps()}
                    <p className="ks-label">{t.g.obstacles}</p>
                    {(room.obstacles || []).length > 0 && (
                        <div className="ks-list">
                            {(room.obstacles || []).map((o) => (
                                <button key={o.id} type="button" className="ks-row" onClick={() => setGeoSel({ k: "ob", i: 0, id: o.id })}>
                                    <b className="ks-tag ks-tag-ob" />
                                    <span>{t.g.obKinds[o.kind]}<small>{o.w + " × " + o.d + " cm"}</small></span>
                                    <Ico n="arrow" s={16} />
                                </button>
                            ))}
                        </div>
                    )}
                    <div className="ks-start" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
                        {(["pillar", "boxing", "radiator"] as Obstacle["kind"][]).map((k) => (
                            <button key={k} type="button" className="ks-secondary ks-ob" onClick={() => addObstacle(k)}>+ {t.g.obKinds[k]}</button>
                        ))}
                    </div>
                    <p className="ks-p ks-small">{t.g.obNote}</p>
                    <p className="ks-label">{t.g.genTitle}</p>
                    <div className="ks-start">
                        {["L", "I", "island", "empty"].map((k) => (
                            <button key={k} type="button" className="ks-secondary" onClick={() => { starter(k); setRoomView("3d") }}>{t.starters[k]}</button>
                        ))}
                    </div>
                    <p className="ks-p ks-small">{t.g.genNote}</p>
                    <button type="button" className="ks-primary" onClick={() => goStep("fit")}>{t.roomNext} <Ico n="arrow" s={18} /></button>
                </>
            )
        }
    } else if (step === "fit") {
        if (sel && mode === "edit") {
            const def = TYPES[sel.t]
            const k = def.kind
            panelTitle = t.editTitle
            canBack = true
            onBack = () => setMode("catalog")
            body = (
                <>
                    <h2 className="ks-h">{tname(sel.t)}</h2>
                    {bad[sel.uid] && <p className="ks-warn"><Ico n="warn" s={18} />{t.overlap}</p>}
                    <p className="ks-label">{t.posL}</p>
                    {numRow(t.xL, sel.x, (v) => patchSel({ x: v }), [1, 10])}
                    {numRow(t.zL, sel.z, (v) => patchSel({ z: v }), [1, 10])}
                    {(k === "wall" || k === "deco" || k === "ceil") && numRow(t.yL, sel.y, (v) => patchSel({ y: Math.max(0, Math.min(room.H - sel.h, v)) }), [1, 10])}
                    <p className="ks-label">{t.rotL} · {sel.rot}°</p>
                    <div className="ks-rots">
                        {[-90, -15, 15, 90].map((dg) => <button key={dg} type="button" onClick={() => rotateSel(dg)}>{dg > 0 ? "+" + dg : dg}°</button>)}
                    </div>
                    <p className="ks-label">{t.dimL}</p>
                    <label className="ks-field"><span>{t.wL}<em>{sel.w} cm</em></span>
                        <input className="ks-range" type="range" min={def.wMin} max={def.wMax} step={def.wMax - def.wMin > 60 ? 5 : 1} value={sel.w} onChange={(e) => patchSel({ w: Number(e.target.value) })} />
                    </label>
                    <div className="ks-sw">{def.widths.map((w) => <button key={w} type="button" className="ks-swb t" aria-pressed={sel.w === w} onClick={() => patchSel({ w }, true)}>{w}</button>)}</div>
                    {def.heights && (<><p className="ks-label">{t.hL}</p><div className="ks-sw">{def.heights.map((h) => <button key={h} type="button" className="ks-swb t" aria-pressed={sel.h === h} onClick={() => patchSel({ h })}>{h} cm</button>)}</div></>)}
                    {def.depths && (<><p className="ks-label">{t.dL}</p><div className="ks-sw">{def.depths.map((d) => <button key={d} type="button" className="ks-swb t" aria-pressed={sel.d === d} onClick={() => patchSel({ d })}>{d} cm</button>)}</div></>)}
                    {(k === "base" || k === "tall" || k === "wall" || sel.t === "islandmod") && (
                        <>
                            <p className="ks-label">{t.frontL}</p>
                            <div className="ks-sw">
                                <button type="button" className="ks-swb t" aria-pressed={!sel.front} onClick={() => patchSel({ front: undefined })}>{t.asKitchen}</button>
                                {Object.keys(FRONTS).map((id) => (
                                    <button key={id} type="button" className="ks-swb" aria-pressed={sel.front === id} onClick={() => patchSel({ front: id })}><i style={{ background: swatchBg(FRONTS[id]) }} />{FRONTS[id][lang]}</button>
                                ))}
                            </div>
                        </>
                    )}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
                        <button type="button" className="ks-secondary" onClick={alignWall}>{t.alignWall}</button>
                        <button type="button" className="ks-secondary" onClick={() => { const c = centroid(roomPoly(room)); patchSel({ x: r1(c[0]), z: r1(c[1]) }) }}>{t.center}</button>
                    </div>
                    <label className="ks-check"><input type="checkbox" checked={!!sel.lock} onChange={(e) => patchSel({ lock: e.target.checked })} />{t.lock}</label>
                    <button type="button" className="ks-primary" onClick={() => setMode("catalog")}>{t.done} <Ico n="check" s={18} /></button>
                </>
            )
        } else if (cat === "finish") {
            panelTitle = t.cats.finish
            const group = (k: keyof Finish, table: Record<string, Sw>) => (
                <>
                    <p className="ks-label">{t.fGroups[k]}</p>
                    <div className="ks-sw">
                        {Object.keys(table).map((id) => (
                            <button key={id} type="button" className="ks-swb" aria-pressed={finish[k] === id} onClick={() => setFin(k, id)}>
                                <i style={{ background: swatchBg(table[id]) }} />
                                {table[id][lang]}
                            </button>
                        ))}
                    </div>
                </>
            )
            body = (<>{group("front", FRONTS)}{group("top", TOPS)}{group("handle", HANDLES)}{group("splash", SPLASH)}{group("floor", FLOORS)}{group("wall", WALLS)}</>)
        } else if (openType) {
            const def = TYPES[openType]
            panelTitle = t.cats[def.cat]
            canBack = true
            onBack = () => setOpenType(null)
            body = (
                <>
                    <h2 className="ks-h">{tname(openType)}</h2>
                    {def.widths.map((w) => (
                        <div key={w} className="ks-w">
                            <span><b>{w} cm{showPrices && PR[openType] ? <span className="ks-pr"> · {money(fromPrice(openType, w).total)} {t.ht}</span> : null}</b><small>{dimsOf(openType, w)}</small></span>
                            <button type="button" className="ks-add" onClick={() => addItem(openType, w)}><Ico n="plus" s={16} />{t.add}</button>
                        </div>
                    ))}
                </>
            )
        } else {
            panelTitle = t.cats[cat]
            const query = q.trim().toLowerCase()
            const list = Object.keys(TYPES).filter((k) => (query ? (TYPES[k].fr + " " + TYPES[k].en).toLowerCase().indexOf(query) >= 0 : TYPES[k].cat === cat && TYPES[k].kind === activeKind))
            body = (
                <>
                    <div className="ks-searchw">
                        <Ico n="search" s={16} />
                        <input className="ks-search" type="search" placeholder={t.search} aria-label={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
                    </div>
                    {!query && subsOf(cat).length > 1 && (
                        <div className="ks-kinds" role="group" aria-label={t.cats[cat]}>
                            {subsOf(cat).map((k) => <button key={k} type="button" className="ks-kind" aria-pressed={activeKind === k} onClick={() => setKind(k)}>{t.kinds[k]}</button>)}
                        </div>
                    )}
                    {list.length === 0 && <p className="ks-p">{t.noResult}</p>}
                    {list.map((k) => (
                        <button key={k} type="button" className="ks-row" onClick={() => setOpenType(k)}>
                            <span className="ic"><Ico n={TYPES[k].icon} s={28} /></span>
                            <span>{tname(k)}<small>{TYPES[k].widths.join(" · ")} cm{showPrices ? (PR[k] ? " · " + t.from + money(fromPrice(k, TYPES[k].widths[0]).total) : " · " + t.noPrice) : ""}</small></span>
                            <Ico n="chev" s={18} />
                        </button>
                    ))}
                </>
            )
        }
    } else if (step === "sum") {
        const count = (k: Kind) => items.filter((i) => kindOf(i.t) === k).length
        body = (
            <>
                <h2 className="ks-h">{t.sumTitle}</h2>
                <p className="ks-p">{t.sumLead}</p>
                <div>
                    <div className="ks-sumrow"><span>{t.sRoom}</span><b>{fmt(room.W)} × {fmt(room.D)} m · {fmt(room.H)} m</b></div>
                    <div className="ks-sumrow"><span>{t.sStyle}</span><b>{presetName}</b></div>
                    <div className="ks-sumrow"><span>{t.sFinish}</span><b>{FRONTS[finish.front][lang]} · {TOPS[finish.top][lang]} · {HANDLES[finish.handle][lang]}</b></div>
                    <div className="ks-sumrow"><span>{t.sBase}</span><b>{fmt(baseLen)} m</b></div>
                    <div className="ks-sumrow"><span>{t.sTall}</span><b>{count("tall")}</b></div>
                    <div className="ks-sumrow"><span>{t.sWall}</span><b>{count("wall")}</b></div>
                    <div className="ks-sumrow"><span>{t.sFree}</span><b>{count("free") + count("deco") + count("ceil")}</b></div>
                </div>
                {showPrices && (
                    <>
                        <p className="ks-label">{t.priceTitle}</p>
                        <div className="ks-price">
                            <div className="ks-sumrow"><span>{t.pFurn}</span><b>{money(totals.furn)}</b></div>
                            <div className="ks-sumrow"><span>{t.pAppl}</span><b>{money(totals.appl)}</b></div>
                            <div className="ks-sumrow"><span>{t.pTop}</span><b>{money(totals.top)}</b></div>
                            {totals.splash > 0 && <div className="ks-sumrow"><span>{t.pSplash}</span><b>{money(totals.splash)}</b></div>}
                            {totals.free > 0 && <div className="ks-sumrow"><span>{t.pFree}</span><b>{money(totals.free)}</b></div>}
                            <div className="ks-sumrow"><span>{t.pSub}</span><b>{money(totals.sub)}</b></div>
                            <div className="ks-sumrow"><span>{t.pInstall} ({installPct} %)</span><b>{money(totals.install)}</b></div>
                            <div className="ks-sumrow"><span>{t.pVat} ({vatPct} %)</span><b>{money(totals.tax)}</b></div>
                            <div className="ks-sumrow tot"><span>{t.pTotal}</span><b>{money(totals.ttc)}</b></div>
                        </div>
                        <p className="ks-p" style={{ fontSize: 12 }}>{t.priceNote}</p>
                    </>
                )}
                <div className="ks-sumrun">
                    <p className="ks-label" style={{ marginTop: 0 }}>{t.sList}</p>
                    <ul>{items.map((i) => <li key={i.uid}>{tname(i.t)} · {i.w} cm{i.front ? " · " + FRONTS[i.front][lang] : ""}{showPrices && PR[i.t] ? <span className="ks-pr"> · {money(itemPrice(i).total)}</span> : null}</li>)}</ul>
                </div>
                <p className="ks-p" style={{ fontSize: 13 }}>{t.note}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button type="button" className="ks-secondary" onClick={download}><Ico n="download" s={18} />{t.download}</button>
                    <button type="button" className="ks-secondary" onClick={copy}><Ico n="copy" s={18} />{t.copy}</button>
                </div>
                <button type="button" className="ks-primary" onClick={() => goStep("contact")}>{t.sumNext} <Ico n="arrow" s={18} /></button>
            </>
        )
    } else {
        body = (
            <>
                <h2 className="ks-h">{t.cTitle}</h2>
                <p className="ks-p">{t.cLead}</p>
                <label className="ks-field">{t.cName}<input className="ks-input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
                <label className="ks-field">{t.cPhone}<input className="ks-input" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" /></label>
                <label className="ks-field">{t.cCity}<select className="ks-input" value={city} onChange={(e) => setCity(e.target.value)}>{CITIES.map((c) => <option key={c} value={c}>{c === "other" ? t.otherCity : c}</option>)}</select></label>
                <label className="ks-field">{t.cMsg}<textarea className="ks-input" value={msg} onChange={(e) => setMsg(e.target.value)} /></label>
                <a className="ks-primary" href={"https://wa.me/" + number + "?text=" + encodeURIComponent(waText())} target="_blank" rel="noopener">{t.cSend} <Ico n="arrow" s={18} /></a>
                <p className="ks-p" style={{ fontSize: 13 }}>{t.cNote}</p>
            </>
        )
    }

    const k = sel ? kindOf(sel.t) : "base"
    const canOpen = sel && ["base", "tall", "wall"].indexOf(k) >= 0 && ["open", "shelf", "hood", "niche"].indexOf(TYPES[sel.t].f) < 0 || (sel && (sel.t === "islandmod" || sel.t === "fridgeus"))

    return (
        <div ref={rootRef} className="ks" data-motion={motion} lang={lang} style={style} onKeyDown={onKey}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <header className="ks-top">
                <a className="ks-brand" href={homeUrl}>
                    <span className="ks-mark" aria-hidden="true" />
                    <span><b>{t.brand}</b><small><Ico n="back" s={12} />{t.backSite}</small></span>
                </a>
                <nav className="ks-steps" aria-label={t.brand}>
                    {STEPS.map((s) => (
                        <button key={s} type="button" className="ks-step" aria-current={step === s ? "step" : undefined} onClick={() => goStep(s)}>
                            <Ico n={STEP_ICON[s]} s={18} />
                            <span>{t.steps[s]}</span>
                        </button>
                    ))}
                </nav>
                <div className="ks-tools">
                    <button type="button" className="ks-ib" aria-label={t.undo} title={t.undo + " (Ctrl+Z)"} disabled={step === "room" ? !geoPast.length : !past.length} onClick={doUndo}><Ico n="undo" /></button>
                    <button type="button" className="ks-ib" aria-label={t.redo} title={t.redo + " (Ctrl+Y)"} disabled={step === "room" ? !geoFuture.length : !future.length} onClick={doRedo}><Ico n="redo" /></button>
                    <span className="ks-sep" aria-hidden="true" />
                    <button type="button" className="ks-ib ks-hide" aria-label={t.tips} title={t.tips} aria-pressed={tips} aria-expanded={tips} onClick={() => setTips(!tips)}><Ico n="tips" /></button>
                    <button type="button" className="ks-ib ks-hide" aria-label={t.share} title={t.share} onClick={share}><Ico n="share" /></button>
                    <button type="button" className="ks-ib" aria-label={t.save} title={t.save} onClick={save}><Ico n="save" /></button>
                    <a className="ks-ib" href={spaceUrl} aria-label={t.space} title={t.space}><Ico n="space" /></a>
                    <button type="button" className="ks-ib ks-hide" aria-label={t.reset} title={t.reset} onClick={reset}><Ico n="reset" /></button>
                </div>
            </header>

            <div className="ks-sub">
                {step === "fit" ? (
                    <div className="ks-cats" role="group" aria-label={t.steps.fit}>
                        {CATS.map((c) => (
                            <button key={c} type="button" className="ks-cat" aria-pressed={cat === c && !q} onClick={() => { setCat(c); setQ(""); setOpenType(null); setMode("catalog"); setPanel(true); const ks = subsOf(c); if (ks.length && ks.indexOf(kind) < 0) setKind(ks[0]) }}>
                                <Ico n={CAT_ICON[c]} s={18} />
                                {t.cats[c]}
                            </button>
                        ))}
                    </div>
                ) : (
                    <p className="ks-hint">{step === "inspi" ? t.inspiLead : step === "room" ? t.roomLead : step === "sum" ? t.sumLead : t.cLead}</p>
                )}
                {showPrices && <button type="button" className="ks-total" aria-label={t.estimate + " " + money(totals.ttc)} onClick={() => goStep("sum")}><small>{t.estimate}</small><b key={Math.round(totals.ttc)}>{money(totals.ttc)}</b></button>}
                {step !== "sum" && step !== "contact" && <button type="button" className="ks-go" onClick={() => goStep("sum")}><span>{t.toSum}</span><Ico n="arrow" s={18} /></button>}
            </div>

            <div className="ks-main" data-panel={panel ? "open" : "closed"}>
                <aside className="ks-panel" aria-label={panelTitle}>
                    <button type="button" className="ks-sheet-h" aria-label={panel ? t.closePanel : t.openPanel} aria-expanded={panel} onClick={() => setPanel(!panel)}><i /></button>
                    <div className="ks-ph">
                        <button type="button" className="ks-tb" disabled={!canBack} onClick={onBack}><Ico n="back" s={16} />{t.back}</button>
                        <b>{panelTitle}</b>
                        <button type="button" className="ks-tb" aria-label={t.closePanel} onClick={() => setPanel(false)}><Ico n="close" s={18} /></button>
                    </div>
                    <div className="ks-pb" key={step + cat + (openType || "") + mode + activeKind + lang + (mode === "edit" ? selected : "") + (step === "room" && geoSel ? geoSel.k + geoSel.i + (geoSel.id || "") : "")}>{body}</div>
                </aside>
                <div className="ks-vpw">
                    <Viewport
                        room={room}
                        items={items}
                        finish={finish}
                        dims={dims}
                        snapOn={snapOn}
                        grid={grid}
                        view={view}
                        selected={selected}
                        bad={bad}
                        zoomReq={zoomReq}
                        t={t}
                        lang={lang}
                        onSelect={select}
                        onLive={(it) => setLive(it)}
                        onCommit={(it) => commit(items.map((i) => (i.uid === it.uid ? it : i)))}
                        onLocked={() => say(t.locked)}
                    />
                    {step === "room" && roomView === "2d" && (
                        <RoomPlan
                            room={room}
                            items={items}
                            bad={bad}
                            sel={geoSel}
                            t={t}
                            onSel={setGeoSel}
                            onPts={applyPts}
                            onOp={(id, pos) => setOpening(id, { pos })}
                            onOb={(id, x, z) => setObstacle(id, { x, z })}
                            onErr={say}
                        />
                    )}
                    {step === "room" && (
                        <div className="ks-seg" role="group" aria-label={t.g.canvasLabel}>
                            <button type="button" aria-pressed={roomView === "2d"} onClick={() => setRoomView("2d")}>{t.g.view2d}</button>
                            <button type="button" aria-pressed={roomView === "3d"} onClick={() => setRoomView("3d")}>{t.g.view3d}</button>
                        </div>
                    )}
                    {!panel && <button type="button" className="ks-reopen" onClick={() => setPanel(true)}><Ico n="store" s={18} />{t.openPanel}</button>}
                    <button type="button" className="ks-empty" aria-label={t.emptyRoom} title={t.emptyRoom} disabled={!items.length} onClick={emptyAll}><Ico n="trash" s={18} />{t.emptyRoom}</button>
                    <div className="ks-rail" role="toolbar" aria-label={t.persp}>
                        <button type="button" className="ks-ib" aria-label={t.persp} title={t.persp} aria-pressed={view === "persp"} onClick={() => setView("persp")}><Ico n="persp" /></button>
                        <button type="button" className="ks-ib t2" aria-label={t.top} title={t.top} aria-pressed={view === "top"} onClick={() => setView("top")}>2D</button>
                        <button type="button" className="ks-ib" aria-label={t.eye} title={t.eye} aria-pressed={view === "eye"} onClick={() => setView("eye")}><Ico n="eye" /></button>
                        <hr />
                        <button type="button" className="ks-ib" aria-label={t.snap} title={t.snap} aria-pressed={snapOn} onClick={() => setSnapOn(!snapOn)}><Ico n="magnet" /></button>
                        <button type="button" className="ks-ib" aria-label={t.grid} title={t.grid} aria-pressed={grid} onClick={() => setGrid(!grid)}><Ico n="grid" /></button>
                        <button type="button" className="ks-ib" aria-label={t.dims} title={t.dims} aria-pressed={dims} onClick={() => setDims(!dims)}><Ico n="dims" /></button>
                        <hr />
                        <button type="button" className="ks-ib" aria-label={t.zin} title={t.zin} onClick={() => setZoomReq({ n: zoomReq.n + 1, dir: 1 })}><Ico n="zin" /></button>
                        <button type="button" className="ks-ib" aria-label={t.zout} title={t.zout} onClick={() => setZoomReq({ n: zoomReq.n + 1, dir: -1 })}><Ico n="zout" /></button>
                    </div>
                    {sel && (
                        <div className="ks-bar" role="toolbar" aria-label={t.selected + " : " + tname(sel.t)} key={sel.uid}>
                            <div className="ks-bar-t">
                                <b>{tname(sel.t)}</b>
                                {bad[sel.uid] ? <small className="bad"><Ico n="warn" s={14} />{t.overlap}</small> : <small>{dimsOf(sel.t, sel.w, sel.h, sel.d)} · {sel.rot}°{showPrices && PR[sel.t] ? <span className="ks-pr"> · {money(itemPrice(sel).total)} {t.ht}</span> : null}</small>}
                            </div>
                            <button type="button" className="ks-act" onClick={() => { setMode("edit"); setPanel(true) }}><Ico n="edit" /><span>{t.edit}</span></button>
                            <button type="button" className="ks-act" onClick={() => rotateSel(90)}><Ico n="rotate" /><span>{t.rot}</span></button>
                            <button type="button" className="ks-act" onClick={dupSel}><Ico n="dup" /><span>{t.dup}</span></button>
                            <button type="button" className="ks-act" aria-pressed={!!sel.lock} onClick={() => patchSel({ lock: !sel.lock })}><Ico n={sel.lock ? "lock" : "unlock"} /><span>{sel.lock ? t.unlock : t.lock}</span></button>
                            {canOpen && <button type="button" className="ks-act" aria-pressed={!!sel.open} onClick={() => patchSel({ open: !sel.open })}><Ico n="open" /><span>{sel.open ? t.closeF : t.openF}</span></button>}
                            <button type="button" className="ks-act" data-danger="" onClick={removeSel}><Ico n="trash" /><span>{t.del}</span></button>
                        </div>
                    )}
                    <button type="button" className="ks-fab" onClick={() => goStep("contact")}><Ico n="contact" s={18} />{t.fab}</button>
                    {toast && <div className="ks-toast" role="status" key={toast.k}><span>{toast.msg}</span></div>}
                </div>
            </div>
            {tips && (
                <div className="ks-pop" role="dialog" aria-label={t.tips}>
                    <b style={{ fontWeight: 500 }}>{t.tips}</b>
                    <ol>{t.tipsList.map((x, i) => <li key={i}>{x}</li>)}</ol>
                </div>
            )}
        </div>
    )
}

// Saved history: each save keeps a version of the design (the 10 latest) and a small 3D picture.
// Pictures live apart from the designs, in "mosa-shots", so a full picture store never blocks a save.
function mosaVersionOf(d: any, at: number) {
    return { at, room: d.room, items: d.items, finish: d.finish, preset: d.preset, presetFr: d.presetFr, presetEn: d.presetEn, count: d.count, total: d.total, currency: d.currency, plan: d.plan, geometry: d.geometry, pro: d.pro }
}
function mosaVersion(prev: any, snap: any, now: number) {
    const versions: any[] = prev && Array.isArray(prev.versions) ? prev.versions.slice() : []
    if (prev && !versions.length && Array.isArray(prev.items)) {
        const t0 = prev.updatedAt || prev.createdAt || now - 1
        versions.push({ vid: "v" + t0.toString(36), ...mosaVersionOf(prev, t0) })
    }
    const sig = (x: any) => JSON.stringify([x.room, x.items, x.finish, x.preset])
    const last = versions[versions.length - 1]
    let vid: string
    if (last && sig(last) === sig(snap)) {
        vid = last.vid
        versions[versions.length - 1] = { ...last, at: now }
    } else {
        vid = "v" + now.toString(36)
        versions.push({ vid, ...mosaVersionOf(snap, now) })
    }
    const dropped: string[] = []
    while (versions.length > 10) dropped.push(versions.shift().vid)
    return { versions, vid, dropped }
}
function mosaShot(id: string, vid: string, shot: string | null, dropped: string[]) {
    if (!id) return
    try {
        let m: Record<string, { u: string; t: number }> = {}
        try {
            const raw = JSON.parse(window.localStorage.getItem("mosa-shots") || "{}")
            if (raw && typeof raw === "object" && !Array.isArray(raw)) m = raw
        } catch (e) {}
        dropped.forEach((v) => delete m[id + ":" + v])
        if (shot) m[id + ":" + vid] = { u: shot, t: Date.now() }
        let keys = Object.keys(m).sort((a, b) => (m[b].t || 0) - (m[a].t || 0))
        keys.slice(40).forEach((k) => delete m[k])
        for (let tries = 0; tries < 6; tries++) {
            try {
                window.localStorage.setItem("mosa-shots", JSON.stringify(m))
                return
            } catch (e) {
                keys = Object.keys(m).sort((a, b) => (m[b].t || 0) - (m[a].t || 0))
                if (keys.length <= 1) return
                keys.slice(Math.max(1, Math.floor(keys.length * 0.7))).forEach((k) => delete m[k])
            }
        }
    } catch (e) {}
}

addPropertyControls(MosaKitchenStudioPro, {
    startShape: { type: ControlType.Enum, title: "Forme de départ", options: ["rect", "square", "L", "U", "angled"], optionTitles: ["Rectangle", "Carré", "En L", "En U", "Pan coupé"], defaultValue: "rect" },
    startStep: { type: ControlType.Enum, title: "Étape d’arrivée", options: ["room", "fit"], optionTitles: ["Plan de la pièce", "Aménagement"], defaultValue: "room", displaySegmentedControl: true },
    defaultLang: { type: ControlType.Enum, title: "Langue", options: ["fr", "en"], optionTitles: ["Français", "English"], defaultValue: "fr", displaySegmentedControl: true },
    whatsappUrl: { type: ControlType.String, title: "WhatsApp", defaultValue: "https://wa.me/212662585897" },
    homeUrl: { type: ControlType.String, title: "Lien retour", defaultValue: ROUTES.home },
    spaceUrl: { type: ControlType.String, title: "Mon espace", defaultValue: ROUTES.space },
    showPrices: { type: ControlType.Boolean, title: "Afficher les prix", defaultValue: true },
    priceFactor: { type: ControlType.Number, title: "Coefficient prix", defaultValue: 1, min: 0.5, max: 3, step: 0.05 },
    currency: { type: ControlType.String, title: "Devise", defaultValue: "DH" },
    installPct: { type: ControlType.Number, title: "Pose (%)", defaultValue: 8, min: 0, max: 30, step: 1 },
    vatPct: { type: ControlType.Number, title: "TVA (%)", defaultValue: 20, min: 0, max: 30, step: 1 },
})
