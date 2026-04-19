import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Excelsior Springs",
  state: "MO",
  slug: "excelsior-springs-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Excelsior Springs"
      state="MO"
      slug="excelsior-springs-mo"
      intro="Excelsior Springs, MO — known for its historic mineral springs and beautifully preserved architecture — is a community rich with history and character. BB Realty & Auctions serves Excelsior Springs with estate auctions, antique sales, and farm equipment liquidations."
      specialty="Excelsior Springs has some of the most interesting estate contents we encounter — with homes that have been in families for generations, often featuring genuine antiques, historic items, and quality collectibles."
      nearbyAreas={["Kearney, MO", "Liberty, MO", "Holt, MO", "Richmond, MO", "Buckner, MO"]}
    />
  );
}
