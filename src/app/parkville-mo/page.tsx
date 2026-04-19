import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Parkville",
  state: "MO",
  slug: "parkville-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Parkville"
      state="MO"
      slug="parkville-mo"
      intro="Parkville, MO — known for its charming downtown, Park University, and beautiful Missouri River views — is a community with strong character and distinctive character. BB Realty & Auctions serves Parkville and Platte County with full-service estate auctions, business liquidations, and specialty item sales."
      specialty="Parkville's mix of historic properties and modern homes often yields estate sales rich with antiques, collectibles, and quality home furnishings. Our certified appraisers are experienced in identifying high-value items that might be overlooked without professional assessment."
      nearbyAreas={["Platte City, MO", "Kansas City, MO", "North Kansas City, MO", "Riverside, MO", "Weston, MO", "Leavenworth, KS"]}
    />
  );
}
