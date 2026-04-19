import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Lee's Summit",
  state: "MO",
  slug: "lees-summit-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Lee's Summit"
      state="MO"
      slug="lees-summit-mo"
      intro="Lee's Summit is one of Kansas City's most prosperous suburbs, with a strong economy, excellent schools, and thriving community. BB Realty & Auctions provides professional estate auctions, business liquidations, and vehicle sales for Lee's Summit residents and businesses."
      specialty="The high-income demographics in Lee's Summit often mean estate sales with quality furnishings, art, jewelry, and collectibles that command strong auction prices. Our certified appraisers ensure these items receive the attention and proper valuation they deserve."
      nearbyAreas={["Blue Springs, MO", "Independence, MO", "Raytown, MO", "Greenwood, MO", "Lone Jack, MO", "Pleasant Hill, MO", "Kansas City, MO"]}
    />
  );
}
