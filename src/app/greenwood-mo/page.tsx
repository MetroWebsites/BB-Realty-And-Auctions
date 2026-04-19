import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Greenwood",
  state: "MO",
  slug: "greenwood-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Greenwood"
      state="MO"
      slug="greenwood-mo"
      intro="Greenwood, MO is a small community in Jackson County known for its rural character and close proximity to Lee's Summit. BB Realty & Auctions serves Greenwood with estate auctions, farm sales, and property liquidations."
      
      nearbyAreas={["Lee's Summit, MO", "Lone Jack, MO", "Pleasant Hill, MO", "Raymore, MO", "Blue Springs, MO"]}
    />
  );
}
