import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Ottawa",
  state: "KS",
  slug: "ottawa-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Ottawa"
      state="KS"
      slug="ottawa-ks"
      intro="Ottawa — the county seat of Franklin County, KS — is a historic city with strong agricultural roots and a vibrant community. BB Realty & Auctions serves Ottawa and Franklin County with farm auctions, estate sales, and business liquidations."
      
      nearbyAreas={["Paola, KS", "Osawatomie, KS", "Louisburg, KS", "Lawrence, KS", "Topeka, KS"]}
    />
  );
}
