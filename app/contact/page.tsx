import type { Metadata } from "next";
import { MosaContactRk } from "@/components/mosa/client";

// Title from the Framer page settings; the description is rewritten
// (Framer's read "Découvrez contact avec Mosa Cucina…").
export const metadata: Metadata = {
  title: "Contact | Mosa Cucina",
  description:
    "Parlez de votre projet avec Mosa Cucina : une cuisine, un dressing ou un meuble pensé autour de votre espace, réalisé à la main chez vous.",
};

export default function Page() {
  return <MosaContactRk defaultLang="fr" whatsapp="212662585897" />;
}
