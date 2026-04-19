import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Pleasant Hill",
  state: "MO",
  slug: "pleasant-hill-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Pleasant Hill"
      state="MO"
      slug="pleasant-hill-mo"
      intro="Pleasant Hill, MO sits in Cass County just south of Lee's Summit, offering a small-town atmosphere with close proximity to the Kansas City metro. BB Realty & Auctions serves Pleasant Hill with estate auctions, farm equipment sales, and business liquidations."
      
      nearbyAreas={["Lee's Summit, MO", "Harrisonville, MO", "Lone Jack, MO", "Raymore, MO", "Kansas City, MO"]}
    />
  );
}
