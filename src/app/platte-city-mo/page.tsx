import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Platte City",
  state: "MO",
  slug: "platte-city-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Platte City"
      state="MO"
      slug="platte-city-mo"
      intro="Platte City is the county seat of Platte County, MO — a growing area northwest of Kansas City with a mix of residential neighborhoods and agricultural land. BB Realty & Auctions serves Platte City with professional estate auctions, farm auctions, vehicle sales, and business liquidations."
      specialty="Platte County has seen significant growth in recent years, and we serve both longtime area residents managing family estates and newer residents who need efficient liquidation services. Our knowledge of the local market ensures accurate valuations and strong buyer turnout."
      nearbyAreas={["Parkville, MO", "Riverside, MO", "Smithville, MO", "Liberty, MO", "Kansas City, MO", "Leavenworth, KS", "Lansing, KS"]}
    />
  );
}
