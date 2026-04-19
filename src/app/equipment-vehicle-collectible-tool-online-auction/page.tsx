import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Phone, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "One of a Kind Online Auction | BB Realty & Auctions",
  description: "A one-of-a-kind online auction featuring antique military rifles, modern tactical firearms accessories, a Louis Vuitton bag, work truck with lift, and more.",
  alternates: { canonical: "https://busybeever.com/equipment-vehicle-collectible-tool-online-auction/" },
};

export default function Page() {
  return (
    <>
      <PageBanner
        title="One of a Kind Online Auction"
        subtitle="Online Auction — BB Realty & Auctions"
        breadcrumbs={[{ label: "Current Sales", href: "/current-sales" }, { label: "One of a Kind Online Auction..." }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="card-dark p-8">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-yellow-500 text-xs font-bold uppercase tracking-wider bg-yellow-900/30 px-3 py-1 rounded">Online Auction</span>
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Calendar size={14} />
                    <span className="font-semibold">3/11 – 3/16</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  One of a Kind Online Auction
                </h2>
                <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
                <p className="text-white/70 text-sm leading-relaxed mb-6">A one-of-a-kind online auction featuring antique military rifles, modern tactical firearms accessories, a Louis Vuitton bag, work truck with lift, and more.</p>

                <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-4">What's Included</h3>
                <ul className="space-y-2 mb-8">
              <li key="Antique & " className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Antique & Vintage Military Rifles Collection</span>
              </li>
              <li key="Modern Tac" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Modern Tactical Style Rifles & Firearms Accessories</span>
              </li>
              <li key="Magpul Fir" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Magpul Firearm Accessories Package</span>
              </li>
              <li key="Louis Vuit" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Louis Vuitton Designer Bag</span>
              </li>
              <li key="Truck with" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Truck with Lift (ready for work)</span>
              </li>
              <li key="Industrial" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Industrial Tow-Behind Wood Chipper</span>
              </li>
              <li key="Premium Sp" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Premium Spotting Scope (boxed)</span>
              </li>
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
                    <span><strong className="text-white">Dates:</strong> 3/11 – 3/16</span>
                  </div>
                  <div className="text-white/70">
                    <strong className="text-white">Type:</strong> Online Auction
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
