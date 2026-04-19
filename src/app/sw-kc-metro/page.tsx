import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "SW KC Metro",
  state: "Area",
  slug: "sw-kc-metro",
  metaDescription:
    "BB Realty & Auctions serves the Southwest Kansas City Metro including Overland Park, Olathe, Leawood, Lenexa, Shawnee, Prairie Village, Gardner, and surrounding areas. Call (816) 820-1124.",
});

export default function Page() {
  return (
    <LocationPage
      cityName="SW KC Metro"
      state="Area"
      slug="sw-kc-metro"
      intro="The Southwest Kansas City Metro — Johnson County, KS and its surrounding communities — is home to some of the region's most affluent neighborhoods and thriving businesses. BB Realty & Auctions maintains an office in Overland Park and is deeply familiar with the SW KC Metro market. We provide professional estate auctions, business liquidations, vehicle sales, and real estate auctions throughout this area."
      specialty="The high-income demographics of SW KC Metro communities like Leawood, Prairie Village, and Mission Hills often yield estate auctions with premium antiques, jewelry, artwork, and quality furnishings. Our certified appraisers ensure these items are properly valued to maximize results."
      nearbyAreas={["Overland Park, KS", "Olathe, KS", "Leawood, KS", "Lenexa, KS", "Shawnee, KS", "Prairie Village, KS", "Gardner, KS", "Merriam, KS", "Mission Hills, KS", "Stilwell, KS", "Spring Hill, KS"]}
    />
  );
}
