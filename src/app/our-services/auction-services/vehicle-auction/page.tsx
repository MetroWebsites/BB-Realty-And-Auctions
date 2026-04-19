import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight, Star } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Vehicle Auction Kansas City | BB Realty & Auctions",
  description:
    "Sell vehicles at auction in Kansas City. Cars, trucks, trailers, motorcycles, RVs, boats, and specialty vehicles. Licensed, bonded & insured auctioneers. 10,000+ registered buyers. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/auction-services/vehicle-auction/" },
};

const vehicleTypes = [
  "Cars & Passenger Vehicles", "Pickup Trucks & Work Trucks", "SUVs & Crossovers",
  "Cargo & Box Trucks", "Dump Trucks", "Semi-Trucks & Tractors",
  "Utility & Enclosed Trailers", "Flatbed & Gooseneck Trailers", "Dump Trailers",
  "RVs & Motorhomes", "Campers & Fifth Wheels", "Motorcycles & Scooters",
  "ATVs, UTVs & Side-by-Sides", "Boats & Personal Watercraft", "Lawn Tractors & Mowers",
  "Golf Carts & Utility Vehicles", "Vintage & Classic Cars", "Commercial Vehicles",
];

const whyVehicleAuction = [
  "No need to deal with tire-kickers and lowball private offers",
  "Reach 10,000+ registered buyers who are actively looking to buy",
  "Competitive bidding drives prices beyond typical private sale values",
  "We handle the title paperwork and buyer coordination",
  "Online or live auction formats available",
  "No upfront fees — we work on commission",
];

const steps = [
  { num: 1, title: "Free Vehicle Evaluation", desc: "We assess your vehicles and provide honest valuations based on current market conditions." },
  { num: 2, title: "Professional Photography & Listing", desc: "Each vehicle is photographed thoroughly and listed with detailed descriptions to attract the right buyers." },
  { num: 3, title: "Targeted Marketing", desc: "Your vehicles are promoted to our database of active vehicle buyers through digital ads, email, and social media." },
  { num: 4, title: "Auction Day Management", desc: "Our auctioneers handle bidding, transactions, and buyer communication — you don't have to be present." },
  { num: 5, title: "Title Transfer & Settlement", desc: "We handle title paperwork and deliver your settlement within 10 business days." },
];

export default function VehicleAuctionPage() {
  return (
    <>
      <PageBanner
        title="Vehicle Auctions"
        subtitle="Sell Cars, Trucks, Trailers & More at Auction in Kansas City"
        breadcrumbs={[
          { label: "Services", href: "/our-services" },
          { label: "Auction Services", href: "/our-services/auction-services" },
          { label: "Vehicle Auction" },
        ]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Vehicle Auction Services in Kansas City
              </h2>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>
                  Selling vehicles privately can be time-consuming, frustrating, and often results in prices below true market value. At BB Realty & Auctions, we handle vehicle sales through our competitive auction platform — reaching 10,000+ registered buyers who are actively looking to purchase.
                </p>
                <p>
                  Whether you have a single car, a fleet of work trucks, a collection of classic vehicles, or trailers and heavy equipment, we have the experience and buyer network to get the best possible price. Our team handles everything from appraisal and photography to listing, bidder management, and final settlement.
                </p>
                <p>
                  We sell virtually every type of vehicle — passenger cars, pickups, SUVs, dump trucks, semi-trucks, enclosed and flatbed trailers, RVs, motorcycles, boats, ATVs, and vintage/classic cars. If it has wheels (or a hull), we can sell it.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="tel:8168201124" className="btn-gold text-sm"><Phone size={14} />Call (816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold text-sm">Free Vehicle Evaluation</Link>
              </div>
            </div>

            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-5" style={{ fontFamily: "Georgia, serif" }}>
                Why Sell Your Vehicle at Auction?
              </h2>
              <ul className="space-y-3">
                {whyVehicleAuction.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-white/70 text-sm">
                    <CheckCircle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                Our Vehicle Auction Process
              </h2>
              <div className="space-y-5">
                {steps.map((step) => (
                  <div key={step.num} className="flex gap-4">
                    <div className="step-number flex-shrink-0">{step.num}</div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Types of Vehicles We Sell
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {vehicleTypes.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white/65 text-xs py-1.5">
                    <CheckCircle size={11} className="text-yellow-600 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Buyer's Premium Info */}
            <div className="card-dark p-6">
              <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>Vehicle Auction Buyer's Premium</h2>
              <p className="text-white/60 text-sm mb-3">For reference, our standard vehicle buyer's premium is <strong className="text-yellow-400">10%</strong>. This is charged to the buyer, not the seller. Contact us to discuss seller commission details during your free consultation.</p>
              <Link href="/auction-rules-and-terms" className="text-yellow-500 text-sm hover:text-yellow-400 flex items-center gap-1">
                View Full Auction Rules & Terms <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card-dark p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>Sell Your Vehicle</h3>
              <p className="text-white/60 text-sm mb-5">Get a free, no-obligation evaluation. We'll assess your vehicle and create a plan for your sale.</p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm"><Phone size={14} />(816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">Send a Message</Link>
              </div>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Related Services</h3>
              <ul className="space-y-2">
                {[
                  { label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" },
                  { label: "Farm Auctions", href: "/our-services/auction-services/farm-auction" },
                  { label: "Estate Auctions", href: "/our-services/auction-services/estate-auction" },
                  { label: "Business Liquidation", href: "/business-liquidation" },
                  { label: "Current Sales", href: "/current-sales" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-1.5 text-white/60 hover:text-yellow-400 text-sm transition-colors">
                      <ArrowRight size={11} className="text-yellow-700" />{link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Recent Vehicle Sales</h3>
              <div className="space-y-3">
                {[
                  { item: "1990 Freightliner FLD120 — 12L Detroit — 9 Speed", auction: "Auction Time 4/13–5/6" },
                  { item: "2001 Ford E450 Super Duty Party Bus — V10 Triton", auction: "Auction Time 4/13–5/6" },
                ].map((sale) => (
                  <div key={sale.item} className="p-3 bg-yellow-900/10 border border-yellow-700/20 rounded">
                    <div className="text-white text-xs font-medium mb-1">{sale.item}</div>
                    <div className="text-yellow-600 text-xs">{sale.auction}</div>
                  </div>
                ))}
                <Link href="/current-sales" className="block text-center text-yellow-500 text-xs hover:text-yellow-400 mt-2">
                  View All Current Sales →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <CTASection
        title="Ready to Sell Your Vehicle at Auction?"
        subtitle="Our team handles everything from appraisal to settlement. Call us today for a free, no-obligation vehicle evaluation."
      />
    </>
  );
}
