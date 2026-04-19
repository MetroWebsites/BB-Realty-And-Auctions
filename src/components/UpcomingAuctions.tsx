import Link from 'next/link';
import { Calendar, ArrowRight } from 'lucide-react';

const upcomingAuctions = [
  {
    title: "One of a Kind Online Auction",
    dates: "3/11 – 3/16",
    items: [
      "Antique & Vintage Military Rifles Collection",
      "Modern Tactical Style Rifles & Firearms Accessories",
      "Magpul Firearm Accessories Package",
      "Louis Vuitton Designer Bag",
      "Truck with Lift (ready for work)",
      "Industrial Tow-Behind Wood Chipper",
      "Premium Spotting Scope (boxed)",
    ],
    href: "/equipment-vehicle-collectible-tool-online-auction",
    type: "Online Auction",
  },
  {
    title: "Auction Time & Machinery Trader Online Auction",
    dates: "4/13 – 5/6",
    items: [
      "1990 Freightliner FLD120 – 12L Detroit – 9 Speed",
      "2001 Ford E450 Super Duty Party Bus – V10 Triton",
      "Commercial Party Bus – Clean, Ready to Use",
      "Much More Coming Soon",
    ],
    href: "/auction-time-machinery-trader-online-auction-4-13-5-6",
    type: "Online Auction",
  },
  {
    title: "Raytown, MO Picker Sale",
    dates: "4/15 – 4/16",
    items: [
      "Single-family home in Raytown, MO",
      "Real Estate Auction after Picker sale",
      "Large yard with mature trees and open space",
    ],
    href: "/treasure-hunt-style-picker-sale-in-raytown",
    type: "Live Sale",
  },
  {
    title: "Osawatomie, KS Picker Sale",
    dates: "4/19 – 4/20",
    items: [
      "Golf cart & Zero turn mower (Cub Cadet)",
      "Thousands of items, something for everyone",
      "Cordless power tools, hand tools",
      "Tool chest / rolling toolbox",
    ],
    href: "/osawatomie-ks-april-picker-sale",
    type: "Live Sale",
  },
];

export default function UpcomingAuctions() {
  return (
    <section className="section-padding bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
            Don't Miss Out
          </span>
          <h2 className="section-title mb-2">
            Upcoming <span>Farm, Machinery, & Estate Auctions</span>
          </h2>
          <div className="gold-divider mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingAuctions.map((auction, i) => (
            <div key={i} className="card-dark flex flex-col overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-br from-yellow-900/30 to-yellow-800/10 border-b border-yellow-700/20 px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-yellow-500 text-xs font-bold uppercase tracking-wider bg-yellow-900/30 px-2 py-0.5 rounded">
                    {auction.type}
                  </span>
                  <div className="flex items-center gap-1 text-yellow-400 text-xs">
                    <Calendar size={11} />
                    <span>{auction.dates}</span>
                  </div>
                </div>
                <h3 className="text-white font-bold text-sm leading-snug" style={{ fontFamily: 'Georgia, serif' }}>
                  {auction.title}
                </h3>
              </div>

              {/* Items */}
              <div className="px-4 py-4 flex-1">
                <ul className="space-y-1.5">
                  {auction.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-white/65 text-xs">
                      <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="px-4 pb-4">
                <Link
                  href={auction.href}
                  className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-bold text-yellow-400 border border-yellow-700/40 rounded hover:bg-yellow-900/20 hover:border-yellow-500 transition-all"
                >
                  More Information
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/current-sales" className="btn-gold">
            View All Current Sales
          </Link>
        </div>
      </div>
    </section>
  );
}
