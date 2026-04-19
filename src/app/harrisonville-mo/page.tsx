import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Harrisonville",
  state: "MO",
  slug: "harrisonville-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Harrisonville"
      state="MO"
      slug="harrisonville-mo"
      intro="Harrisonville — the county seat of Cass County, MO — sits just south of the Kansas City metro, surrounded by farmland and rural properties. BB Realty & Auctions serves Harrisonville and Cass County with farm auctions, estate liquidations, and business sales."
      specialty="Cass County has a strong agricultural identity, and our team regularly conducts farm and estate auctions in the Harrisonville area. Whether you're selling farm equipment, a residential estate, or a rural property, we understand the Cass County market."
      nearbyAreas={["Pleasant Hill, MO", "Peculiar, MO", "Belton, MO", "Raymore, MO", "Grandview, MO", "Lee's Summit, MO"]}
    />
  );
}
