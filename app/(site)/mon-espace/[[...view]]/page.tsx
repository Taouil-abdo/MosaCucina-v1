import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MosaClientSpace } from "@/components/mosa/client";
import { ROUTES } from "@/lib/routes";

// The 9 "Mon espace" pages share one component; the address picks its view.
// Titles and descriptions are copied from the Framer pages. Hidden from Google, as on Framer.
const PAGES = {
  "": { view: "overview", title: "Mon espace", description: "Vos esquisses de cuisine, vos demandes et vos coordonnées, enregistrées sur cet appareil." },
  designs: { view: "designs", title: "Mes esquisses", description: "Les cuisines que vous avez dessinées dans le Studio 3D : ouvrez-les, renommez-les ou envoyez-les à un conseiller." },
  design: { view: "design", title: "Esquisse", description: "Plan, contenu et budget estimé de votre esquisse de cuisine." },
  demandes: { view: "requests", title: "Mes demandes", description: "Les messages envoyés à nos conseillers depuis votre espace." },
  profil: { view: "profile", title: "Profil", description: "Vos coordonnées pour préparer vos messages, et vos données sur cet appareil." },
  favoris: { view: "favorites", title: "Mes favoris", description: "Les réalisations Mosa Cucina que vous avez gardées." },
  visite: { view: "visit", title: "Visite à domicile", description: "Demandez une visite : notre équipe vient prendre les mesures chez vous." },
  suivi: { view: "project", title: "Suivi du projet", description: "Les étapes de votre projet, de l’esquisse à la pièce terminée." },
  aide: { view: "help", title: "Aide", description: "Les réponses aux questions sur Mon espace et votre projet." },
} as const;

type Slug = keyof typeof PAGES;
type Props = { params: Promise<{ view?: string[] }> };

// Only these 9 addresses exist; anything else under /mon-espace is "page not found".
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ view: slug ? [slug] : [] }));
}

async function pageFor(params: Props["params"]) {
  const parts = (await params).view ?? [];
  const slug = (parts.join("/") as Slug) ?? "";
  return parts.length <= 1 && slug in PAGES ? PAGES[slug] : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await pageFor(params);
  if (!page) return {};
  return {
    title: `${page.title} | Mosa Cucina`,
    description: page.description,
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const page = await pageFor(params);
  if (!page) notFound();
  return (
    <MosaClientSpace
      view={page.view}
      defaultLang="fr"
      whatsappUrl="https://wa.me/212662585897"
      studioUrl={ROUTES.studio}
      studioProUrl={ROUTES.studio}
      realisationsUrl={ROUTES.realisations}
      basePath={ROUTES.space}
      sample={false}
    />
  );
}
