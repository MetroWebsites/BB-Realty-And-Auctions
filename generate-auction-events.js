#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Auction event pages - each needs a unique listing page
const auctionEvents = [
  {
    slug: "auction-time-machinery-trader-online-auction-4-13-5-6",
    title: "Auction Time & Machinery Trader Online Auction",
    dates: "4/13 – 5/6",
    type: "Online Auction",
    description: "Online machinery and vehicle auction featuring a 1990 Freightliner FLD120, 2001 Ford E450 Party Bus, and more. Powered by AuctionTime and Machinery Trader.",
    items: [
      "1990 Freightliner FLD120 – 12L Detroit – 9 Speed",
      "2001 Ford E450 Super Duty Party Bus – V10 Triton",
      "Commercial Party Bus – Clean, Ready to Use",
      "Much More Coming Soon",
      "Your equipment and items can be added on consignment any time — call (816) 820-1124"
    ],
  },
  {
    slug: "treasure-hunt-style-picker-sale-in-raytown",
    title: "Treasure-Hunt Style Picker Sale in Raytown",
    dates: "4/15 – 4/16",
    type: "Live Sale + Real Estate Auction",
    description: "A treasure-hunt style picker sale in Raytown, MO followed by a real estate auction. Single-family home full of goodies plus a large yard. Don't miss this one!",
    items: [
      "Single-family home in Raytown, MO full of goodies",
      "Real estate auction follows the picker sale",
      "Large yard with mature trees and open space",
      "Come bid and add to your portfolio or collection",
      "Good luck on your picking and bids!"
    ],
  },
  {
    slug: "osawatomie-ks-april-picker-sale",
    title: "Osawatomie, KS April Picker Sale",
    dates: "4/19 – 4/20",
    type: "Live Sale",
    description: "Osawatomie, KS picker sale with thousands of items including golf cart, zero-turn mower, power tools, hand tools, and much more. Something for everyone!",
    items: [
      "Golf cart",
      "Zero turn mower (Cub Cadet)",
      "Thousands of items — something for everyone",
      "Cordless drills & cordless impact drivers",
      "Reciprocating saw & circular saw",
      "Multi-tool / oscillating tool",
      "Hand tools (hammers, axes, hatchets)",
      "Tool chest / rolling toolbox",
      "More Coming Soon"
    ],
  },
  {
    slug: "huge-picker-sale-in-gladstone-mo",
    title: "Huge Picker Sale in Gladstone, MO",
    dates: "Past Sale",
    type: "Live Sale",
    description: "A huge picker sale in Gladstone, MO with a massive selection of items. One of our most popular picker events with thousands of treasures to discover.",
    items: [
      "Massive selection of picker items",
      "Antiques and vintage finds",
      "Tools and shop equipment",
      "Household goods and collectibles",
      "Something for every picker and collector"
    ],
  },
  {
    slug: "the-something-for-everyone-online-auction-event",
    title: "The Something for Everyone – Online Auction Event",
    dates: "Past Sale",
    type: "Online Auction",
    description: "An online auction with items spanning every category — from household goods to tools, collectibles, and more. Truly something for everyone.",
    items: [
      "Household goods and furniture",
      "Tools and equipment",
      "Collectibles and antiques",
      "Electronics and appliances",
      "Jewelry and accessories",
      "And much more"
    ],
  },
  {
    slug: "equipment-vehicle-collectible-tool-online-auction",
    title: "One of a Kind Online Auction",
    dates: "3/11 – 3/16",
    type: "Online Auction",
    description: "A one-of-a-kind online auction featuring antique military rifles, modern tactical firearms accessories, a Louis Vuitton bag, work truck with lift, and more.",
    items: [
      "Antique & Vintage Military Rifles Collection",
      "Modern Tactical Style Rifles & Firearms Accessories",
      "Magpul Firearm Accessories Package",
      "Louis Vuitton Designer Bag",
      "Truck with Lift (ready for work)",
      "Industrial Tow-Behind Wood Chipper",
      "Premium Spotting Scope (boxed)"
    ],
  },
  {
    slug: "large-live-auction-independence-mo-2-auction-rings-indoors-outdoors",
    title: "Large Live Auction in Independence, MO – 2 Auction Rings",
    dates: "Past Sale",
    type: "Live Auction",
    description: "A large live auction in Independence, MO with 2 auction rings running simultaneously — one indoors, one outdoors. Massive inventory across all categories.",
    items: [
      "Two simultaneous auction rings — indoors and outdoors",
      "Massive inventory across all categories",
      "Farm equipment and machinery",
      "Household goods and furniture",
      "Tools, collectibles, vehicles",
      "Estate contents and business assets"
    ],
  },
  {
    slug: "50-year-collection-large-live-auction",
    title: "50-Year Collection Large Live Auction",
    dates: "Past Sale",
    type: "Live Auction",
    description: "A large live auction featuring a massive 50-year collection of antiques, collectibles, tools, and treasures accumulated over half a century.",
    items: [
      "50+ years of collected antiques and collectibles",
      "Vintage tools and equipment",
      "Furniture and household items",
      "Coins, jewelry, and memorabilia",
      "Rare and unique finds throughout"
    ],
  },
  {
    slug: "wonderful-live-auction-in-kearney-mo",
    title: "Wonderful Live Auction in Kearney, MO",
    dates: "Past Sale",
    type: "Live Auction",
    description: "A wonderful live auction in Kearney, MO with a great selection of estate items, antiques, tools, and more. Another successful event from BB Realty & Auctions.",
    items: [
      "Estate items and household goods",
      "Antiques and collectibles",
      "Tools and outdoor equipment",
      "Furniture and décor",
      "Vehicles and trailers"
    ],
  },
  {
    slug: "november-auction-house-live-auction",
    title: "November Auction House Live Auction",
    dates: "Past Sale",
    type: "Live Auction",
    description: "Our November auction house live event featured a wide variety of estate items, tools, equipment, and collectibles. A great day of bidding at our KC auction house.",
    items: [
      "Estate items from multiple consignors",
      "Tools and shop equipment",
      "Antiques and vintage collectibles",
      "Jewelry and coins",
      "Vehicles and outdoor equipment"
    ],
  },
  {
    slug: "live-end-of-year-auction",
    title: "Live End of Year Auction",
    dates: "Past Sale",
    type: "Live Auction",
    description: "Our live end-of-year auction was a big success with a wide variety of items. A great way to close out the year with some amazing deals.",
    items: [
      "End-of-year closeout items",
      "Estate goods and collectibles",
      "Tools and equipment",
      "Furniture and household items",
      "Vehicles and trailers"
    ],
  },
  {
    slug: "live-amazing-independence-mo-auction",
    title: "Live Amazing Independence, MO Auction",
    dates: "Past Sale",
    type: "Live Auction",
    description: "An amazing live auction in Independence, MO with tons of great items including furniture, tools, collectibles, vehicles, and more.",
    items: [
      "Furniture and household goods",
      "Tools and shop equipment",
      "Antiques and collectibles",
      "Vehicles and trailers",
      "Electronics and appliances"
    ],
  },
  {
    slug: "cant-miss-collectibles-live-auction-in-independence-mo",
    title: "Can't Miss Collectibles Live Auction in Independence, MO",
    dates: "Past Sale",
    type: "Live Auction",
    description: "A can't-miss collectibles live auction in Independence, MO. Antiques, vintage items, coins, jewelry, and rare finds from multiple estates.",
    items: [
      "Antiques and vintage collectibles",
      "Coins and currency",
      "Jewelry and watches",
      "Memorabilia and vintage signs",
      "Estate furniture and décor"
    ],
  },
  {
    slug: "live-independence-mo-farm-more-auction",
    title: "Live Independence, MO Farm & More Auction",
    dates: "Past Sale",
    type: "Live Auction",
    description: "A live farm and more auction in Independence, MO featuring farm equipment, tools, vehicles, and household estate items.",
    items: [
      "Farm equipment and implements",
      "Tractors and attachments",
      "Vehicles and trailers",
      "Shop tools and welding equipment",
      "Household estate items"
    ],
  },
  {
    slug: "january-online-equipment-vehicle-auction",
    title: "January Online Equipment & Vehicle Auction",
    dates: "Past Sale",
    type: "Online Auction",
    description: "Our January online auction featured equipment, vehicles, tools, and trailers. A great selection of commercial and personal property.",
    items: [
      "Commercial equipment and machinery",
      "Vehicles and trailers",
      "Tools and shop equipment",
      "Construction and farm equipment",
      "Much more"
    ],
  },
  {
    slug: "february-online-equipment-vehicle-auction",
    title: "February Online Equipment & Vehicle Auction",
    dates: "Past Sale",
    type: "Online Auction",
    description: "February online auction with equipment, vehicles, tools, and more. Another strong lineup of commercial and personal property.",
    items: [
      "Equipment and heavy machinery",
      "Vehicles, trucks, and trailers",
      "Tools and shop equipment",
      "Farm and construction assets",
      "Consignment items from multiple sellers"
    ],
  },
  {
    slug: "second-february-online-equipment-vehicle-auction",
    title: "Second February Online Equipment & Vehicle Auction",
    dates: "Past Sale",
    type: "Online Auction",
    description: "A second February online auction event with an additional lineup of equipment, vehicles, and tools.",
    items: [
      "Additional equipment and machinery",
      "More vehicles and trailers",
      "Tools and shop items",
      "Estate consignment items",
      "Something for every buyer"
    ],
  },
  {
    slug: "independence-mo-antique-collectibles-more-auction",
    title: "Independence, MO Antique, Collectibles & More Auction",
    dates: "Past Sale",
    type: "Live Auction",
    description: "Antiques, collectibles, and more at our Independence, MO auction. A treasure-filled event with items from multiple estates.",
    items: [
      "Antique furniture and décor",
      "Vintage collectibles",
      "Coins, currency, and jewelry",
      "Estate household items",
      "Tools and outdoor equipment"
    ],
  },
  {
    slug: "another-exciting-online-auction-in-lenexa-kansas",
    title: "Another Exciting Online Auction in Lenexa, Kansas",
    dates: "Past Sale",
    type: "Online Auction",
    description: "An exciting online auction from Lenexa, Kansas with a great variety of items. Check out what sold and get ready for our next event!",
    items: [
      "Estate household items",
      "Tools and equipment",
      "Collectibles and antiques",
      "Vehicles and outdoor items",
      "Something for every buyer"
    ],
  },
  {
    slug: "car-lot-liquidation-live-auction",
    title: "Car Lot Liquidation Live Auction",
    dates: "Past Sale",
    type: "Live Auction",
    description: "A full car lot liquidation live auction with multiple vehicles across all categories. Cars, trucks, vans, and more sold to the highest bidder.",
    items: [
      "Cars and sedans",
      "Trucks and SUVs",
      "Vans and work vehicles",
      "Specialty and classic vehicles",
      "Full car lot inventory liquidated"
    ],
  },
];

