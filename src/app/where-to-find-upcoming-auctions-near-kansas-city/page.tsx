import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Where to Find Upcoming Auctions Near Kansas City | BB Realty & Auctions",
  description: "Looking for upcoming auctions near Kansas City? BB Realty & Auctions shares where to find estate sales, equipment auctions, and live auction events in the KC metro.",
  alternates: { canonical: "https://busybeever.com/where-to-find-upcoming-auctions-near-kansas-city/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Where to Find Upcoming Auctions Near Kansas City"
      slug="where-to-find-upcoming-auctions-near-kansas-city"
      intro="Whether you're a buyer looking for deals or a seller researching auction options, knowing where to find upcoming auctions near Kansas City is valuable. Here's a practical guide to the best resources."
      sections={[
        {
          heading: "BB Realty & Auctions Current Sales Page",
          content: "Our website's current sales page is updated regularly with upcoming live and online auctions. You'll find estate auctions, equipment sales, picker sales, vehicle auctions, and more — all hosted by our team in the Kansas City area.",
        },
        {
          heading: "EstateSales.net",
          content: "One of the most visited estate sale websites in the country, EstateSales.net lists local estate sales and auctions. BB Realty & Auctions is listed on this platform, and you can follow our company profile to get notified of upcoming sales.",
        },
        {
          heading: "AuctionTime.com",
          content: "For equipment, farm machinery, and vehicle auctions, AuctionTime.com is a widely used platform. BB Realty & Auctions partners with AuctionTime to list equipment and commercial assets.",
        },
        {
          heading: "LiveAuctioneers.com",
          content: "LiveAuctioneers is another major platform where you can find our auctions listed. It's particularly useful for estate content, antiques, collectibles, and specialty items.",
        },
        {
          heading: "Sign Up for Our Sale Alerts",
          content: "The easiest way to stay informed is to sign up for our email list. We send notifications to subscribers when new auctions are posted, including details on upcoming live events and online sales.",
        },
        {
          heading: "Social Media",
          content: "Follow BB Realty & Auctions on Facebook and Instagram to see auction announcements, item previews, and sale updates. Social media is often the first place we share details on upcoming picker sales and estate auctions.",
        }
      ]}
      relatedLinks={[
        { label: "Current Sales", href: "/current-sales" },
        { label: "Past Results", href: "/results" },
        { label: "Contact Us", href: "/contact-us" }
      ]}
    />
  );
}
