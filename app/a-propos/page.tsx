import type { Metadata } from "next";
import { MosaAboutRk } from "@/components/mosa/client";

// Title and description copied from the Framer page settings.
export const metadata: Metadata = {
  title: "À propos | Mosa Cucina",
  description:
    "Mosa Cucina dessine des cuisines, des dressings et du mobilier sur mesure, puis les réalise à la main, chez vous, au Maroc. Découvrez notre façon de travailler, nos engagements et l’équipe.",
};

export default function Page() {
  return <MosaAboutRk defaultLang="fr" whatsapp="212662585897" />;
}
