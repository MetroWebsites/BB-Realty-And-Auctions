import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight, Star } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Estate Sales in Kansas City | BB Realty & Auctions",
  description:
    "Professional estate sale services in Kansas City. BB Realty & Auctions handles everything from sorting and staging to marketing and day-of management. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/estate-sales-old/" },
};

const services = [
  {
    title: "Full Estate Liquidation",
    desc: "We handle the entire process from start to finish — sorting, photographing, pricing, marketing, and managing the sale day.",
  },
  {
    title: "Professional Staging & Setup",
    desc: "Our team organizes and displays items attractively so buyers can easily browse and bid on everything you're selling.",
  },
  {
    title: "Marketing & Advertising",
    desc: "We promote every sale across social media, email lists, and targeted digital advertising to reach serious buyers.",
  },
  {
    title: "Online & Live Auctions",
    desc: "Choose from online-only, live on-site, or hybrid auction formats depending on your needs and timeline.",
  },
  {
    title: "Estate Appraisals",
    desc: "Our CAGA-certified appraisers provide accurate valuations to ensure you receive fair market value for your items.",
  },
  {
    title: "Post-Sale Cleanup",
    desc: "After the sale, we coordinate item pickup and can help connect you with cleanup or donation services for remaining items.",
  },
];

const faqs = [
  {
    q: "What is the difference between an estate sale and an estate auction?",
    a: "An estate sale typically involves individually priced items sold directly to buyers who visit the property. An estate auction uses competitive bidding — either live or online — which can often result in higher prices for valuable items, especially antiques, collectibles, and specialty items.",
  },
  {
    q: "How long does an estate sale take to organize?",
    a: "Most estate sales take 2–4 weeks to prepare, depending on the volume of items and the complexity of the estate. We'll give you a realistic timeline during your free consultation.",
  },
  {
    q: "Do you handle all the advertising?",
    a: "Yes. We handle all marketing and advertising, including social media posts, email blasts to our subscriber list, and online listings. You don't need to do anything.",
  },
  {
    q: "What do you charge for estate sale services?",
    a: "Our fees are commission-based, meaning we earn a percentage of total sales. This aligns our incentives with yours — we work to get the best prices for your items. We'll discuss fees clearly during your consultation.",
  },
  {
    q: "What items sell best at estate sales?",
    a: "Antiques, collectibles, jewelry, tools, vehicles, farm equipment, vintage items, and furniture all tend to sell very well. Everyday household items also move quickly when priced right.",
  },
];

