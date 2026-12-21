import type { NextConfig } from "next";
import { FRAMER_BASE, FRAMER_PAGES, ROUTES } from "./lib/routes";

// The Mosa components were written as Framer code components and import from
// "framer". Outside Framer, that import points at lib/framer.ts (also mapped in
// tsconfig "paths"), which provides the three things they use.
const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      framer: "./lib/framer.ts",
    },
  },

  // Old Framer links (/mosa-website/services, /mosa-website/mon-espace/favoris…)
  // go to the same page at its new address. The addresses come from lib/routes.ts.
  async redirects() {
    const pages = Object.entries(FRAMER_PAGES).map(([oldPath, name]) => {
      const to = ROUTES[name];
      return to === "/"
        ? { source: `${FRAMER_BASE}/${oldPath}`, destination: to, permanent: true }
        : { source: `${FRAMER_BASE}/${oldPath}/:rest*`, destination: `${to}/:rest*`, permanent: true };
    });
    return [{ source: FRAMER_BASE, destination: ROUTES.home, permanent: true }, ...pages];
  },
};

export default nextConfig;
