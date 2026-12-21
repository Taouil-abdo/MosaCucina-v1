import type { Metadata } from "next";
import { MosaInfoPages } from "@/components/mosa/client";
import InfoFrame from "@/components/site/InfoFrame";

// Title and description copied from the Framer page.
export const metadata: Metadata = {
  title: "Confidentialité | Mosa Cucina",
  description:
    "Comment Mosa Cucina traite les informations partagées lors d’une demande ou dans le configurateur.",
};

export default function Page() {
  return (
    <InfoFrame>
      <MosaInfoPages page="Confidentialite" />
    </InfoFrame>
  );
}
