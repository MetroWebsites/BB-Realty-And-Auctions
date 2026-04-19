import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Smithville",
  state: "MO",
  slug: "smithville-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Smithville"
      state="MO"
      slug="smithville-mo"
      intro="Smithville, MO sits just north of Liberty in Clay County — a growing community surrounded by farms, lakes, and established neighborhoods. BB Realty & Auctions provides full-service auction and liquidation services for Smithville residents and businesses, handling everything from estate auctions to farm equipment sales."
      specialty="The Smithville Lake area attracts both rural and suburban property owners, and our auctions reflect that mix — from antique farm equipment and tools to modern household estates. We've conducted multiple successful auctions in the Smithville area and know how to connect sellers with the right buyers."
      nearbyAreas={["Liberty, MO", "Kearney, MO", "Platte City, MO", "Holt, MO", "Excelsior Springs, MO", "Gladstone, MO", "Kansas City, MO"]}
    />
  );
}
