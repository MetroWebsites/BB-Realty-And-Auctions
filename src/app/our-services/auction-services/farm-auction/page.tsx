import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight, Star, Shield, Award } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Farm Auction Services Kansas City | BB Realty & Auctions",
  description:
    "Farm auction services in Missouri & Kansas. Sell tractors, equipment, livestock, and entire farm operations with BB Realty & Auctions. Licensed, bonded & insured. CAGA certified appraisers. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/auction-services/farm-auction/" },
};

const farmItems = [
  "Tractors (all makes and models)", "Combines & Harvesters", "Tillage Equipment",
  "Planting & Seeding Equipment", "Hay Equipment (balers, rakes, tedders)",
  "Grain Handling & Storage", "Sprayers & Application Equipment",
  "Skid Steers & Loaders", "Farm Trucks & Trailers", "Livestock Equipment",
  "Shop Tools & Welding Equipment", "Irrigation Equipment", "ATV/UTV & Side-by-Sides",
  "Fence Materials & Posts", "Grain Bins & Augers", "Miscellaneous Farm Supplies",
];

const whyFarmAuction = [
  {
    title: "Maximize Your Equipment Value",
    desc: "Competitive bidding from serious farm equipment buyers ensures you get the best possible price — often exceeding private sale values, especially for in-demand equipment.",
  },
  {
    title: "Reach Targeted Farm Buyers",
    desc: "We maintain a specialized database of active farm equipment buyers, dealers, and collectors who actively search for the equipment types we sell.",
  },
  {
    title: "Full-Service Management",
    desc: "We handle everything from the initial assessment through photography, marketing, auction day management, and final settlement — you just collect your check.",
  },
  {
    title: "Experienced Farm Appraisers",
    desc: "Our team understands farm equipment values, seasonal market trends, and how to position your items for maximum exposure to the right audience.",
  },
  {
    title: "Live & Online Auction Formats",
    desc: "On-farm live auctions, online-only auctions through AuctionTime and LiveAuctioneers, or hybrid events — we use the format that best fits your equipment and timeline.",
  },
  {
    title: "No Hauling Required",
    desc: "For on-farm auctions, buyers come to you. Equipment doesn't have to be moved before the sale — we bring the buyers to the farm.",
  },
];

const processSteps = [
  {
    num: 1,
    title: "Free On-Farm Evaluation",
    desc: "We visit your farm at no charge to assess your equipment, buildings, land, and other assets. We'll provide honest valuations and help you understand what to expect from an auction versus private sale.",
  },
  {
    num: 2,
    title: "Targeted Marketing to Farm Buyers",
    desc: "Your auction is promoted through our specialized farm buyer email list, agricultural publications, social media, and online auction platforms like AuctionTime and Machinery Trader — reaching active buyers specifically looking for farm equipment.",
  },
  {
    num: 3,
    title: "Equipment Preparation & Cataloging",
    desc: "Our team catalogs every piece of equipment with accurate descriptions and professional photography. Major items are individually lotted to maximize competitive bidding. We handle all the paperwork and listing management.",
  },
  {
    num: 4,
    title: "Auction Day Management",
    desc: "Our licensed auctioneers manage your farm auction from start to finish. For live events, we handle bidder registration, crowd management, and the competitive auction environment. For online auctions, we manage the digital platform and buyer communication.",
  },
  {
    num: 5,
    title: "Buyer Pickup & Settlement",
    desc: "After the auction, we coordinate buyer pickup of all equipment, collect payments, and deliver your settlement within 10 business days. We handle the logistics so the transition is smooth.",
  },
];

const reviews = [
  {
    text: "They sold our entire farm operation — tractors, equipment, tools, everything — in one weekend. Got prices we never would have gotten selling privately. Incredibly professional team.",
    name: "Bill M.",
    city: "Smithville, MO",
  },
  {
    text: "Our family farm auction was handled with complete professionalism. The marketing was excellent and the turnout was better than anything I expected. Thank you BB Realty!",
    name: "Tom and Linda K.",
    city: "Kearney, MO",
  },
  {
    text: "From the initial walkthrough to the final settlement, everything was handled perfectly. They knew exactly what our equipment was worth and got every penny of it.",
    name: "Richard H.",
    city: "Liberty, MO",
  },
];

