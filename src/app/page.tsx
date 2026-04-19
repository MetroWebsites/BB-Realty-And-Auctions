import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, CheckCircle, ArrowRight, Gavel, Home, Car, Tractor, Briefcase, Building } from "lucide-react";
import ServicesSection from "@/components/ServicesSection";
import UpcomingAuctions from "@/components/UpcomingAuctions";
import Reviews from "@/components/Reviews";
import ContactForm from "@/components/ContactForm";
import PartnersSection from "@/components/PartnersSection";
import LocationsSection from "@/components/LocationsSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Estate Auction Company in Kansas City | BB Realty & Auctions",
  description:
    "BB Realty & Auctions – Licensed Missouri & Kansas Auctioneers with 10,000+ registered buyers. Live & online estate auctions, farm auctions, vehicle auctions & business liquidations in Kansas City.",
  alternates: { canonical: "https://busybeever.com/" },
};

const itemCategories = [
  ["Vehicles & Trailers", "Real Estate & Acreage", "Estate Liquidations", "Machinery & Heavy Equipment", "Farm Equipment & Tractors", "Business Liquidations"],
  ["Firearms & Sporting Gear", "Historic Memorabilia", "Vintage Signs", "Coins & Currency", "Jewelry & Watches", "Antiques & Collectibles"],
];

const tips = [
  {
    num: "1",
    title: "Know Your Worth",
    body: "Before you even begin searching for an auction company, understand this: you bring value to the table. Auction companies need clients just as much as clients need them. Your items, your timeline, and your participation help fill calendars. You have options — act like it.",
  },
  {
    num: "2",
    title: "Be Prepared to Negotiate",
    body: "You are under no obligation to accept an offer or bid that feels unfair. Whether it's commission rates, terms of service, or marketing timelines — everything should be open for discussion. A reputable auction company will welcome open dialogue.",
  },
  {
    num: "3",
    title: "Not All Auction Companies Are Created Equal",
    body: "Do your research. Browse their social media and look at their past listings. Are the pictures clean and well-lit? Ask about lead time too. If a company rushes you, it might mean they're not investing enough in advertising or prep.",
  },
  {
    num: "4",
    title: "Do Your Homework",
    body: "All companies get bad reviews. The important thing is how a company responds. Do they reply professionally, take accountability, and try to resolve issues? Or do they get defensive? A company's responses can tell you as much as the review itself.",
  },
  {
    num: "5",
    title: "Be Involved in Your Auction",
    body: "This is your sale — so stay involved if you'd like! Ask questions. Make sure you understand the auction company's plan and how they intend to execute it. A collaborative approach often helps both parties. We let you help as much or as little as you'd like!",
  },
];

