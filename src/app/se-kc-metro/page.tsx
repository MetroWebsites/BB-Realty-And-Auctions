import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "SE KC Metro",
  state: "Area",
  slug: "se-kc-metro",
  metaDescription:
    "BB Realty & Auctions serves the Southeast Kansas City Metro including Lee's Summit, Blue Springs, Grain Valley, Greenwood, Lone Jack, Pleasant Hill, and surrounding areas. Call (816) 820-1124.",
});

export default function Page() {
  return (
    <LocationPage
      cityName="SE KC Metro"
      state="Area"
      slug="se-kc-metro"
      intro="The Southeast Kansas City Metro encompasses some of the region's most dynamic communities — from the thriving city of Lee's Summit to the growing suburbs of Blue Springs and Grain Valley. BB Realty & Auctions serves the SE KC Metro with professional estate auctions, farm auctions, business liquidations, and vehicle sales. Our team understands the diversity of this market and delivers results across all asset types."
      specialty="The SE KC Metro offers a unique blend of established suburban neighborhoods and rural properties. From high-end estate sales in Lee's Summit to farm equipment auctions east of Grain Valley, our team has the experience and buyer network to handle it all."
      nearbyAreas={["Lee's Summit, MO", "Blue Springs, MO", "Grain Valley, MO", "Greenwood, MO", "Lone Jack, MO", "Pleasant Hill, MO", "Harrisonville, MO", "Raytown, MO", "Independence, MO", "Odessa, MO"]}
    />
  );
}
