import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Lawrence",
  state: "KS",
  slug: "lawrence-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Lawrence"
      state="KS"
      slug="lawrence-ks"
      intro="Lawrence, KS — home to the University of Kansas — is a vibrant city with a unique mix of academic, agricultural, and arts culture. BB Realty & Auctions serves Lawrence and Douglas County with professional estate auctions, business liquidations, and farm equipment sales."
      
      nearbyAreas={["Topeka, KS", "Olathe, KS", "Ottawa, KS", "Eudora, KS", "Lecompton, KS", "Kansas City, KS"]}
    />
  );
}
