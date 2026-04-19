import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "What to Expect on the Day of Your Estate Sale in Leawood, KS | BB Realty & Auctions",
  description: "A detailed walkthrough of what estate sale day looks like in Leawood, KS. BB Realty & Auctions explains the timeline, what sellers should do, and how to prepare.",
  alternates: { canonical: "https://busybeever.com/what-to-expect-on-the-day-of-your-estate-sale-in-leawood-ks/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="What to Expect on the Day of Your Estate Sale in Leawood, KS"
      slug="what-to-expect-on-the-day-of-your-estate-sale-in-leawood-ks"
      intro="Sale day is when all of the preparation comes together. For sellers experiencing their first estate sale, knowing what to expect helps you feel calm and confident. Here's a detailed look at how sale day typically unfolds."
      sections={[
        { heading: "Early Morning Preparation (4:30 AM – 8:00 AM)", content: "Our staff arrives early — typically around 4:30 AM — to verify all advertising, check signage, and confirm everything is in order. We place signs directing buyers to the address. We handle any last-minute staging questions and staff key areas of the sale for crowd management and security." },
        { heading: "Before the Doors Open", content: "Before opening time, a crowd of early buyers typically forms outside. Our team talks with the crowd, explains what's inside, and answers questions. This creates a positive, organized atmosphere before the rush begins." },
        { heading: "The Sale in Progress", content: "Once the doors open, our staff positions throughout the property to assist buyers, answer questions, and monitor valuable items. We handle all transactions, manage the checkout area, and keep the loading zone clear for heavy item removal." },
        { heading: "Handling Questions and Pricing", content: "Our staff is empowered to negotiate on appropriately priced items. If an item is clearly overpriced relative to interest, we may adjust in real time. Our goal is to sell — not to hold firm on pricing that prevents transactions." },
        { heading: "What Sellers Should Do on Sale Day", content: "Take the day off. Seriously. Sellers who walk the sale during peak hours can unintentionally create awkward dynamics. Buyers feel more relaxed when the previous owner isn't watching. Let us manage the day — that's what you hired us for. We'll give you a full update after." },
        { heading: "After the Sale", content: "Once the doors close, our team tallies transactions, coordinates with remaining buyers for large item pickup, and begins the post-sale cleanup process. You'll receive your settlement report and check within the agreed timeframe." }
      ]}
      relatedLinks={[
        { label: "Leawood, KS Auction Services", href: "/leawood-ks" },
        { label: "Estate Sales Process", href: "/our-services/estate-sales" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}