auctionEvents.forEach(({ slug, title, dates, type, description, items }) => {
  const dir = path.join('/home/user/webapp/src/app', slug);
  fs.mkdirSync(dir, { recursive: true });

  const itemsList = items.map(i => `              <li key="${i.substring(0,10)}" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>${i}</span>
              </li>`).join('\n');

  const content = `import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Phone, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "${title.replace(/"/g, '\\"')} | BB Realty & Auctions",
  description: "${description.replace(/"/g, '\\"')}",
  alternates: { canonical: "https://busybeever.com/${slug}/" },
};

export default function Page() {
  return (
    <>
      <PageBanner
        title="${title.replace(/"/g, '\\"')}"
        subtitle="${type} — BB Realty & Auctions"
        breadcrumbs={[{ label: "Current Sales", href: "/current-sales" }, { label: "${title.replace(/"/g, '\\"').substring(0, 40)}..." }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="card-dark p-8">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-yellow-500 text-xs font-bold uppercase tracking-wider bg-yellow-900/30 px-3 py-1 rounded">${type}</span>
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Calendar size={14} />
                    <span className="font-semibold">${dates}</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  ${title.replace(/"/g, '\\"')}
                </h2>
                <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
                <p className="text-white/70 text-sm leading-relaxed mb-6">${description.replace(/"/g, '\\"')}</p>

                <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-4">What's Included</h3>
                <ul className="space-y-2 mb-8">
${itemsList}
                </ul>

                <div className="flex flex-wrap gap-3">
                  <a href="tel:8168201124" className="btn-gold text-sm">
                    <Phone size={14} />
                    Call For More Info
                  </a>
                  <Link href="/current-sales" className="btn-outline-gold text-sm">
                    View All Current Sales
                  </Link>
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "Georgia, serif" }}>
                  Want to Sell Your Items?
                </h3>
                <p className="text-white/60 text-sm mb-4">
                  Don't forget — your equipment and items can be added on consignment any time! Just reach out to us.
                </p>
                <Link href="/contact-us" className="btn-gold text-sm inline-flex">
                  Get a Free Consultation
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <div className="card-dark p-6">
                <h3 className="text-white font-bold mb-3" style={{ fontFamily: "Georgia, serif" }}>
                  Auction Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-white/70">
                    <Calendar size={14} className="text-yellow-500" />
                    <span><strong className="text-white">Dates:</strong> ${dates}</span>
                  </div>
                  <div className="text-white/70">
                    <strong className="text-white">Type:</strong> ${type}
                  </div>
                  <div className="text-white/70">
                    <strong className="text-white">Buyer's Premium:</strong> 13% cash / 16% credit card
                  </div>
                </div>
                <div className="mt-5 space-y-2">
                  <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm">
                    <Phone size={14} />
                    (816) 820-1124
                  </a>
                  <Link href="/auction-rules-and-terms" className="btn-outline-gold w-full justify-center text-sm">
                    View Auction Terms
                  </Link>
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-3">Related</h3>
                <ul className="space-y-2">
                  {[
                    { label: "Current Sales", href: "/current-sales" },
                    { label: "Past Results", href: "/results" },
                    { label: "Auction Rules", href: "/auction-rules-and-terms" },
                    { label: "Contact Us", href: "/contact-us" },
                  ].map(l => (
                    <li key={l.href}>
                      <Link href={l.href} className="flex items-center gap-1.5 text-white/60 hover:text-yellow-400 text-sm transition-colors">
                        <ArrowRight size={11} className="text-yellow-700" />
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Have Items to Consign or Sell?"
        subtitle="Your items can be added to our upcoming auctions at any time. Contact us to get started."
      />
    </>
  );
}
`;
  fs.writeFileSync(path.join(dir, 'page.tsx'), content);
  console.log(`Created: ${slug}/page.tsx`);
});

console.log(`Done! Generated ${auctionEvents.length} auction event pages.`);
