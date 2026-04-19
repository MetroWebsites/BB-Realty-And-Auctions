import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Raytown",
  state: "MO",
  slug: "raytown-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Raytown"
      state="MO"
      slug="raytown-mo"
      intro="Raytown, MO is a southeastern Kansas City suburb with deep roots and a strong sense of community. BB Realty & Auctions has conducted multiple successful auctions in Raytown and serves the area with professional estate auctions, picker sales, and business liquidations."
      specialty="Raytown is known for its treasure-hunt-style picker sales and established estate auctions. Our most recent Raytown picker sale attracted hundreds of bidders looking for tools, antiques, collectibles, and household goods. We know this market well."
      nearbyAreas={["Independence, MO", "Lee's Summit, MO", "Blue Springs, MO", "Grandview, MO", "Kansas City, MO"]}
    />
  );
}