export default function EstateSalesOldPage() {
  return (
    <>
      <PageBanner
        title="Estate Sales in Kansas City"
        subtitle="Professional Estate Liquidation Services — Trusted, Honest & Thorough"
        breadcrumbs={[{ label: "Estate Sales" }]}
      />

      {/* Intro Section */}
      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-8">
              {/* Main intro */}
              <div className="card-dark p-8">
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Estate Sale Services in Kansas City
                </h2>
                <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
                <div className="space-y-4 text-white/70 text-sm leading-relaxed">
                  <p>
                    Dealing with an estate can be overwhelming — especially when you're already navigating the emotional aspects of losing a loved one or transitioning to a new chapter. That's where we come in.
                  </p>
                  <p>
                    BB Realty & Auctions has helped hundreds of Kansas City families and individuals manage professional estate sales with dignity, transparency, and measurable results. Our team handles every aspect of the process so you can focus on what matters most.
                  </p>
                  <p>
                    Whether you're dealing with a large estate full of collectibles, a farm with equipment and outbuildings, or a home filled with everyday furniture and personal effects, we have the experience and the buyer network to make your sale a success.
                  </p>
                  <p>
                    We are a licensed, bonded, and insured auction company in Missouri and Kansas, with CAGA-certified appraisers on staff and over 10,000 registered buyers ready to bid on your items.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="tel:8168201124" className="btn-gold text-sm">
                    <Phone size={14} />
                    Call (816) 820-1124
                  </a>
                  <Link href="/contact-us" className="btn-outline-gold text-sm">
                    Free Consultation
                  </Link>
                </div>
              </div>

              {/* Services Grid */}
              <div>
                <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  What Our Estate Sale Service Includes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <div key={service.title} className="card-dark p-6">
                      <h3 className="text-yellow-400 font-bold text-base mb-2">{service.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Steps */}
              <div className="card-dark p-8">
                <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  Our Estate Sale Process
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      num: 1,
                      title: "Free Walk-Through or Virtual Consultation",
                      desc: "We visit the property or connect virtually to assess the estate, understand your goals, and discuss the best approach for your situation.",
                    },
                    {
                      num: 2,
                      title: "Strategic Local Marketing",
                      desc: "Our marketing team promotes your sale across digital channels, our email subscriber list, and social media platforms to reach the right buyers.",
                    },
                    {
                      num: 3,
                      title: "Sorting, Staging & Cataloging",
                      desc: "We organize all items, photograph them professionally, and create detailed auction listings that showcase each item's value.",
                    },
                    {
                      num: 4,
                      title: "Auction Day Management",
                      desc: "Whether online or on-site, our auctioneers manage everything — from bidder registration to transaction completion.",
                    },
                    {
                      num: 5,
                      title: "Fast Settlement & Pickups",
                      desc: "After the auction closes, we coordinate buyer pickup, collect payments, and deliver your settlement within 10 business days.",
                    },
                  ].map((step) => (
                    <div key={step.num} className="flex gap-4">
                      <div className="step-number">{step.num}</div>
                      <div>
                        <h3 className="text-white font-semibold mb-1">{step.title}</h3>
                        <p className="text-white/60 text-sm leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div className="card-dark p-8">
                <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  Frequently Asked Questions
                </h2>
                <div className="space-y-6">
                  {faqs.map((faq) => (
                    <div key={faq.q} className="border-b border-white/5 pb-5">
                      <h3 className="text-yellow-400 font-semibold text-base mb-2">{faq.q}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Start With a Free Consultation
                </h3>
                <p className="text-white/60 text-sm mb-5">
                  No pressure, no obligation. We'll walk you through the process and answer all your questions.
                </p>
                <div className="space-y-3">
                  <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm">
                    <Phone size={14} />
                    (816) 820-1124
                  </a>
                  <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">
                    Send a Message
                  </Link>
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">
                  Why Choose BB Realty & Auctions
                </h3>
                <ul className="space-y-2.5">
                  {[
                    "Licensed Missouri & Kansas Auctioneers",
                    "CAGA Certified Appraisers",
                    "10,000+ Registered Buyers",
                    "BBB A-Rating",
                    "Over 15 Years of Experience",
                    "Free No-Obligation Consultations",
                    "Fast Settlement — 10 Business Days",
                    "Transparent Process & Communication",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-white/65 text-xs">
                      <CheckCircle size={12} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">
                  Estate Sale Reviews
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      text: "They made an overwhelming process completely manageable. Professional from start to finish.",
                      name: "Kansas City Family",
                    },
                    {
                      text: "Mary and her team are incredible. They handled our mother's estate with such care and professionalism.",
                      name: "Lee's Summit Client",
                    },
                  ].map((review) => (
                    <div key={review.name} className="p-3 bg-yellow-900/10 border border-yellow-700/20 rounded">
                      <div className="flex gap-0.5 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={11} className="text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>
                      <p className="text-white/65 text-xs italic mb-2">{review.text}</p>
                      <div className="text-yellow-600 text-xs">— {review.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Related Services</h3>
                <ul className="space-y-2">
                  {[
                    { label: "Estate Liquidation Services", href: "/estate-liquidation-services" },
                    { label: "Estate Auction", href: "/our-services/auction-services/estate-auction" },
                    { label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" },
                    { label: "We Buy Estates", href: "/our-services/estate-sales/we-buy-estates" },
                    { label: "View Current Sales", href: "/current-sales" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex items-center gap-1.5 text-white/60 hover:text-yellow-400 text-sm transition-colors">
                        <ArrowRight size={11} className="text-yellow-700" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Start Your Estate Sale?"
        subtitle="Let our experienced team take the stress out of estate liquidation. We handle everything — you just collect your check."
      />
    </>
  );
}
