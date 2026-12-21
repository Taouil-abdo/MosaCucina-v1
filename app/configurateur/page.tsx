import type { Metadata } from "next";
import { MosaKitchenStudioPro } from "@/components/mosa/client";
import { ROUTES } from "@/lib/routes";

// Title, description and settings copied from the Framer page.
export const metadata: Metadata = {
  title: "Configurer ma cuisine en 3D | Mosa Cucina",
  description:
    "Dessinez votre pièce au centimètre près, murs en biais compris, puis composez et explorez votre cuisine en 3D avant de la partager.",
};

export default function Page() {
  return (
    <MosaKitchenStudioPro
      startShape="rect"
      startStep="room"
      whatsappUrl="https://wa.me/212662585897"
      homeUrl={ROUTES.home}
      spaceUrl={ROUTES.space}
      showPrices
      priceFactor={1}
      currency="DH"
      installPct={8}
      vatPct={20}
    />
  );
}
