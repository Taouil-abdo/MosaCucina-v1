import type { Metadata } from "next";
import { MosaInfoPages } from "@/components/mosa/client";
import InfoFrame from "@/components/site/InfoFrame";

// Title and description copied from the Framer page.
export const metadata: Metadata = {
  title: "Cookies | Mosa Cucina",
  description:
    "Informations sur les cookies, le stockage de session et les services externes du site Mosa Cucina.",
};

export default function Page() {
  return (
    <InfoFrame>
      <MosaInfoPages page="Cookies" />
    </InfoFrame>
  );
}
