import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Holden",
  state: "MO",
  slug: "holden-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Holden"
      state="MO"
      slug="holden-mo"
      intro="Holden, MO — located in Johnson County, MO, east of Kansas City — is a small community surrounded by farm country. BB Realty & Auctions serves Holden and Johnson County, MO with farm auctions, estate sales, and equipment liquidations."
      
      nearbyAreas={["Warrensburg, MO", "Harrisonville, MO", "Lone Jack, MO", "Pleasant Hill, MO", "Lee's Summit, MO"]}
    />
  );
}
