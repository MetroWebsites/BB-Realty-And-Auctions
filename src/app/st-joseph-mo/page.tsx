import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "St. Joseph",
  state: "MO",
  slug: "st-joseph-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="St. Joseph"
      state="MO"
      slug="st-joseph-mo"
      intro="St. Joseph, MO — located in northwest Missouri — has a rich history and a strong agricultural tradition. BB Realty & Auctions serves St. Joseph and Buchanan County with professional estate auctions, farm auctions, business liquidations, and equipment sales."
      specialty="The St. Joseph area is rich with farm estates, historical antiques, and agricultural equipment. Our team has experience conducting auctions in rural northwest Missouri and understands what buyers in this region are looking for."
      nearbyAreas={["Atchison, KS", "Leavenworth, KS", "Kansas City, MO", "Liberty, MO", "Excelsior Springs, MO", "Cameron, MO"]}
    />
  );
}
