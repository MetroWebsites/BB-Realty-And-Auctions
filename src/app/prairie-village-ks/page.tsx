import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Prairie Village",
  state: "KS",
  slug: "prairie-village-ks",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Prairie Village"
      state="KS"
      slug="prairie-village-ks"
      intro="Prairie Village is one of Johnson County's most established and beloved communities — known for its tree-lined streets, strong sense of community, and long-time residents. BB Realty & Auctions provides professional estate auctions for Prairie Village families and businesses."
      specialty="Prairie Village estates frequently include mid-century antiques, collectibles, and quality household furnishings accumulated over decades. Our team has extensive experience valuing and selling items from established Prairie Village homes."
      nearbyAreas={["Leawood, KS", "Overland Park, KS", "Shawnee Mission, KS", "Mission Hills, KS", "Merriam, KS"]}
    />
  );
}
