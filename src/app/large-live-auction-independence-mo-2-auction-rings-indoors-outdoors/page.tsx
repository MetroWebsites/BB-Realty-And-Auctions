import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Phone, ArrowRight } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Large Live Auction in Independence, MO – 2 Auction Rings | BB Realty & Auctions",
  description: "A large live auction in Independence, MO with 2 auction rings running simultaneously — one indoors, one outdoors. Massive inventory across all categories.",
  alternates: { canonical: "https://busybeever.com/large-live-auction-independence-mo-2-auction-rings-indoors-outdoors/" },
};

export default function Page() {
  return (
    <>
      <PageBanner
        title="Large Live Auction in Independence, MO – 2 Auction Rings"
        subtitle="Live Auction — BB Realty & Auctions"
        breadcrumbs={[{ label: "Current Sales", href: "/current-sales" }, { label: "Large Live Auction in Independence, MO –..." }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="card-dark p-8">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-yellow-500 text-xs font-bold uppercase tracking-wider bg-yellow-900/30 px-3 py-1 rounded">Live Auction</span>
                  <div className="flex items-center gap-2 text-yellow-400">
                    <Calendar size={14} />
                    <span className="font-semibold">Past Sale</span>
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Large Live Auction in Independence, MO – 2 Auction Rings
                </h2>
                <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
                <p className="text-white/70 text-sm leading-relaxed mb-6">A large live auction in Independence, MO with 2 auction rings running simultaneously — one indoors, one outdoors. Massive inventory across all categories.</p>

                <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-4">What's Included</h3>
                <ul className="space-y-2 mb-8">
              <li key="Two simult" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Two simultaneous auction rings — indoors and outdoors</span>
              </li>
              <li key="Massive in" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Massive inventory across all categories</span>
              </li>
              <li key="Farm equip" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Farm equipment and machinery</span>
              </li>
              <li key="Household " className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Household goods and furniture</span>
              </li>
              <li key="Tools, col" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Tools, collectibles, vehicles</span>
              </li>
              <li key="Estate con" className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-yellow-600 mt-0.5 flex-shrink-0">–</span>
                <span>Estate contents and business assets</span>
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
                    <span><strong className="text-white">Dates:</strong> Past Sale</span>
                  </div>
                  <div className="text-white/70">
                    <strong className="text-white">Type:</strong> Live Auction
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
