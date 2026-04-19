import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Home, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Realty Services | BB Realty & Auctions Kansas City",
  description:
    "Sell your home fast with BB Realty & Auctions. Our licensed auctioneers specialize in residential property auctions in Kansas City — stress-free, competitive, and effective. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/realty/" },
};

export default function RealtyPage() {
  return (
    <>
      <PageBanner
        title="Realty Services"
        subtitle="Sell Your Home Fast with a Residential Property Auction"
        breadcrumbs={[{ label: "Realty" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-dark p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500">
                  <Home size={22} />
                </div>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>
                  Realty & Auction Services
                </h2>
              </div>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>
                  Your home is more than just a property — it's at the center of your family's life. At BB Realty and Auctions, we specialize in residential property auctions to make selling your home fast, efficient, and stress-free.
                </p>
                <p>
                  Our licensed auctioneers will guide you through every step of the home auction process, from setting your target price to attracting motivated, pre-qualified bidders. We use proven marketing strategies, including social media, email outreach, and our online auction platform, to ensure your home reaches the right buyers.
                </p>
                <p>
                  While you focus on packing and planning your next move, we handle all the details — showings, paperwork, and the competitive bidding process. Partner with our team and put our residential auction expertise to work for you.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link href="/contact-us" className="btn-gold text-sm">
                  Get a Free Consultation
                </Link>
                <a href="tel:8168201124" className="btn-outline-gold text-sm">
                  <Phone size={14} />
                  (816) 820-1124
                </a>
              </div>
            </div>

            <div className="card-dark p-8">
              <h3 className="text-white font-bold text-xl mb-5" style={{ fontFamily: "Georgia, serif" }}>
                Why Sell Your Home at Auction?
              </h3>
              <ul className="space-y-3">
                {[
                  "Fast, transparent sale process with a defined timeline",
                  "No endless showings, open houses, or back-and-forth negotiations",
                  "Pre-qualified, motivated buyers compete for your property",
                  "Sell as-is — no costly repairs or concessions required",
                  "Competitive bidding can drive the final price above expectations",
                  "Our marketing reaches buyers across the KC metro and beyond",
                  "Expert guidance from first consultation through closing",
                  "Licensed auctioneers handle all paperwork and logistics",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-white/70 text-sm">
                    <CheckCircle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-dark p-8">
              <h3 className="text-white font-bold text-xl mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Our Real Estate Auction Process
              </h3>
              <div className="space-y-5">
                {[
                  { num: 1, title: "Free Consultation", body: "We'll meet with you to discuss your home, timeline, and goals. We'll explain the auction process and help you set a target price." },
                  { num: 2, title: "Marketing Your Property", body: "We market your home through social media, email campaigns, our buyer database of 10,000+ registered bidders, and online auction platforms." },
                  { num: 3, title: "Pre-Auction Showings", body: "Qualified buyers can schedule showings before auction day so they arrive prepared to bid with confidence." },
                  { num: 4, title: "Auction Day", body: "Our experienced auctioneers run a competitive, transparent bidding process that gives your home the best chance at top-dollar results." },
                  { num: 5, title: "Closing & Settlement", body: "Once the hammer falls, we handle all post-auction paperwork and coordinate a smooth, efficient closing." },
                ].map((step) => (
                  <div key={step.num} className="flex gap-4">
                    <div className="step-number flex-shrink-0">{step.num}</div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">{step.title}</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="card-dark p-6">
              <h3 className="text-white font-bold mb-3" style={{ fontFamily: "Georgia, serif" }}>
                Sell Your Home Fast
              </h3>
              <p className="text-white/60 text-sm mb-5">
                Contact us today for a free, no-obligation consultation about selling your property at auction.
              </p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm">
                  <Phone size={14} />
                  (816) 820-1124
                </a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">
                  Free Consultation
                </Link>
              </div>
            </div>
            <div className="card-dark p-6">
              <h3 className="text-yellow-500 text-xs font-bold uppercase tracking-wider mb-3">Related Services</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { label: "Real Estate Auction", href: "/our-services/auction-services/real-estate-auction" },
                  { label: "Current Sales", href: "/current-sales" },
                  { label: "About Us", href: "/about-us" },
                  { label: "Contact Us", href: "/contact-us" },
                ].map(l => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/60 hover:text-yellow-400 transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Sell Your Property?"
        subtitle="Partner with our team and put our residential auction expertise to work for you."
      />
    </>
  );
}
