import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Business Liquidation Auctions in Kansas City: How They Work | BB Realty & Auctions",
  description: "How do business liquidation auctions work in Kansas City? BB Realty & Auctions explains the process from initial walkthrough to final settlement for commercial liquidations.",
  alternates: { canonical: "https://busybeever.com/business-liquidation-auctions-in-kansas-city-how-they-work-and-why-businesses-choose-auctions/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Business Liquidation Auctions in Kansas City: How They Work"
      slug="business-liquidation-auctions-in-kansas-city-how-they-work-and-why-businesses-choose-auctions"
      intro="Business liquidation auctions are a structured, effective way to convert commercial assets into cash. Whether you're closing a retail store, winding down a restaurant, or liquidating a construction company, understanding how the process works helps you make informed decisions."
      sections={[
        { heading: "Step 1: Consultation and Asset Assessment", content: "Every business liquidation begins with a walkthrough. Our team catalogs all assets — inventory, equipment, furniture, vehicles, fixtures — and provides a realistic picture of what each is worth at auction. This assessment shapes the recommended auction format and timeline." },
        { heading: "Step 2: Choosing the Right Auction Format", content: "Depending on the type of business and assets involved, we may recommend an on-site live auction, an online auction, or a combination. Equipment and vehicles often perform well online due to regional buyer reach. Retail inventory and fixtures may work better in a live format." },
        { heading: "Step 3: Marketing to the Right Buyers", content: "Business liquidations require targeted marketing. Equipment buyers, retail resellers, restaurant suppliers, and contractors all have different acquisition behaviors. We market to the specific buyer communities most likely to generate competitive bidding on your assets." },
        { heading: "Step 4: Managing the Sale", content: "On auction day, our team handles everything — bidder registration, auction management, transaction processing, and buyer coordination. You don't have to be present to manage the process." },
        { heading: "Step 5: Settlement and Closeout", content: "After the sale, we coordinate buyer pickups, process payments, and issue your settlement report. The facility is cleared as buyers collect their purchases, and any remaining items can be addressed through secondary channels or cleanout services." }
      ]}
      relatedLinks={[
        { label: "Business Liquidation Services", href: "/business-liquidation" },
        { label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}
