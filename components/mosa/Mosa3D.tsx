// Shared 3D kit for the Mosa Cucina pages: three.js loading, studio set-up,
// hand-drawn material textures (walnut, oak, marble, stone) and the three
// pieces the studio makes (kitchen island, wardrobe, bookcase).
// three.js loads at run time from esm.sh; a page that cannot load it keeps its still fallback.

export const THREE_URL = "https://esm.sh/three@0.170.0"

export type Kit = { THREE: any; RoomEnvironment: any | null; RoundedBox: any | null }

let kitPromise: Promise<Kit> | null = null

export function loadKit(): Promise<Kit> {
    if (!kitPromise) {
        const extra = (path: string) =>
            import(/* @vite-ignore */ /* webpackIgnore: true */ THREE_URL + path).catch(() => null)
        kitPromise = Promise.all([
            import(/* @vite-ignore */ /* webpackIgnore: true */ THREE_URL),
            extra("/examples/jsm/environments/RoomEnvironment.js"),
            extra("/examples/jsm/geometries/RoundedBoxGeometry.js"),
        ]).then(([THREE, env, rounded]: any[]) => ({
            THREE,
            RoomEnvironment: env ? env.RoomEnvironment : null,
            RoundedBox: rounded ? rounded.RoundedBoxGeometry : null,
        }))
        kitPromise.catch(() => {
            kitPromise = null
        })
    }
    return kitPromise
}

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const smooth = (a: number, b: number, v: number) => {
    const t = clamp01((v - a) / (b - a))
    return t * t * (3 - 2 * t)
}
export const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

