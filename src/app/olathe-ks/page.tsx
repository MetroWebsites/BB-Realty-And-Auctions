import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Olathe",
  state: "KS",
  slug: "olathe-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Olathe"
      state="KS"
      slug="olathe-ks"
      intro="Olathe — the county seat of Johnson County, KS — is one of the fastest-growing cities in the Kansas City metro. BB Realty & Auctions serves Olathe with professional estate auctions, farm auctions, vehicle auctions, and business liquidations."
      specialty="As the county seat, Olathe has a diverse mix of residential, commercial, and light industrial properties. Our team has experience in all these asset types and can manage auctions of virtually any scale in the Olathe area."
      nearbyAreas={["Overland Park, KS", "Lenexa, KS", "Shawnee, KS", "Gardner, KS", "Edgerton, KS", "Merriam, KS", "Kansas City, KS"]}
    />
  );
}
