import type { Metadata } from "next";
import { MosaServicesKinetic } from "@/components/mosa/client";

// Title and description copied from the Framer page settings.
export const metadata: Metadata = {
  title: "Services & Savoir-Faire Ébénisterie | Mosa Cucina",
  description:
    "Découvrez nos pôles d'expertise en cuisines sur-mesure, dressings parentaux et agencements architecturaux au Maroc. 10 ans de garantie.",
};

export default function Page() {
  return <MosaServicesKinetic defaultLang="fr" whatsapp="212662585897" />;
}
