import type { Metadata } from "next";
import { MosaErrorLuxury } from "@/components/mosa/client";
import SiteShell from "@/components/site/SiteShell";

// Shown for any address that does not exist (Framer's /404 page), with the site's
// top bar and footer. Title and description copied from Framer.
export const metadata: Metadata = {
  title: "Page introuvable | Mosa Cucina",
  description: "La page Mosa Cucina recherchée est introuvable.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <SiteShell>
      <MosaErrorLuxury code="404" defaultLang="fr" />
    </SiteShell>
  );
}
