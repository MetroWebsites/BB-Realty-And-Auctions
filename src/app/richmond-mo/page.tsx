import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Richmond",
  state: "MO",
  slug: "richmond-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Richmond"
      state="MO"
      slug="richmond-mo"
      intro="Richmond — the county seat of Ray County, MO — is a historic small city in northwest Missouri. BB Realty & Auctions serves Richmond and Ray County with estate auctions, farm equipment sales, and business liquidations."
      
      nearbyAreas={["Excelsior Springs, MO", "Kearney, MO", "Liberty, MO", "Holt, MO", "Lexington, MO"]}
    />
  );
}
