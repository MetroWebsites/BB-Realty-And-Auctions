import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "A Guide to Business Liquidation in Kansas City | BB Realty & Auctions",
  description: "A complete guide to business liquidation in Kansas City. Learn how to liquidate a business properly, what to expect, and how auction companies help maximize your return.",
  alternates: { canonical: "https://busybeever.com/a-guide-to-business-liquidation-in-kansas-city/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="A Guide to Business Liquidation in Kansas City"
      slug="a-guide-to-business-liquidation-in-kansas-city"
      intro="Liquidating a business is rarely a simple task. Whether you're closing a retail store, shutting down a restaurant, or clearing out an office, there are real decisions to make about how to handle the assets you've accumulated. This guide walks through the key considerations for Kansas City business owners."
      sections={[
        {
          heading: "What Is Business Liquidation?",
          content: "Business liquidation is the process of converting a company's physical assets — inventory, equipment, furniture, vehicles, and fixtures — into cash. This happens when a business is closing, downsizing, restructuring, or simply clearing out excess stock.",
        },
        {
          heading: "Types of Business Liquidation",
          content: ["Full business liquidation — selling all assets before closing", "Partial liquidation — clearing specific departments or excess inventory", "Equipment-only sales for businesses upgrading machinery", "Real estate-included auctions when the building is also for sale"],
        },
        {
          heading: "Why Auction Is a Popular Choice for Business Liquidations",
          content: "Auctions bring multiple qualified buyers to your assets at once. The competitive bidding environment drives prices up, and the defined sale timeline means you can plan your closure or transition around a specific date. Professional auction companies handle the marketing, logistics, and administration so you can focus on other priorities.",
        },
        {
          heading: "What to Expect During the Process",
          content: "A typical business liquidation auction takes two to four weeks from initial consultation to sale day. During that time, the auction company will catalog your assets, photograph everything professionally, market the sale to relevant buyers, and manage the entire auction event.",
        },
        {
          heading: "After the Sale",
          content: "Once the auction concludes, the auction company coordinates buyer pickups, processes payments, and issues your settlement. Any unsold assets can typically be handled through secondary channels or additional online auctions.",
        }
      ]}
      relatedLinks={[
        { label: "Business Liquidation Services", href: "/business-liquidation" },
        { label: "Kansas City Auction Company", href: "/kansas-city-auction-company" },
        { label: "About Us", href: "/about-us" }
      ]}
    />
  );
}
