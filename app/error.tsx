"use client";

import { MosaErrorLuxury } from "@/components/mosa/client";
import SiteShell from "@/components/site/SiteShell";

// Shown when a page crashes (Framer's /502 page), with the site's top bar and footer.
// Title copied from Framer. An error page cannot export metadata, so the title
// and noindex are written here (React moves them into the page head).
export default function ErrorPage() {
  return (
    <SiteShell>
      <title>Service momentanément indisponible | Mosa Cucina</title>
      <meta name="robots" content="noindex, nofollow" />
      <MosaErrorLuxury code="502" defaultLang="fr" />
    </SiteShell>
  );
}
