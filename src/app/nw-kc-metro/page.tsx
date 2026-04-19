import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "NW KC Metro",
  state: "Area",
  slug: "nw-kc-metro",
  metaDescription:
    "BB Realty & Auctions provides professional auction and liquidation services throughout the Northwest Kansas City Metro, including Platte City, Smithville, Liberty, Parkville, and surrounding areas. Call (816) 820-1124.",
});

export default function Page() {
  return (
    <LocationPage
      cityName="NW KC Metro"
      state="Area"
      slug="nw-kc-metro"
      intro="The Northwest Kansas City Metro encompasses some of Missouri's fastest-growing communities — from Platte City and Parkville to Smithville and Liberty. BB Realty & Auctions serves the entire NW KC Metro with professional estate auctions, farm auctions, business liquidations, and vehicle sales. Whether you're in Platte County, Clay County, or anywhere in between, our licensed auctioneers and certified appraisers are ready to help you achieve outstanding results."
      specialty="The NW KC Metro has a unique blend of suburban communities, rural farmland, and historic properties. Our team understands this market well — from the established neighborhoods of Liberty and Smithville to the growing developments near Platte City and the agricultural areas to the north."
      nearbyAreas={["Platte City, MO", "Smithville, MO", "Liberty, MO", "Parkville, MO", "Holt, MO", "Kearney, MO", "Gladstone, MO", "Kansas City, MO", "Riverside, MO", "Weston, MO"]}
    />
  );
}
