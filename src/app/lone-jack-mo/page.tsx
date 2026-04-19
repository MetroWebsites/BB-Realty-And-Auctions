import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Lone Jack",
  state: "MO",
  slug: "lone-jack-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Lone Jack"
      state="MO"
      slug="lone-jack-mo"
      intro="Lone Jack, MO — a rural community in Jackson County — sits in the heart of farmland east of Lee's Summit. BB Realty & Auctions serves Lone Jack with farm equipment auctions, estate sales, and rural property liquidations."
      
      nearbyAreas={["Lee's Summit, MO", "Pleasant Hill, MO", "Greenwood, MO", "Independence, MO", "Harrisonville, MO"]}
    />
  );
}