export default function FarmAuctionPage() {
  return (
    <>
      <PageBanner
        title="Farm Auctions"
        subtitle="Professional Farm Equipment & Machinery Auctions in Missouri & Kansas"
        breadcrumbs={[
          { label: "Services", href: "/our-services" },
          { label: "Auction Services", href: "/our-services/auction-services" },
          { label: "Farm Auction" },
        ]}
      />

      {/* Stats */}
      <div className="bg-[#0f0f0f] border-b border-yellow-700/15 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "15+", label: "Years Experience" },
            { num: "10,000+", label: "Registered Buyers" },
            { num: "MO & KS", label: "Licensed" },
            { num: "Free", label: "On-Farm Evaluation" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-yellow-400 font-bold text-xl md:text-2xl" style={{ fontFamily: "Georgia, serif" }}>{stat.num}</div>
              <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            {/* Intro */}
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Farm Equipment & Machinery Auction Experts in Missouri & Kansas
              </h2>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>
                  When it's time to sell your farm — whether you're retiring, downsizing, settling an estate, or simply liquidating equipment you no longer need — BB Realty & Auctions has the expertise, the buyer network, and the experience to handle your farm auction with professionalism and results.
                </p>
                <p>
                  We specialize in farm auctions throughout Missouri and Kansas, serving the greater Kansas City area and surrounding regions. Our team understands farm equipment markets, seasonal timing, and how to connect your assets with buyers who are actively looking for what you're selling.
                </p>
                <p>
                  From a single tractor to a complete farm operation — tractors, combines, tillage, hay equipment, livestock facilities, land, and outbuildings — we have the resources and experience to manage your sale efficiently and profitably. Our licensed auctioneers, CAGA-certified appraisers, and marketing team work together to ensure maximum exposure and competitive bidding.
                </p>
                <p>
                  Call us for a free on-farm evaluation. We'll visit your property, assess your equipment, and create a plan that works for your timeline and goals.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="tel:8168201124" className="btn-gold text-sm">
                  <Phone size={14} />
                  Call (816) 820-1124
                </a>
                <Link href="/contact-us" className="btn-outline-gold text-sm">Free Farm Evaluation</Link>
              </div>
            </div>

            {/* Why Farm Auction */}
            <div>
              <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                Why Choose a BB Realty & Auctions Farm Auction?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {whyFarmAuction.map((item) => (
                  <div key={item.title} className="card-dark p-5">
                    <h3 className="text-yellow-400 font-bold text-sm mb-2">{item.title}</h3>
                    <p className="text-white/60 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Process Steps */}
            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                Our Farm Auction Process
              </h2>
              <div className="space-y-6">
                {processSteps.map((step) => (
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

            {/* What We Sell */}
            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                What We Sell at Farm Auctions
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {farmItems.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-white/65 text-xs py-1.5">
                    <CheckCircle size={11} className="text-yellow-600 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-xl font-bold text-white mb-5" style={{ fontFamily: "Georgia, serif" }}>
                Farm Auction Client Testimonials
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reviews.map((review) => (
                  <div key={review.name} className="card-dark p-5">
                    <div className="flex gap-0.5 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <p className="text-white/65 text-xs italic leading-relaxed mb-3">{review.text}</p>
                    <div>
                      <div className="text-white font-semibold text-xs">{review.name}</div>
                      <div className="text-yellow-600 text-xs">{review.city}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Articles */}
            <div className="card-dark p-6">
              <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Farm Auction Resources
              </h2>
              <ul className="space-y-3">
                {[
                  { label: "Step-by-Step Guide to Liquidating a Farm in Missouri", href: "/the-step-by-step-guide-to-liquidating-a-farm-in-missouri" },
                  { label: "Farm Equipment Liquidation: Auction vs. Private Sale", href: "/farm-equipment-liquidation-in-missouri-auction-vs-private-sale" },
                  { label: "What Goes Into Preparing a Large Farm Auction", href: "/what-goes-into-preparing-a-large-farm-auction-a-real-look-at-a-smithville-missouri-estate-auction" },
                  { label: "Farm Liquidation Services", href: "/farm-liquidation-services" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-2 text-white/65 hover:text-yellow-400 text-sm transition-colors">
                      <ArrowRight size={12} className="text-yellow-700 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="card-dark p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Free Farm Evaluation
              </h3>
              <p className="text-white/60 text-sm mb-5">
                We'll visit your farm at no charge, assess your equipment and assets, and create a plan for your sale.
              </p>
              <div className="space-y-3">
                <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm">
                  <Phone size={14} />
                  (816) 820-1124
                </a>
                <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">
                  Request Evaluation
                </Link>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 space-y-2 text-white/50 text-xs">
                <div className="flex items-center gap-2"><Shield size={11} className="text-yellow-600" /> Licensed, Bonded & Insured</div>
                <div className="flex items-center gap-2"><Award size={11} className="text-yellow-600" /> CAGA Certified Appraisers</div>
                <div className="flex items-center gap-2"><CheckCircle size={11} className="text-yellow-600" /> Free On-Farm Assessment</div>
              </div>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Farm Auction Platforms</h3>
              <div className="space-y-2 text-white/60 text-xs">
                <div className="flex items-center gap-2"><CheckCircle size={11} className="text-yellow-600" /> AuctionTime</div>
                <div className="flex items-center gap-2"><CheckCircle size={11} className="text-yellow-600" /> Machinery Trader</div>
                <div className="flex items-center gap-2"><CheckCircle size={11} className="text-yellow-600" /> LiveAuctioneers</div>
                <div className="flex items-center gap-2"><CheckCircle size={11} className="text-yellow-600" /> Our website & email list</div>
                <div className="flex items-center gap-2"><CheckCircle size={11} className="text-yellow-600" /> Social media campaigns</div>
              </div>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Related Services</h3>
              <ul className="space-y-2">
                {[
                  { label: "Farm Liquidation Services", href: "/farm-liquidation-services" },
                  { label: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction" },
                  { label: "Estate Auctions", href: "/our-services/auction-services/estate-auction" },
                  { label: "Business Liquidation", href: "/business-liquidation" },
                  { label: "Vehicle Auctions", href: "/our-services/auction-services/vehicle-auction" },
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
      </section>

      <CTASection
        title="Ready for a Free Farm Auction Evaluation?"
        subtitle="Our experienced farm auctioneers will visit your property, assess your equipment, and help you maximize every dollar. Serving Missouri and Kansas with trusted farm auction services."
      />
    </>
  );
}
