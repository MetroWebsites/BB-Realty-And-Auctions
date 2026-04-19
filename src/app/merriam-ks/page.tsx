import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Merriam",
  state: "KS",
  slug: "merriam-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Merriam"
      state="KS"
      slug="merriam-ks"
      intro="Merriam, KS is a centrally located Johnson County city — just a short drive from Kansas City, Overland Park, and Shawnee. BB Realty & Auctions serves Merriam with professional estate auctions, business liquidations, and vehicle sales."
      
      nearbyAreas={["Shawnee, KS", "Prairie Village, KS", "Overland Park, KS", "Lenexa, KS", "Mission, KS"]}
    />
  );
}
