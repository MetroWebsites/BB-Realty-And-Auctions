import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "NE KC Metro",
  state: "Area",
  slug: "ne-kc-metro",
  metaDescription:
    "BB Realty & Auctions serves the Northeast Kansas City Metro including Excelsior Springs, Richmond, Holt, Buckner, Odessa, Orrick, and surrounding areas. Estate auctions, farm sales, business liquidations. Call (816) 820-1124.",
});

export default function Page() {
  return (
    <LocationPage
      cityName="NE KC Metro"
      state="Area"
      slug="ne-kc-metro"
      intro="The Northeast Kansas City Metro stretches from the eastern suburbs through Clay, Ray, and Lafayette Counties — an area rich with farmland, rural communities, and historic towns. BB Realty & Auctions serves the NE KC Metro with farm auctions, estate sales, and equipment liquidations. Whether you're in Buckner, Excelsior Springs, Richmond, or anywhere in between, our team is ready to help."
      specialty="The NE KC Metro has a strong agricultural character, and many of our most successful farm auctions have taken place in this region. From vintage tractors and farm equipment to rural estates full of tools, collectibles, and antiques, we have the expertise to maximize results for NE KC Metro clients."
      nearbyAreas={["Excelsior Springs, MO", "Buckner, MO", "Odessa, MO", "Richmond, MO", "Orrick, MO", "Holt, MO", "Grain Valley, MO", "Blue Springs, MO", "Independence, MO", "Kearney, MO"]}
    />
  );
}
