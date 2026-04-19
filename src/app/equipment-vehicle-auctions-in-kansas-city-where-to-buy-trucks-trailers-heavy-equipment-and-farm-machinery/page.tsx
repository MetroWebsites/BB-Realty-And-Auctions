import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";

export const metadata: Metadata = {
  title: "Equipment & Vehicle Auctions in Kansas City: Where to Buy Trucks, Trailers, Heavy Equipment & Farm Machinery | BB Realty & Auctions",
  description: "Looking to buy trucks, trailers, heavy equipment, or farm machinery at auction in Kansas City? BB Realty & Auctions explains where to find the best equipment auctions.",
  alternates: { canonical: "https://busybeever.com/equipment-vehicle-auctions-in-kansas-city-where-to-buy-trucks-trailers-heavy-equipment-and-farm-machinery/" },
};

export default function Page() {
  return (
    <ArticlePage
      title="Equipment & Vehicle Auctions in Kansas City: Where to Buy Trucks, Trailers, Heavy Equipment & Farm Machinery"
      slug="equipment-vehicle-auctions-in-kansas-city-where-to-buy-trucks-trailers-heavy-equipment-and-farm-machinery"
      intro="Kansas City and the surrounding region is a strong market for equipment and vehicle auctions. Whether you're a contractor looking for a work truck, a farmer needing implements, or a buyer seeking commercial equipment, auctions offer competitive prices and real selection."
      sections={[
        { heading: "Why Auctions Are a Smart Way to Buy Equipment", content: "Equipment auctions typically offer prices below dealer retail because buyers are competing against each other — not a dealer's fixed margin. As-is sales mean no dealer prep fees, and the variety at any given auction often includes items you wouldn't find at a dealership." },
        { heading: "Where to Find Equipment Auctions Near Kansas City", content: "BB Realty & Auctions regularly lists equipment and vehicle auctions on our website, through AuctionTime.com, and through Machinery Trader. Signing up for our sale alerts ensures you're notified as soon as new listings are available." },
        { heading: "What Types of Equipment We Regularly Auction", content: "Our equipment auctions include commercial trucks and trailers, construction equipment, farm tractors and implements, forklifts and material handling equipment, shop tools and welding equipment, utility vehicles and specialty machines, and more." },
        { heading: "Tips for Buyers at Equipment Auctions", content: "Inspect items during preview periods before bidding. Research current market values for equipment you're interested in. Calculate buyer's premium into your maximum bid. Arrange transportation before the sale so you can move equipment promptly after payment." },
        { heading: "How to Get Notified of Upcoming Equipment Auctions", content: "Sign up for our email sale alerts on our website. Follow us on social media for early announcements. Check our current sales page regularly for updates on upcoming equipment and vehicle auction events." }
      ]}
      relatedLinks={[
        { label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" },
        { label: "Vehicle Auctions", href: "/our-services/auction-services/vehicle-auction" },
        { label: "Current Sales", href: "/current-sales" }
      ]}
    />
  );
}
