import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Gardner",
  state: "KS",
  slug: "gardner-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Gardner"
      state="KS"
      slug="gardner-ks"
      intro="Gardner, KS is one of Johnson County's fastest-growing cities, located along the I-35 corridor southwest of Kansas City. BB Realty & Auctions serves Gardner and surrounding communities with estate auctions, business liquidations, and vehicle sales."
      
      nearbyAreas={["Olathe, KS", "Spring Hill, KS", "Edgerton, KS", "Overland Park, KS", "Louisburg, KS"]}
    />
  );
}
