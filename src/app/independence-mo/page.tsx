import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Independence",
  state: "MO",
  slug: "independence-mo",
  metaDescription:
    "BB Realty & Auctions is a licensed auction company headquartered in Independence, MO. Estate auctions, farm auctions, business liquidations & vehicle auctions. Free consultation — call (816) 820-1124.",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Independence"
      state="MO"
      slug="independence-mo"
      intro="BB Realty & Auctions is headquartered in Independence, MO — making us the local auction company you can trust for estate auctions, farm auctions, business liquidations, and vehicle auctions across the area. Our main office is located at 23208 East US 24 HWY, Building 6, Independence, MO 64056. Whether you're dealing with a loved one's estate, selling farm equipment, liquidating a business, or clearing out a property, our team is ready to help."
      specialty="Independence has a rich history and our team has served countless families and businesses here over the years. From Victorian-era antiques and historic collectibles to modern farm equipment and business inventory, we have the expertise and buyer network to achieve outstanding results for Independence-area clients."
      nearbyAreas={["Blue Springs, MO", "Grain Valley, MO", "Lee's Summit, MO", "Raytown, MO", "Kansas City, MO", "Buckner, MO", "Odessa, MO", "Lone Jack, MO", "Greenwood, MO", "Pleasant Hill, MO"]}
    />
  );
}
