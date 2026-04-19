import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Buying at Auction in Kansas City: How Bidding Works, Online Options, Fees & What Happens After You Win | BB Realty & Auctions",
  description: "A complete guide to buying at auction in Kansas City. Learn how to bid, what fees to expect, online auction options, and what happens after you win a lot.",
  alternates: { canonical: "https://busybeever.com/buying-at-auction-in-kansas-city-how-bidding-works-online-options-fees-and-what-happens-after-you-win/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Buying at Auction in Kansas City: How Bidding Works, Online Options, Fees & What Happens After You Win"
      slug="buying-at-auction-in-kansas-city-how-bidding-works-online-options-fees-and-what-happens-after-you-win"
      intro="Buying at auction is one of the best ways to find great deals on estate items, equipment, vehicles, antiques, and more in the Kansas City area. If you're new to bidding, here's everything you need to know."
      sections={[
        { heading: "How to Register as a Bidder", content: "To bid at our auctions, you'll need to create a bidder account and register for the specific auction you want to participate in. Registration requires a valid ID and a payment method on file. Online registration can be completed through our auction platforms." },
        { heading: "How Bidding Works at Live Auctions", content: "At a live auction, our professional auctioneer calls bids from the floor. Raise your bidder card or number to indicate a bid. The auctioneer acknowledges the highest bid and calls for more. When no higher bids come in, the gavel falls and the item is sold." },
        { heading: "How Online Bidding Works", content: "Online auctions allow you to bid from anywhere. You can set a maximum bid and our platform will auto-bid on your behalf up to your limit. Most platforms use a soft-close that extends the timer if bids come in near the end — giving everyone a fair shot." },
        { heading: "Understanding the Buyer's Premium", content: "Your winning bid is not your final cost. A buyer's premium is added on top. At BB Realty & Auctions, the standard premium is 13% for cash payments and 16% for credit cards. Heavy equipment and vehicles may have different rates. Always calculate your all-in cost before bidding." },
        { heading: "Payment and Pickup", content: "Payment is due promptly after the auction closes — typically within 24-48 hours. Once paid, you'll schedule pickup at the designated location and time. All items are sold as-is, so inspect before buying when possible. Items not picked up within the specified window may be forfeited or stored at your expense." }
      ]}
      relatedLinks={[
        { label: "Current Sales", href: "/current-sales" },
        { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" },
        { label: "How to Participate in Online Auctions", href: "/how-to-participate-in-kansas-city-online-auctions" }
      ]}
    />
  );
}
