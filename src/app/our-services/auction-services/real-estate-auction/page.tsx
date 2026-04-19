import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Real Estate Auctions Kansas City | BB Realty & Auctions",
  description: "Sell your property fast with a real estate auction in Kansas City. BB Realty & Auctions attracts pre-qualified buyers, eliminates endless showings, and delivers competitive results. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/auction-services/real-estate-auction/" },
};

export default function RealEstateAuctionPage() {
  return (
    <>
      <PageBanner
        title="Real Estate Auctions"
        subtitle="Sell Your Property Fast with Competitive Bidding in Kansas City"
        breadcrumbs={[{ label: "Services", href: "/our-services" }, { label: "Auction Services", href: "/our-services/auction-services" }, { label: "Real Estate Auction" }]}
      />
      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>Real Estate Auctions</h2>
              <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>An auction can be a very effective way of selling real estate through a competitive bidding process. When you auction your property you don't have to worry about scheduling multiple showings or dealing with negotiations.</p>
                <p>Our professional auctioneers will meet with you to discuss your needs, your timeline and your target sale price. We'll work with you to set an opening price to start the auction and the bidding process will take it from there.</p>
                <p>A real estate auction is a great way to draw pre-qualified buyers and is much easier to sell property "as-is". Contact us to find out how we can make selling your property quick and painless.</p>
                <p>Your home is more than just a property — it's at the center of your family's life. At BB Realty and Auctions, we specialize in residential property auctions to make selling your home fast, efficient, and stress-free. Our licensed auctioneers will guide you through every step of the home auction process, from setting your target price to attracting motivated, pre-qualified bidders.</p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link href="/contact-us" className="btn-gold text-sm">Get a Free Consultation</Link>
                <Link href="/realty" className="btn-outline-gold text-sm">View Realty Services</Link>
              </div>
            </div>
            <div className="card-dark p-8">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>Benefits of a Real Estate Auction</h3>
              <ul className="space-y-3">
                {[
                  "No endless showings or open houses to schedule",
                  "Attract pre-qualified, motivated buyers who compete for your property",
                  "Sell as-is without costly repairs or negotiations",
                  "Set a transparent timeline from listing to sale",
                  "Competitive bidding can drive prices above expectations",
                  "Our marketing reaches buyers across the KC metro and beyond",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-white/70 text-sm">
                    <CheckCircle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-5">
            <div className="card-dark p-6">
              <h3 className="text-white font-bold mb-3" style={{ fontFamily: "Georgia, serif" }}>Contact Us Today</h3>
              <p className="text-white/60 text-sm mb-4">Ready to sell your property at auction? Let's talk.</p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm"><Phone size={14} />(816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">Free Consultation</Link>
              </div>
            </div>
            <div className="card-dark p-6">
              <h3 className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-3">Related</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { label: "Realty Services", href: "/realty" },
                  { label: "Current Sales", href: "/current-sales" },
                  { label: "About BB Realty", href: "/about-us" },
                ].map(l => <li key={l.href}><Link href={l.href} className="text-white/60 hover:text-yellow-400 transition-colors">{l.label}</Link></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <CTASection title="Ready to Sell Your Property at Auction?" subtitle="Contact BB Realty and Auctions today to schedule your real estate auction." />
    </>
  );
}
