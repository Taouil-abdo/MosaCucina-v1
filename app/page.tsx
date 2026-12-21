import { MosaHomeMotion } from "@/components/mosa/client";

// Same settings as the home page in Framer; the 3D model now loads from this site.
export default function Home() {
  return (
    <MosaHomeMotion
      defaultLang="fr"
      whatsapp="212662585897"
      modelUrl="/models/mosa-kitchen.glb"
    />
  );
}
