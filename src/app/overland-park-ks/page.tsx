import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Overland Park",
  state: "KS",
  slug: "overland-park-ks",
  metaDescription:
    "BB Realty & Auctions serves Overland Park, KS with professional estate auctions, business liquidations, and vehicle auctions. Office at 8101 College Blvd Suite 100, Overland Park, KS 66210. Call (816) 820-1124.",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Overland Park"
      state="KS"
      slug="overland-park-ks"
      intro="BB Realty & Auctions maintains an office in Overland Park, KS at 8101 College Blvd Suite 100, making us one of the most accessible auction companies in Johnson County. We serve Overland Park with professional estate auctions, business liquidations, vehicle auctions, and real estate auctions. Whether you need to liquidate a high-value estate, a commercial space, or a vehicle collection, our team delivers results."
      specialty="Overland Park is home to many successful professionals, growing businesses, and established families — all of whom occasionally need to liquidate assets efficiently. Our certified appraisers understand the local market and can accurately value everything from modern home furnishings and collectibles to business equipment and commercial assets."
      nearbyAreas={["Olathe, KS", "Lenexa, KS", "Shawnee, KS", "Leawood, KS", "Prairie Village, KS", "Merriam, KS", "Mission Hills, KS", "Gardner, KS", "Kansas City, KS"]}
    />
  );
}
