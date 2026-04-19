import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Should You List Your Items on Marketplace or With an Auction Company? | BB Realty & Auctions",
  description: "Selling on Facebook Marketplace or choosing a Kansas City auction company? BB Realty & Auctions explains the real differences, pros, cons, and when each approach makes sense.",
  alternates: { canonical: "https://busybeever.com/should-you-list-your-items-on-marketplace-or-with-an-auction-company/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Should You List Your Items on Marketplace or With an Auction Company?"
      slug="should-you-list-your-items-on-marketplace-or-with-an-auction-company"
      intro="When you have items to sell, the DIY route — Facebook Marketplace, Craigslist, or eBay — can seem appealing. No commission, no coordination, just you and your listings. But for most people dealing with a large volume of items, an estate, or high-value assets, the comparison isn't as simple as it looks."
      sections={[
        {
          heading: "The Appeal of DIY Platforms",
          content: "Marketplace-style platforms are free to list on, give you direct control over pricing and negotiation, and can work well for individual items with clear market demand. If you're selling one item you know the value of, posting it yourself is often the right call.",
        },
        {
          heading: "The Limitations of DIY Selling at Scale",
          content: ["Pricing dozens or hundreds of items accurately takes time and expertise", "Coordinating pickups, no-shows, and lowball offers is exhausting", "Your audience is limited to local buyers scrolling at the right time", "High-value or unusual items often get less attention without professional marketing"],
        },
        {
          heading: "What an Auction Company Brings to the Table",
          content: "An experienced auction company provides certified appraisals, professional photography, targeted marketing to an established buyer network, competitive bidding that drives prices up, and complete sale management — from setup through settlement. You don't have to price every item, respond to every inquiry, or coordinate every pickup.",
        },
        {
          heading: "When DIY Makes Sense",
          content: "If you have a small number of items, clear knowledge of their value, and time to manage the process, selling independently can work well. This is especially true for modern electronics, appliances, or everyday items with straightforward pricing.",
        },
        {
          heading: "When an Auction Company Makes Sense",
          content: "For estates, farms, business liquidations, vehicle collections, antiques, firearms, equipment, and large quantities of mixed items, an auction company consistently delivers better results — both financially and in terms of time and stress saved.",
        }
      ]}
      relatedLinks={[
        { label: "Estate Sales Services", href: "/our-services/estate-sales" },
        { label: "Current Sales", href: "/current-sales" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}
