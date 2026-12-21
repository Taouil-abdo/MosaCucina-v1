// Stand-in for the "framer" package. The Mosa components import from "framer";
// in this Next.js site that import resolves here (tsconfig "paths", next.config).

type Controls = Record<string, any>

const registry = new WeakMap<object, Controls>()

export function addPropertyControls(component: object, controls: Controls) {
    registry.set(component, { ...(registry.get(component) ?? {}), ...controls })
}

export function getPropertyControls(component: object): Controls {
    return registry.get(component) ?? {}
}

/** The defaultValue of every property control, as Framer passes them on a fresh instance. */
export function defaultProps(component: object): Record<string, unknown> {
    const out: Record<string, unknown> = {}
    for (const [key, control] of Object.entries(getPropertyControls(component))) {
        if (control && "defaultValue" in control) out[key] = control.defaultValue
    }
    return out
}

export const ControlType = {
    Boolean: "boolean",
    Number: "number",
    String: "string",
    Color: "color",
    Enum: "enum",
    Image: "image",
    ResponsiveImage: "responsiveimage",
    File: "file",
    Link: "link",
    Date: "date",
    Font: "font",
    Object: "object",
    Array: "array",
    ComponentInstance: "componentinstance",
    EventHandler: "eventhandler",
    Transition: "transition",
    BoxShadow: "boxshadow",
    Padding: "padding",
    BorderRadius: "borderradius",
    Border: "border",
    Cursor: "cursor",
    Gap: "gap",
    FusedNumber: "fusednumber",
} as const

export const RenderTarget = {
    canvas: "CANVAS",
    export: "EXPORT",
    thumbnail: "THUMBNAIL",
    preview: "PREVIEW",
    /** The local preview behaves like the published site. */
    current: () => "PREVIEW" as string,
    hasRestrictions: () => false,
}
