import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Paola",
  state: "KS",
  slug: "paola-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Paola"
      state="KS"
      slug="paola-ks"
      intro="Paola — the county seat of Miami County, KS — is a charming small city surrounded by farmland and rural properties. BB Realty & Auctions serves Paola and Miami County with farm auctions, estate sales, and business liquidations."
      
      nearbyAreas={["Osawatomie, KS", "Louisburg, KS", "Ottawa, KS", "Olathe, KS", "Spring Hill, KS"]}
    />
  );
}
