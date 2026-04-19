import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "How Estate Liquidation Works: A Real Auction Story from Kearney, MO | BB Realty & Auctions",
  description: "A real story of estate liquidation from Kearney, MO. BB Realty & Auctions walks through how a family handled a large estate sale with professional auction services.",
  alternates: { canonical: "https://busybeever.com/how-estate-liquidation-works-a-real-auction-story-from-kearney-mo/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="How Estate Liquidation Works: A Real Auction Story from Kearney, MO"
      slug="how-estate-liquidation-works-a-real-auction-story-from-kearney-mo"
      intro="Estate liquidation can feel overwhelming when you're standing inside a house full of decades worth of belongings and don't know where to start. This real story from Kearney, MO illustrates how the process unfolds when you work with a professional auction company."
      sections={[
        { heading: "The Situation", content: "A family in Kearney reached out after losing their father. The property included a farmhouse full of furniture and collectibles, an outbuilding with tools and shop equipment, and several vehicles and trailers. The family lived out of state and needed everything handled efficiently." },
        { heading: "The Consultation", content: "Our team visited the property within the week. We walked through every room and outbuilding with the family representative, cataloged the major items, and explained what we could realistically expect at auction. We answered every question the family had before discussing next steps." },
        { heading: "The Preparation", content: "Over the following week, our staff returned to photograph and catalog items professionally. High-value pieces were identified, cleaned for photography, and described accurately. The auction was listed across multiple platforms with clear photos and detailed descriptions." },
        { heading: "Auction Day", content: "The live auction drew strong attendance from local buyers, collectors, and farm equipment buyers from across the region. An online bidding component extended reach to buyers who couldn't attend in person. Several pieces drew competitive bidding that exceeded the family's initial expectations." },
        { heading: "Settlement", content: "Within the agreed timeframe, we provided the family with a complete settlement report and issued payment. The property was cleared of sold items by buyers, and the family was able to move forward with the property sale knowing the estate had been handled with care and professionalism." }
      ]}
      relatedLinks={[
        { label: "Estate Liquidation Services", href: "/estate-liquidation-services" },
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "About Us", href: "/about-us" }
      ]}
    />
  );
}
