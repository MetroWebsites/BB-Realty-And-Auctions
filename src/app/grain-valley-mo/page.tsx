import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Grain Valley",
  state: "MO",
  slug: "grain-valley-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Grain Valley"
      state="MO"
      slug="grain-valley-mo"
      intro="Grain Valley, MO — one of eastern Jackson County's fastest-growing communities — is a blend of small-town character and modern suburban development. BB Realty & Auctions serves Grain Valley with professional estate sales, farm auctions, and business liquidation services."
      
      nearbyAreas={["Blue Springs, MO", "Independence, MO", "Odessa, MO", "Buckner, MO", "Lee's Summit, MO"]}
    />
  );
}
