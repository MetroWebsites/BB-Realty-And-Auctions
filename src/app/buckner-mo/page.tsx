import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Buckner",
  state: "MO",
  slug: "buckner-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Buckner"
      state="MO"
      slug="buckner-mo"
      intro="Buckner, MO — located in Jackson County along the Missouri River — is a small community with strong agricultural roots. BB Realty & Auctions serves Buckner with estate auctions, farm equipment sales, and business liquidations."
      
      nearbyAreas={["Independence, MO", "Blue Springs, MO", "Odessa, MO", "Grain Valley, MO", "Excelsior Springs, MO"]}
    />
  );
}
