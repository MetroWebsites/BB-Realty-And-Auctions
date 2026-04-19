import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Orrick",
  state: "MO",
  slug: "orrick-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Orrick"
      state="MO"
      slug="orrick-mo"
      intro="Orrick, MO — a small community in Ray County along the Missouri River — is surrounded by fertile farmland and rural properties. BB Realty & Auctions serves Orrick and the surrounding area with farm auctions and estate liquidations."
      
      nearbyAreas={["Richmond, MO", "Excelsior Springs, MO", "Buckner, MO", "Lexington, MO", "Kearney, MO"]}
    />
  );
}
