import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Atchison",
  state: "KS",
  slug: "atchison-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Atchison"
      state="KS"
      slug="atchison-ks"
      intro="Atchison, KS — birthplace of Amelia Earhart and home to Benedictine College — is a historic city on the Missouri River. BB Realty & Auctions serves Atchison and Atchison County with estate auctions, farm equipment sales, and antique liquidations."
      specialty="Atchison's deep historical roots often produce estate auctions rich with antiques, collectibles, and historic items. Our certified appraisers have experience identifying and properly valuing historically significant items."
      nearbyAreas={["Leavenworth, KS", "Lansing, KS", "St. Joseph, MO", "Hiawatha, KS"]}
    />
  );
}
