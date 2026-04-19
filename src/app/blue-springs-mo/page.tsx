import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Blue Springs",
  state: "MO",
  slug: "blue-springs-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Blue Springs"
      state="MO"
      slug="blue-springs-mo"
      intro="Blue Springs, MO is a thriving Kansas City suburb in Jackson County — home to over 50,000 residents and a strong community spirit. BB Realty & Auctions provides professional auction and liquidation services for Blue Springs families and businesses."
      specialty="Blue Springs has a strong mix of residential estates and established businesses. Our experience in Jackson County gives us unique insight into the Blue Springs market, helping sellers connect with buyers who are actively looking in this area."
      nearbyAreas={["Independence, MO", "Lee's Summit, MO", "Grain Valley, MO", "Buckner, MO", "Raytown, MO", "Kansas City, MO"]}
    />
  );
}
