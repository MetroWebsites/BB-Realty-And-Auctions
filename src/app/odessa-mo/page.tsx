import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Odessa",
  state: "MO",
  slug: "odessa-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Odessa"
      state="MO"
      slug="odessa-mo"
      intro="Odessa, MO is a growing city in Lafayette County, east of the Kansas City metro. BB Realty & Auctions serves Odessa with estate auctions, farm sales, and business liquidations — connecting local sellers with buyers across the broader Kansas City region."
      
      nearbyAreas={["Independence, MO", "Grain Valley, MO", "Blue Springs, MO", "Buckner, MO", "Lexington, MO"]}
    />
  );
}
