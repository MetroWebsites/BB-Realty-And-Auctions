import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Louisburg",
  state: "KS",
  slug: "louisburg-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Louisburg"
      state="KS"
      slug="louisburg-ks"
      intro="Louisburg, KS is a charming small city in Miami County, KS — surrounded by farms and rural properties. BB Realty & Auctions has conducted successful estate auctions in Louisburg and serves the area with professional farm auctions, estate sales, and liquidation services."
      specialty="The Louisburg area has strong agricultural roots, and our farm auction expertise is well-matched for Miami County clients. We've helped Louisburg-area families liquidate both residential estates and rural farm operations."
      nearbyAreas={["Paola, KS", "Olathe, KS", "Overland Park, KS", "Spring Hill, KS", "Ottawa, KS", "Osawatomie, KS"]}
    />
  );
}
