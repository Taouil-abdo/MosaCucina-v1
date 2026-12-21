import type { Metadata } from "next";
import { MosaInfoPages } from "@/components/mosa/client";
import InfoFrame from "@/components/site/InfoFrame";

// Title and description copied from the Framer page.
export const metadata: Metadata = {
  title: "Mentions légales | Mosa Cucina",
  description: "Informations sur l’éditeur, les contenus et l’hébergement du site Mosa Cucina.",
};

export default function Page() {
  return (
    <InfoFrame>
      <MosaInfoPages page="Mentions" />
    </InfoFrame>
  );
}
