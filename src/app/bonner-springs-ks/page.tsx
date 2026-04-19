import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Bonner Springs",
  state: "KS",
  slug: "bonner-springs-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Bonner Springs"
      state="KS"
      slug="bonner-springs-ks"
      intro="Bonner Springs, KS — located in Wyandotte County along the Kansas River — is a community rich with history and character. BB Realty & Auctions serves Bonner Springs with estate auctions, antique sales, and business liquidations."
      
      nearbyAreas={["Leavenworth, KS", "Lansing, KS", "Kansas City, KS", "Merriam, KS", "Kansas City, MO"]}
    />
  );
}
