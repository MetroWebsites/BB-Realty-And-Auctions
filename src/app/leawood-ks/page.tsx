import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Leawood",
  state: "KS",
  slug: "leawood-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Leawood"
      state="KS"
      slug="leawood-ks"
      intro="Leawood, KS is one of the wealthiest communities in the Kansas City metro — an affluent suburb in Johnson County with beautiful homes, established neighborhoods, and discerning buyers. BB Realty & Auctions provides premium estate auction services for Leawood clients."
      specialty="Leawood estates often feature high-quality antiques, jewelry, artwork, designer furnishings, and collectibles. Our CAGA-certified appraisers specialize in accurately valuing premium items to ensure Leawood sellers receive maximum value at auction."
      nearbyAreas={["Prairie Village, KS", "Overland Park, KS", "Shawnee Mission, KS", "Mission Hills, KS", "Stilwell, KS", "Lenexa, KS"]}
    />
  );
}
