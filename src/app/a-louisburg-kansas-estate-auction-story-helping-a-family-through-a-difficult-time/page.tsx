import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "A Louisburg, Kansas Estate Auction Story: Helping a Family Through a Difficult Time | BB Realty & Auctions",
  description: "How BB Realty & Auctions helped a Louisburg, Kansas family liquidate an estate with care, efficiency, and strong results through a professional estate auction.",
  alternates: { canonical: "https://busybeever.com/a-louisburg-kansas-estate-auction-story-helping-a-family-through-a-difficult-time/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="A Louisburg, Kansas Estate Auction Story: Helping a Family Through a Difficult Time"
      slug="a-louisburg-kansas-estate-auction-story-helping-a-family-through-a-difficult-time"
      intro="Estate auctions often happen in the context of a family transition — a loss, a move, or a major life change. This story from Louisburg, Kansas illustrates how a professionally managed auction can make a genuinely difficult situation more manageable."
      sections={[
        { heading: "The Background", content: "A Louisburg family inherited a property from an elderly relative. The home contained antique furniture, collectibles, farm implements, vintage tools, and personal property accumulated over 60+ years. They had no idea where to start." },
        { heading: "The First Call", content: "When they called us, we listened more than we talked. Understanding what the family was going through — emotionally and logistically — shaped how we approached the consultation. We set clear expectations, answered every question, and gave them time to make decisions without pressure." },
        { heading: "Preparing the Estate", content: "Our team sorted, cataloged, and photographed the estate contents over several days. Items were researched for accurate descriptions. The home was staged for optimal auction presentation, and high-value antiques were identified and marketed separately to collectors." },
        { heading: "The Auction", content: "The Louisburg auction drew both local buyers and online bidders. The antiques and collectibles attracted particularly competitive bidding from collectors who'd discovered the sale through our targeted marketing. The farm implements also found motivated buyers from the surrounding agricultural community." },
        { heading: "Moving Forward", content: "With the estate cleared and the settlement complete, the family was able to move forward with the property. They later told us the process felt manageable in large part because they knew they had an experienced team handling every detail." }
      ]}
      relatedLinks={[
        { label: "Louisburg, KS Auction Services", href: "/louisburg-ks" },
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}
