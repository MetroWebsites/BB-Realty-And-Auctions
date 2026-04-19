import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Cleveland",
  state: "MO",
  slug: "cleveland-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Cleveland"
      state="MO"
      slug="cleveland-mo"
      intro="Cleveland, MO — located in Cass County — is a small community surrounded by farmland and rural properties. BB Realty & Auctions serves Cleveland and the surrounding Cass County area with farm auctions and estate sales."
      
      nearbyAreas={["Harrisonville, MO", "Peculiar, MO", "Belton, MO", "Raymore, MO", "Kansas City, MO"]}
    />
  );
}
