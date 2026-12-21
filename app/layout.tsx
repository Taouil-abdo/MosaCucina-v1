import type { Metadata } from "next";

// Inter, the font of the Services page, used on every page. Self-hosted under its
// real name: the components ask for "Inter" by name, so next/font (which renames
// fonts) is not used.
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/400-italic.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";
import SiteHeader from "@/components/site/SiteHeader";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "Mosa Cucina — Cuisines, dressings et mobilier",
  description: "Des cuisines, dressings et meubles pensés autour de votre espace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>
        <SiteHeader />
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
