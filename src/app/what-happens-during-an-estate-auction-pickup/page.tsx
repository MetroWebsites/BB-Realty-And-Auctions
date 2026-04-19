import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "What Happens During an Estate Auction Pickup? | BB Realty & Auctions",
  description: "What should buyers expect during estate auction pickup? BB Realty & Auctions explains the pickup process, payment requirements, and what sellers should know about item removal.",
  alternates: { canonical: "https://busybeever.com/what-happens-during-an-estate-auction-pickup/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="What Happens During an Estate Auction Pickup?"
      slug="what-happens-during-an-estate-auction-pickup"
      intro="Auction pickup day is the final step in the sale process — for both buyers who've won items and sellers watching the property get cleared. Here's exactly what happens and what everyone involved should expect."
      sections={[
        { heading: "Payment First, Then Pickup", content: "At BB Realty & Auctions, items are not released until payment is confirmed. Buyers who won items online must pay their invoice before arriving for pickup. Cash and credit cards are accepted. Checks are accepted only for heavy equipment and vehicles, and items are held until the check clears." },
        { heading: "The Pickup Window", content: "Each auction specifies a pickup window — typically the day of the auction and the following day. Buyers who miss the pickup window may have their items forfeited or stored at their expense. If you need to make alternate arrangements, contact us as soon as possible." },
        { heading: "Bringing Help for Large Items", content: "Buyers are responsible for loading their own items. We will assist when possible, but we cannot guarantee loading help will be available for every buyer simultaneously. For large equipment, vehicles, or heavy furniture, bring appropriate equipment and extra hands." },
        { heading: "What Sellers Experience During Pickup", content: "If you're the seller, pickup day means watching your property get cleared — which can feel strange or emotional, especially for an estate. Most sellers find it helpful to not be present during this phase. Our team manages the entire process, and you don't need to be there." },
        { heading: "After Pickup Is Complete", content: "Once all items have been collected and the pickup window has closed, we conduct a final accounting. Any items not picked up are addressed according to our published terms. Settlement reports are finalized and payments to sellers are issued on schedule." }
      ]}
      relatedLinks={[
        { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" },
        { label: "Current Sales", href: "/current-sales" },
        { label: "How to Participate in Online Auctions", href: "/how-to-participate-in-kansas-city-online-auctions" }
      ]}
    />
  );
}
