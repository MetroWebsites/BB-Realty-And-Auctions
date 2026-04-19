import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Lansing",
  state: "KS",
  slug: "lansing-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Lansing"
      state="KS"
      slug="lansing-ks"
      intro="Lansing, KS is a growing community in Leavenworth County, just across the Missouri River from the Kansas City metro. BB Realty & Auctions serves Lansing and Leavenworth County with professional estate auctions, vehicle sales, and business liquidations."
      
      nearbyAreas={["Leavenworth, KS", "Bonner Springs, KS", "Atchison, KS", "Kansas City, KS", "Kansas City, MO"]}
    />
  );
}
