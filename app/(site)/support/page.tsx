import type { Metadata } from "next";
import { MosaInfoPages, MosaTeamGroupe } from "@/components/mosa/client";
import InfoFrame from "@/components/site/InfoFrame";

// Title and description copied from the Framer page. Below the help page, the team section.
export const metadata: Metadata = {
  title: "Support & questions fréquentes | Mosa Cucina",
  description:
    "Conseils pour préparer votre projet, utiliser le configurateur 3D et échanger avec l’équipe Mosa Cucina.",
};

export default function Page() {
  return (
    <>
      <InfoFrame>
        <MosaInfoPages page="Support" />
      </InfoFrame>
      <MosaTeamGroupe defaultLang="fr" />
    </>
  );
}
