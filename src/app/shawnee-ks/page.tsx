import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Shawnee",
  state: "KS",
  slug: "shawnee-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Shawnee"
      state="KS"
      slug="shawnee-ks"
      intro="Shawnee, KS is a large, established Johnson County suburb with a diverse mix of long-time residents, growing families, and active businesses. BB Realty & Auctions serves Shawnee with professional estate auctions, business liquidations, and vehicle sales."
      
      nearbyAreas={["Lenexa, KS", "Overland Park, KS", "Merriam, KS", "Olathe, KS", "Kansas City, KS", "Prairie Village, KS"]}
    />
  );
}
