import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "How to Participate in Kansas City Online Auctions | BB Realty & Auctions",
  description: "Learn how to register and bid in Kansas City online auctions. BB Realty & Auctions explains the process for buyers — from registration to pickup after winning a bid.",
  alternates: { canonical: "https://busybeever.com/how-to-participate-in-kansas-city-online-auctions/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="How to Participate in Kansas City Online Auctions"
      slug="how-to-participate-in-kansas-city-online-auctions"
      intro="Online auctions have made it easier than ever to bid on estate items, equipment, vehicles, and collectibles from the comfort of your home. If you're new to online bidding with BB Realty & Auctions, here's everything you need to know to get started."
      sections={[
        {
          heading: "Step 1: Create Your Bidder Account",
          content: "Visit our auction platform and register for a free bidder account. You'll need to provide your name, contact information, and a valid form of payment on file. Registration is typically quick and straightforward.",
        },
        {
          heading: "Step 2: Browse Current and Upcoming Auctions",
          content: "Once registered, browse our current sales to see what's coming up. Each auction listing includes item descriptions, photos, condition notes, and bidding start/end times.",
        },
        {
          heading: "Step 3: Place Your Bids",
          content: "You can place a maximum bid and our system will automatically bid on your behalf up to your limit. You'll receive notifications if you're outbid so you can decide whether to increase your offer.",
        },
        {
          heading: "Step 4: Watch the Auction Close",
          content: "Most online auctions use a soft-close format, meaning if a bid is placed in the final minutes, the timer extends slightly to allow other bidders to respond. This ensures fair competition.",
        },
        {
          heading: "Step 5: Payment and Pickup",
          content: "After winning, you'll receive an invoice with payment instructions. Payment is due promptly. Once payment is confirmed, you can schedule pickup at our auction location. Specific pickup times and locations are listed in each auction's terms.",
        },
        {
          heading: "Buyer's Premium",
          content: "Remember that all winning bids are subject to a buyer's premium — an additional percentage added to the final bid price. Our standard premium is 13% for cash and 16% for credit card. Always review the specific terms for each auction before bidding.",
        }
      ]}
      relatedLinks={[
        { label: "Current Sales", href: "/current-sales" },
        { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" },
        { label: "About BB Realty & Auctions", href: "/about-us" }
      ]}
    />
  );
}
