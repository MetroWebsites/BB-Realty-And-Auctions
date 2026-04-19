import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Lenexa",
  state: "KS",
  slug: "lenexa-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Lenexa"
      state="KS"
      slug="lenexa-ks"
      intro="Lenexa, KS is a thriving Johnson County city with a strong business community, excellent neighborhoods, and convenient access to the entire Kansas City metro. BB Realty & Auctions has extensive experience conducting auctions in Lenexa and throughout Johnson County."
      specialty="Lenexa's growing business community creates frequent opportunities for business liquidations, equipment sales, and commercial asset auctions. We've hosted multiple successful online auctions serving Lenexa buyers and sellers."
      nearbyAreas={["Overland Park, KS", "Shawnee, KS", "Olathe, KS", "Merriam, KS", "Prairie Village, KS", "Kansas City, KS"]}
    />
  );
}