const pastSoldCategories = [
  "Construction Company Liquidations",
  "Farm Liquidations & Estate Auctions",
  "Classic Car Collections",
  "Firearms Collections",
  "Heavy Equipment & Machinery",
  "Business Closeouts & Tools",
  "Vehicles, Trailers & Mowers",
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #c8a84b 0, #c8a84b 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        {/* Gold glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-yellow-600/5 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-20 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-900/30 border border-yellow-700/40 text-yellow-400 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
            Kansas City's Trusted Auction Experts Since 2009
          </div>

          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="relative w-28 h-28 md:w-36 md:h-36">
              <Image
                src="/images/logo.svg"
                alt="BB Realty & Auctions"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Estate Auction Company
            <br />
            <span className="gold-gradient-text">in Kansas City</span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Need To Sell An Estate, Farm, Or Collection Soon?
            <br />
            <span className="text-white font-semibold">Our Auction Company is Here to Help!</span>
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              "✔ Licensed Missouri & Kansas Auctioneers",
              "✔ 10,000+ Registered Buyers",
              "✔ Local Kansas City Auction Company",
            ].map((badge) => (
              <span
                key={badge}
                className="bg-yellow-900/20 border border-yellow-700/30 text-yellow-300 text-sm px-4 py-1.5 rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/contact-us" className="btn-gold text-base px-8 py-4">
              Get A Free Auction Evaluation
            </Link>
            <a href="tel:8168201124" className="btn-outline-gold text-base px-8 py-4">
              <Phone size={18} />
              (816) 820-1124
            </a>
          </div>

          {/* Auction Locations */}
          <p className="text-white/50 text-sm">
            Live & Online Auctions at our Auction Houses in{" "}
            <span className="text-yellow-500 font-medium">Kansas City, MO</span>,{" "}
            <span className="text-yellow-500 font-medium">Overland Park, KS</span>, and{" "}
            <span className="text-yellow-500 font-medium">Independence, MO</span>
          </p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-yellow-600" />
          <span className="text-yellow-600 text-xs uppercase tracking-widest">Scroll</span>
        </div>
      </section>

      {/* ── WHAT WE SELL ── */}
      <section className="py-16 px-4 bg-[#0d0d0d] border-y border-yellow-700/15">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-white text-xl font-bold mb-1" style={{ fontFamily: "Georgia, serif" }}>
              We Provide Live & Online Auctions
            </h2>
            <p className="text-white/50 text-sm">
              Highly Rated Auction Company serving all of the Kansas City Metro and surrounding areas
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {itemCategories.map((col, i) => (
              <div key={i} className="card-dark p-5">
                <ul className="space-y-2">
                  {col.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/75 text-sm">
                      <CheckCircle size={14} className="text-yellow-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-center text-white/50 text-sm mt-6">
            You contact us, we help you sell your belongings.{" "}
            <span className="text-yellow-500 font-medium">Simple and easy.</span>
          </p>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <ServicesSection />

      {/* ── UPCOMING AUCTIONS ── */}
      <UpcomingAuctions />

      {/* ── 5 TIPS ── */}
      <section className="section-padding bg-[#111]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
              Seller's Guide
            </span>
            <h2 className="section-title mb-2">
              5 Things to Know Before <span>Choosing an Auction Company</span>
            </h2>
            <div className="gold-divider mx-auto" />
          </div>

          <div className="space-y-6">
            {tips.map((tip) => (
              <div key={tip.num} className="card-dark p-6 flex gap-5">
                <div className="step-number flex-shrink-0">{tip.num}</div>
                <div>
                  <h3
                    className="text-white font-bold text-lg mb-2"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {tip.title}
                  </h3>
                  <p className="text-white/65 text-sm leading-relaxed">{tip.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/contact-us" className="btn-gold">
              Fill Out Our Form For More Information
            </Link>
          </div>
        </div>
      </section>

      {/* ── PAST RESULTS ── */}
      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
              Past Sales
            </span>
            <h2 className="section-title mb-2">
              See What We've <span>Sold for Our Clients!</span>
            </h2>
            <div className="gold-divider mx-auto mb-4" />
            <p className="text-white/50 text-sm">
              Ready to sell?{" "}
              <Link href="/contact-us" className="text-yellow-400 hover:text-yellow-300 font-medium">
                Click for a Free Consultation.
              </Link>
            </p>
          </div>

          <div className="card-dark p-8">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pastSoldCategories.map((item) => (
                <li key={item} className="flex items-center gap-2 text-white/75 text-sm">
                  <span className="text-yellow-600">–</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center mt-8">
            <Link href="/results" className="btn-gold">
              View All Past Sale Results
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT FORM ── */}
      <ContactForm />

      {/* ── REVIEWS ── */}
      <Reviews />

      {/* ── PARTNERS & STATS ── */}
      <PartnersSection />

      {/* ── ABOUT MINI ── */}
      <section className="section-padding bg-[#111]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Current Sales",
                desc: "View our current and upcoming estate sales and auctions.",
                href: "/current-sales",
                icon: <Gavel size={22} />,
              },
              {
                title: "We Buy Estates",
                desc: "Sell your belongings the easy way! We buy entire estates!",
                href: "/our-services/estate-sales/we-buy-estates",
                icon: <Home size={22} />,
              },
              {
                title: "Sell Your Home",
                desc: "Sell your home fast with our real estate auction services.",
                href: "/realty",
                icon: <Building size={22} />,
              },
              {
                title: "Consignment Sales",
                desc: "Consign your items with us! Our next consignment sale is coming up.",
                href: "/our-services/consignment-sales",
                icon: <Briefcase size={22} />,
              },
              {
                title: "Farm Liquidation",
                desc: "Specialized farm equipment auction services across Missouri & Kansas.",
                href: "/farm-liquidation-services",
                icon: <Tractor size={22} />,
              },
              {
                title: "Vehicle Auctions",
                desc: "Sell any vehicle or collection with our competitive bidding process.",
                href: "/our-services/auction-services/vehicle-auction",
                icon: <Car size={22} />,
              },
            ].map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="card-dark p-6 flex flex-col items-start gap-3 group"
              >
                <div className="w-11 h-11 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500 group-hover:bg-yellow-600 group-hover:text-white transition-all">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-base mb-1" style={{ fontFamily: "Georgia, serif" }}>
                    {card.title}
                  </h3>
                  <p className="text-white/55 text-sm leading-relaxed">{card.desc}</p>
                </div>
                <span className="flex items-center gap-1 text-yellow-500 text-xs font-semibold group-hover:text-yellow-300">
                  Learn More <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── LOCATIONS ── */}
      <LocationsSection />

      {/* ── BOTTOM CTA ── */}
      <CTASection
        title="Licensed, Bonded, and Insured Auction Company"
        subtitle="Serving Kansas City, Eastern Kansas, and Western Missouri with trusted Business, Farm, and Estate Auctions."
      />
    </>
  );
}
