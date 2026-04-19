import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Holt",
  state: "MO",
  slug: "holt-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Holt"
      state="MO"
      slug="holt-mo"
      intro="Holt, MO — located in Clay County just north of the Kansas City metro — sits in the heart of Missouri farm country. BB Realty & Auctions serves Holt with estate auctions, farm equipment sales, and rural property liquidations."
      
      nearbyAreas={["Liberty, MO", "Smithville, MO", "Excelsior Springs, MO", "Kearney, MO", "Richmond, MO"]}
    />
  );
}