export function seeded(seed: number) {
    let a = seed >>> 0
    return () => {
        a = (a + 0x6d2b79f5) >>> 0
        let t = a
        t = Math.imul(t ^ (t >>> 15), t | 1)
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

/* ---------- textures, drawn once on a canvas ---------- */

type Draw = (g: CanvasRenderingContext2D, s: number) => void

function canvasTexture(THREE: any, size: number, draw: Draw, repeat?: [number, number]) {
    const c = document.createElement("canvas")
    c.width = size
    c.height = size
    const g = c.getContext("2d") as CanvasRenderingContext2D
    draw(g, size)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.wrapS = THREE.RepeatWrapping
    t.wrapT = THREE.RepeatWrapping
    t.anisotropy = 8
    if (repeat) t.repeat.set(repeat[0], repeat[1])
    return t
}

const wood = (base: string, dark: string, seed: number): Draw => (g, s) => {
    const r = seeded(seed)
    g.fillStyle = base
    g.fillRect(0, 0, s, s)
    for (let i = 0; i < 16; i++) {
        g.fillStyle = "rgba(" + dark + "," + (0.04 + r() * 0.09).toFixed(3) + ")"
        g.fillRect(r() * s, 0, 6 + r() * 38, s)
    }
    for (let i = 0; i < 240; i++) {
        const x = r() * s
        const amp = 1.5 + r() * 6
        const f = 0.004 + r() * 0.012
        const ph = r() * 6.28
        g.strokeStyle = "rgba(" + dark + "," + (0.05 + r() * 0.2).toFixed(3) + ")"
        g.lineWidth = 0.4 + r() * 1.5
        g.beginPath()
        for (let y = -8; y <= s + 8; y += 8) {
            const xx = x + Math.sin(y * f + ph) * amp
            if (y === -8) g.moveTo(xx, y)
            else g.lineTo(xx, y)
        }
        g.stroke()
    }
}

const marble = (seed: number): Draw => (g, s) => {
    const r = seeded(seed)
    const grd = g.createLinearGradient(0, 0, s, s)
    grd.addColorStop(0, "#F4F1EB")
    grd.addColorStop(1, "#E8E3D9")
    g.fillStyle = grd
    g.fillRect(0, 0, s, s)
    for (let i = 0; i < 36; i++) {
        const x = r() * s
        const y = r() * s
        const rad = 30 + r() * 120
        const rg = g.createRadialGradient(x, y, 0, x, y, rad)
        rg.addColorStop(0, "rgba(206,199,187," + (0.1 + r() * 0.12).toFixed(3) + ")")
        rg.addColorStop(1, "rgba(206,199,187,0)")
        g.fillStyle = rg
        g.fillRect(x - rad, y - rad, rad * 2, rad * 2)
    }
    g.save()
    g.translate(s / 2, s / 2)
    g.rotate(-0.62)
    g.translate(-s / 2, -s / 2)
    for (let v = 0; v < 7; v++) {
        let x = -s * 0.2 + r() * s * 1.4
        let y = -s * 0.3
        const drift = (r() - 0.5) * 2
        g.beginPath()
        g.moveTo(x, y)
        while (y < s * 1.3) {
            y += 10 + r() * 14
            x += drift * 10 + (r() - 0.5) * 16
            g.lineTo(x, y)
        }
        const w = 0.6 + r() * 2.2
        g.strokeStyle = "rgba(118,110,96," + (0.32 + r() * 0.34).toFixed(3) + ")"
        g.lineWidth = w
        g.shadowColor = "rgba(118,110,96,.5)"
        g.shadowBlur = 4 + r() * 8
        g.stroke()
        g.shadowBlur = 0
        g.strokeStyle = "rgba(184,149,95,.22)"
        g.lineWidth = w * 0.45
        g.stroke()
    }
    g.restore()
}

const stone = (base: string, seed: number): Draw => (g, s) => {
    const r = seeded(seed)
    g.fillStyle = base
    g.fillRect(0, 0, s, s)
    for (let i = 0; i < 2600; i++) {
        const l = r() < 0.5 ? "0,0,0," : "255,255,255,"
        g.fillStyle = "rgba(" + l + (0.02 + r() * 0.05).toFixed(3) + ")"
        g.fillRect(r() * s, r() * s, 1 + r() * 2, 1 + r() * 2)
    }
}

export type Materials = ReturnType<typeof makeMaterials>

export function makeMaterials(THREE: any, o: { phone: boolean; hasEnv: boolean }) {
    const size = o.phone ? 256 : 512
    const walnutMap = canvasTexture(THREE, size, wood("#6E4B31", "38,22,12", 7))
    const oakMap = canvasTexture(THREE, size, wood("#B89C79", "92,66,40", 11))
    const marbleMap = canvasTexture(THREE, size, marble(3))
    const stoneMap = canvasTexture(THREE, size, stone("#DCD5C8", 5), [4, 4])
    const M = (p: any) => new THREE.MeshStandardMaterial(p)
    const metal = o.hasEnv ? 0.92 : 0.45
    return {
        walnut: M({ map: walnutMap, roughness: 0.56 }),
        oak: M({ map: oakMap, roughness: 0.64 }),
        marble: M({ map: marbleMap, roughness: 0.2 }),
        stone: M({ map: stoneMap, roughness: 0.9 }),
        brass: M({ color: "#C49B5C", roughness: 0.3, metalness: metal }),
        olive: M({ color: "#111219", roughness: 0.48 }),
        sage: M({ color: "#8FA0FF", roughness: 0.72 }),
        chalk: M({ color: "#EEEAE0", roughness: 0.6 }),
        ink: M({ color: "#111219", roughness: 0.5 }),
        glass: M({ color: "#2F3A31", roughness: 0.05, metalness: 0.35, transparent: true, opacity: 0.4, depthWrite: false }),
        glow: new THREE.MeshBasicMaterial({ color: "#FFE7BE", toneMapped: false }),
        cloth: [
            M({ color: "#CDBEA3", roughness: 0.95 }),
            M({ color: "#8E9B62", roughness: 0.95 }),
            M({ color: "#3E4A2E", roughness: 0.95 }),
            M({ color: "#E3DCCD", roughness: 0.95 }),
            M({ color: "#9C7A55", roughness: 0.95 }),
        ],
        maps: [walnutMap, oakMap, marbleMap, stoneMap],
    }
}

/* ---------- studio: renderer, scene, environment ---------- */

export function makeStudio(kit: Kit, canvas: HTMLCanvasElement, o: { shadows: boolean; exposure?: number; env?: number }) {
    const { THREE, RoomEnvironment } = kit
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = o.exposure == null ? 1 : o.exposure
    renderer.shadowMap.enabled = o.shadows
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    const scene = new THREE.Scene()
    let envTarget: any = null
    if (RoomEnvironment) {
        try {
            const pm = new THREE.PMREMGenerator(renderer)
            envTarget = pm.fromScene(new RoomEnvironment(), 0.04)
            scene.environment = envTarget.texture
            scene.environmentIntensity = o.env == null ? 0.6 : o.env
            pm.dispose()
        } catch (e) {
            envTarget = null
        }
    }
    let lastW = 0
    let lastH = 0
    let lastR = 0
    return {
        renderer,
        scene,
        hasEnv: !!envTarget,
        /** Matches the drawing buffer to the canvas size; returns [width, height] in CSS pixels. */
        fit(maxRatio: number): [number, number] {
            const w = canvas.clientWidth
            const h = canvas.clientHeight
            const r = Math.min(window.devicePixelRatio || 1, maxRatio)
            if (w !== lastW || h !== lastH || r !== lastR) {
                renderer.setPixelRatio(r)
                renderer.setSize(w, h, false)
                lastW = w
                lastH = h
                lastR = r
            }
            return [w, h]
        },
        dispose() {
            scene.traverse((o: any) => {
                if (o.geometry) o.geometry.dispose()
                const m = o.material
                if (Array.isArray(m)) m.forEach((x) => x.dispose())
                else if (m) m.dispose()
            })
            if (envTarget) envTarget.dispose()
            renderer.dispose()
        },
    }
}

export function shadowSun(THREE: any, scene: any, o: { color: number; intensity: number; pos: [number, number, number]; size: number; shadows: boolean }) {
    const sun = new THREE.DirectionalLight(o.color, o.intensity)
    sun.position.set(o.pos[0], o.pos[1], o.pos[2])
    sun.castShadow = o.shadows
    sun.shadow.mapSize.set(2048, 2048)
    const s = o.size
    sun.shadow.camera.left = -s
    sun.shadow.camera.right = s
    sun.shadow.camera.top = s
    sun.shadow.camera.bottom = -s
    sun.shadow.camera.near = 0.5
    sun.shadow.camera.far = 40
    sun.shadow.bias = -0.0004
    sun.shadow.normalBias = 0.02
    sun.shadow.radius = 4
    scene.add(sun, sun.target)
    return sun
}

/** Frames a camera so that `rect` (CSS px, inside a W x H canvas) shows the scene; the canvas stays unclipped around it. */
export function frameInRect(cam: any, rect: { x: number; y: number; w: number; h: number }, W: number, H: number) {
    cam.aspect = rect.w / Math.max(1, rect.h)
    cam.setViewOffset(rect.w, rect.h, -rect.x, -rect.y, W, H)
    cam.updateProjectionMatrix()
}

/** Camera distance that fits a box of half-width hw and half-height hv into the view. */
export function fitDistance(cam: any, hw: number, hv: number, aspect: number) {
    const v = (cam.fov * Math.PI) / 180
    const tv = Math.tan(v / 2)
    return Math.max(hv / tv, hw / (tv * aspect))
}

/* ---------- builders ---------- */

export type Maker = ReturnType<typeof maker>

export function maker(kit: Kit, shadows: boolean) {
    const { THREE, RoundedBox } = kit
    const cache = new Map<string, any>()
    const boxGeo = (w: number, h: number, d: number, r: number) => {
        const k = "b" + [w, h, d, r].join(",")
        let g = cache.get(k)
        if (!g) {
            const lim = Math.min(w, h, d) / 2 - 0.002
            g = r > 0 && RoundedBox && lim > 0.006 ? new RoundedBox(w, h, d, 2, Math.min(r, lim)) : new THREE.BoxGeometry(w, h, d)
            cache.set(k, g)
        }
        return g
    }
    const cylGeo = (rt: number, rb: number, h: number, seg: number) => {
        const k = "c" + [rt, rb, h, seg].join(",")
        let g = cache.get(k)
        if (!g) {
            g = new THREE.CylinderGeometry(rt, rb, h, seg)
            cache.set(k, g)
        }
        return g
    }
    const place = (parent: any, m: any, x: number, y: number, z: number) => {
        m.position.set(x, y, z)
        m.castShadow = shadows
        m.receiveShadow = shadows
        parent.add(m)
        return m
    }
    return {
        box(parent: any, mat: any, w: number, h: number, d: number, x: number, y: number, z: number, r = 0.012) {
            const m = place(parent, new THREE.Mesh(boxGeo(w, h, d, r), mat), x, y, z)
            m.userData.dims = [w, h, d]
            return m
        },
        cyl(parent: any, mat: any, rt: number, rb: number, h: number, x: number, y: number, z: number, seg = 32) {
            const m = place(parent, new THREE.Mesh(cylGeo(rt, rb, h, seg), mat), x, y, z)
            m.userData.cyl = [rt, rb, h]
            return m
        },
        group(parent?: any) {
            const g = new THREE.Group()
            if (parent) parent.add(g)
            return g
        },
    }
}

/** Kitchen island: fluted walnut body, Calacatta-style marble top with waterfall ends, three stools, two brass pendants. */
export function buildIsland(mk: Maker, M: Materials, o: { stools?: boolean; pendants?: boolean } = {}) {
    const g = mk.group()
    const W = 2.4
    const H = 0.88
    const D = 1.0
    const t = 0.05
    const tw = W + 0.14
    const td = D + 0.14
    mk.box(g, M.ink, W - 0.3, 0.07, D - 0.24, 0, 0.035, 0, 0)
    mk.box(g, M.walnut, tw - 2 * t - 0.02, H - 0.07, D - 0.1, 0, 0.07 + (H - 0.07) / 2, 0)
    const n = 21
    const fw = (tw - 2 * t - 0.06) / n
    for (const side of [1, -1]) {
        for (let i = 0; i < n; i++) {
            const x = -(tw - 2 * t - 0.06) / 2 + fw * (i + 0.5)
            mk.box(g, M.walnut, fw * 0.78, H - 0.14, 0.04, x, 0.07 + (H - 0.07) / 2, side * ((D - 0.1) / 2 + 0.018), 0.018)
        }
    }
    mk.box(g, M.marble, tw, t, td, 0, H + t / 2, 0, 0.01)
    mk.box(g, M.marble, t, H, td, -tw / 2 + t / 2, H / 2, 0, 0.01)
    mk.box(g, M.marble, t, H, td, tw / 2 - t / 2, H / 2, 0, 0.01)
    mk.cyl(g, M.chalk, 0.17, 0.09, 0.09, -0.55, H + t + 0.045, 0.06, 40)
    for (const [x, z] of [[-0.6, 0.02], [-0.5, 0.1], [-0.62, 0.12]]) mk.cyl(g, M.sage, 0.045, 0.045, 0.06, x, H + t + 0.1, z, 16)
    mk.cyl(g, M.olive, 0.055, 0.085, 0.3, 0.62, H + t + 0.15, -0.12, 28)
    mk.cyl(g, M.brass, 0.012, 0.012, 0.36, 0.62, H + t + 0.42, -0.12, 8)
    if (o.stools !== false) {
        for (const x of [-0.72, 0, 0.72]) {
            const z = td / 2 + 0.36
            mk.cyl(g, M.olive, 0.2, 0.19, 0.06, x, 0.7, z, 36)
            for (const [dx, dz] of [[0.12, 0.12], [-0.12, 0.12], [0.12, -0.12], [-0.12, -0.12]]) {
                mk.cyl(g, M.brass, 0.012, 0.014, 0.67, x + dx, 0.335, z + dz, 8)
            }
            mk.box(g, M.brass, 0.25, 0.012, 0.012, x, 0.26, z + 0.12, 0)
        }
    }
    if (o.pendants !== false) {
        for (const x of [-0.62, 0.62]) {
            mk.cyl(g, M.ink, 0.005, 0.005, 0.62, x, 2.38, 0, 6)
            mk.cyl(g, M.brass, 0.045, 0.2, 0.22, x, 1.96, 0, 40)
            const bulb = mk.cyl(g, M.glow, 0.15, 0.15, 0.01, x, 1.845, 0, 32)
            bulb.castShadow = false
        }
    }
    g.userData.top = H + t
    return g
}

/** Wardrobe: olive lacquer carcass, walnut shelves, garments on a brass rail, smoked-glass doors in brass frames (the right one ajar). */
export function buildWardrobe(mk: Maker, M: Materials) {
    const g = mk.group()
    const W = 1.9
    const H = 2.34
    const D = 0.62
    const k = 0.035
    mk.box(g, M.olive, W, H, k, 0, H / 2, -D / 2 + k / 2, 0.006)
    mk.box(g, M.olive, k, H, D, -W / 2 + k / 2, H / 2, 0, 0.006)
    mk.box(g, M.olive, k, H, D, W / 2 - k / 2, H / 2, 0, 0.006)
    mk.box(g, M.olive, W, k, D, 0, H - k / 2, 0, 0.006)
    mk.box(g, M.ink, W - 0.06, 0.08, D - 0.06, 0, 0.04, 0, 0)
    mk.box(g, M.olive, W, k, D, 0, 0.08 + k / 2, 0, 0.006)
    mk.box(g, M.olive, k, H - 0.12, D - 0.04, -0.2, H / 2 + 0.03, 0, 0.006)
    const led = mk.box(g, M.glow, W - 0.12, 0.012, 0.02, 0, H - k - 0.02, D / 2 - 0.08, 0)
    led.castShadow = false
    const lx = (-W / 2 + k - 0.2) / 2
    const lw = -0.2 - k / 2 - (-W / 2 + k)
    for (let i = 0; i < 4; i++) {
        const y = 0.5 + i * 0.46
        mk.box(g, M.walnut, lw - 0.01, 0.03, D - 0.06, lx, y, 0.01, 0.008)
        const stack = 2 + (i % 2)
        for (let s = 0; s < stack; s++) mk.box(g, M.cloth[(i + s) % 5], lw * 0.62, 0.06, D * 0.55, lx, y + 0.045 + s * 0.065, 0.03, 0.02)
    }
    const rx = (W / 2 - k + -0.2 + k / 2) / 2
    const rw = W / 2 - k - (-0.2 + k / 2)
    mk.cyl(g, M.brass, 0.012, 0.012, rw - 0.02, rx, H - 0.32, 0, 10).rotation.z = Math.PI / 2
    for (let i = 0; i < 6; i++) {
        const x = rx - rw / 2 + 0.12 + i * ((rw - 0.24) / 5)
        mk.box(g, M.cloth[i % 5], 0.05, 0.86 + (i % 3) * 0.12, D * 0.62, x, H - 0.36 - (0.86 + (i % 3) * 0.12) / 2, 0, 0.02)
    }
    mk.box(g, M.walnut, rw - 0.04, 0.03, D - 0.06, rx, 0.62, 0.01, 0.008)
    for (let i = 0; i < 3; i++) mk.box(g, M.cloth[(i + 2) % 5], 0.16, 0.12, 0.26, rx - 0.22 + i * 0.24, 0.7, 0.06, 0.03)
    const doorW = W / 2 - 0.01
    const doorH = H - 0.14
    const door = (hinge: number, open: number) => {
        const pivot = mk.group(g)
        pivot.position.set(hinge, 0.1 + doorH / 2, D / 2 + 0.012)
        pivot.rotation.y = open
        const sx = hinge < 0 ? doorW / 2 : -doorW / 2
        const pane = mk.box(pivot, M.glass, doorW - 0.05, doorH - 0.05, 0.008, sx, 0, 0, 0)
        pane.castShadow = false
        const f = 0.022
        mk.box(pivot, M.brass, doorW, f, f, sx, doorH / 2 - f / 2, 0, 0)
        mk.box(pivot, M.brass, doorW, f, f, sx, -doorH / 2 + f / 2, 0, 0)
        mk.box(pivot, M.brass, f, doorH, f, sx - doorW / 2 + f / 2, 0, 0, 0)
        mk.box(pivot, M.brass, f, doorH, f, sx + doorW / 2 - f / 2, 0, 0, 0)
        mk.cyl(pivot, M.brass, 0.01, 0.01, 0.5, sx + (hinge < 0 ? doorW / 2 - 0.08 : -doorW / 2 + 0.08), 0, 0.03, 10)
    }
    door(-W / 2, 0)
    door(W / 2, 0.72)
    return g
}

/** Walnut bookcase with oak back, books, a vase and a brass object. */
export function buildBookcase(mk: Maker, M: Materials, seed = 21) {
    const r = seeded(seed)
    const g = mk.group()
    const W = 1.72
    const H = 2.12
    const D = 0.4
    const k = 0.04
    mk.box(g, M.oak, W - 2 * k, H - 2 * k, 0.02, 0, H / 2, -D / 2 + 0.01, 0)
    mk.box(g, M.walnut, k, H, D, -W / 2 + k / 2, H / 2, 0, 0.008)
    mk.box(g, M.walnut, k, H, D, W / 2 - k / 2, H / 2, 0, 0.008)
    mk.box(g, M.walnut, W, k, D, 0, H - k / 2, 0, 0.008)
    mk.box(g, M.walnut, W, 0.1, D, 0, 0.05, 0, 0.008)
    const shelves = [0.1, 0.6, 1.1, 1.6]
    shelves.forEach((y, i) => {
        if (i > 0) mk.box(g, M.walnut, W - 2 * k, 0.03, D - 0.02, 0, y, 0.0, 0.006)
        let x = -W / 2 + k + 0.06
        const end = W / 2 - k - 0.06
        const gapAt = -W / 2 + (0.35 + r() * 0.4) * W
        while (x < end - 0.05) {
            if (x > gapAt && x < gapAt + 0.3) {
                if (i === 1) {
                    mk.cyl(g, M.chalk, 0.07, 0.05, 0.24, x + 0.12, y + 0.135, 0.02, 28)
                } else if (i === 2) {
                    const s = mk.cyl(g, M.brass, 0.07, 0.07, 0.07, x + 0.12, y + 0.05, 0.02, 32)
                    s.scale.set(1, 1, 1)
                }
                x += 0.34
                continue
            }
            const w = 0.028 + r() * 0.035
            const h = 0.22 + r() * 0.13
            const lean = r() < 0.08
            const b = mk.box(g, M.cloth[Math.floor(r() * 5)], w, h, D * (0.62 + r() * 0.15), x + w / 2, y + 0.015 + h / 2, 0.0, 0.004)
            if (lean) b.rotation.z = -0.22
            x += w + 0.004 + (r() < 0.12 ? 0.04 : 0)
        }
    })
    return g
}
