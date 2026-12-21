import type { Metadata } from "next";
import { MosaRealisationsMotion } from "@/components/mosa/client";
import { ROUTES } from "@/lib/routes";

// Title, description and settings copied from the Framer page.
export const metadata: Metadata = {
  title: "Réalisations & Intérieurs d'Exception | Mosa Cucina",
  description:
    "Découvrez notre portfolio de cuisines, dressings et agencements sur-mesure réalisés au Maroc. L'excellence de l'artisanat et des matières nobles.",
};

export default function Page() {
  return (
    <MosaRealisationsMotion
      heroHeadline="Des intérieurs"
      heroHeadline2="qui ont pris vie."
      heroHeadlineEn="Interiors"
      heroHeadline2En="brought to life."
      whatsappUrl="https://wa.me/212662585897"
      contactUrl={ROUTES.contact}
      servicesUrl={ROUTES.services}
      studioUrl={ROUTES.studio}
    />
  );
}
