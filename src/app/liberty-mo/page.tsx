import type { Metadata } from "next";
import LocationPage, { generateLocationMetadata } from "@/components/LocationPage";

export const metadata: Metadata = generateLocationMetadata({
  cityName: "Liberty",
  state: "MO",
  slug: "liberty-mo",
});

export default function Page() {
  return (
    <LocationPage
      cityName="Liberty"
      state="MO"
      slug="liberty-mo"
      intro="Liberty, MO is one of the Kansas City metro's most vibrant communities, and BB Realty & Auctions is proud to serve it with professional auction and liquidation services. Whether you're managing a family estate, selling farm equipment, or liquidating a business, our licensed auctioneers and certified appraisers deliver results you can count on."
      specialty="Liberty has a strong agricultural heritage and is surrounded by farms and rural properties. Our team has experience with both residential estate sales and rural farm auctions in the Clay County area, giving us unique insight into what buyers in this market are looking for."
      nearbyAreas={["Kearney, MO", "Smithville, MO", "Excelsior Springs, MO", "Holt, MO", "Kansas City, MO", "North Kansas City, MO", "Gladstone, MO", "Platte City, MO"]}
    />
  );
}
