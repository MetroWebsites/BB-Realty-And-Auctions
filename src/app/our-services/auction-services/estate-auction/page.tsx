import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle, ArrowRight, Star, Award, Shield, Clock, Users } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Estate Auction Services Kansas City | BB Realty & Auctions",
  description:
    "Estate auction services in Kansas City, MO & Kansas. BB Realty & Auctions helps liquidate estates quickly and profitably with certified appraisers and 10,000+ registered buyers. Licensed, bonded & insured. Call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/auction-services/estate-auction/" },
};

const whyAuction = [
  {
    title: "Competitive Bidding = Maximum Value",
    desc: "When multiple buyers compete for the same item, prices rise. Unlike a fixed-price estate sale where buyers haggle down, an auction creates an environment of competitive bidding that drives prices up.",
  },
  {
    title: "Reach 10,000+ Registered Buyers",
    desc: "Our extensive database of active buyers means your items are seen by the people most likely to want them — and most willing to pay for them.",
  },
  {
    title: "Professional Photography & Cataloging",
    desc: "Every item is photographed professionally and listed with detailed descriptions to attract serious bidders and maximize interest.",
  },
  {
    title: "Fast, Efficient Timeline",
    desc: "From consultation to settlement, our process is designed to be efficient — emptying properties quickly while still generating the best possible return.",
  },
  {
    title: "CAGA Certified Appraisers",
    desc: "Our certified appraisers identify high-value items that might otherwise be overlooked, ensuring nothing is undersold.",
  },
  {
    title: "Online & Live Options",
    desc: "Choose the format that works best — fully online auction, live on-site event, or a hybrid approach to maximize bidder participation.",
  },
];

const processSteps = [
  {
    num: 1,
    title: "Free Walk-Through Consultation",
    desc: "We begin with a free, no-obligation walk-through of the property. We'll assess the items, discuss your goals and timeline, and provide you with a clear plan and honest expectations about what your estate may bring at auction.",
  },
  {
    num: 2,
    title: "Professional Appraisal & Assessment",
    desc: "Our CAGA-certified appraisers identify high-value pieces — antiques, collectibles, jewelry, coins, furniture, artwork, and more. Accurate valuations help us market effectively and set proper expectations.",
  },
  {
    num: 3,
    title: "Sorting, Staging & Professional Photography",
    desc: "Our team organizes and stages items for optimal presentation. Each item is photographed professionally to create compelling online listings that attract serious bidders from across the region.",
  },
  {
    num: 4,
    title: "Strategic Marketing Campaign",
    desc: "We promote your estate auction through digital advertising, social media, email campaigns to our subscriber list, and our established network of 10,000+ registered buyers. We target collectors, dealers, and individual buyers specifically interested in your item types.",
  },
  {
    num: 5,
    title: "Auction Day Management",
    desc: "Whether online or on-site, our licensed auctioneers manage every aspect of auction day — bidder registration, lot presentation, transaction management, and buyer coordination. We keep things moving while maximizing competitive bidding.",
  },
  {
    num: 6,
    title: "Settlement & Pickup",
    desc: "After the auction closes, we handle all payment collection, coordinate buyer pickup logistics, and deliver your settlement within 10 business days. Any unsold items can be relisted or handled according to your preference.",
  },
];

const itemTypes = [
  "Antiques & Collectibles", "Furniture & Home Décor", "Jewelry & Watches",
  "Coins & Currency", "Artwork & Paintings", "Tools & Equipment",
  "Electronics & Appliances", "Vehicles & Boats", "Farm Equipment",
  "Firearms & Sporting Gear", "Vintage Signs & Memorabilia", "Books & Documents",
  "Kitchen Items & China", "Clothing & Accessories", "Outdoor Equipment",
  "Musical Instruments", "Silver & Gold Items", "Toys & Dolls",
];

const faqs = [
  {
    q: "How is an estate auction different from an estate sale?",
    a: "An estate sale typically involves individually priced items — buyers browse and negotiate. An estate auction uses competitive bidding, which often generates higher final prices because multiple buyers are competing for the same items simultaneously.",
  },
  {
    q: "What does the auction company take?",
    a: "We work on commission — a percentage of total sales. This means our income is directly tied to getting you the best possible results. We'll explain our full commission structure clearly during your free consultation, with no surprises.",
  },
  {
    q: "Can we have an online auction for estate items?",
    a: "Yes. Many estate auctions are held online-only or as hybrid events. Online auctions can reach buyers across the entire country, which is particularly valuable for rare, collectible, or specialty items.",
  },
  {
    q: "What items should I keep out of the auction?",
    a: "That's entirely up to you. You decide what goes into the auction. We recommend including everything you don't want to keep — even everyday items often sell well when marketed to the right buyers.",
  },
  {
    q: "What happens to items that don't sell?",
    a: "Unsold items can be relisted in a future auction, donated to charity of your choice, or disposed of according to your preference. We'll discuss all options during the consultation.",
  },
  {
    q: "How quickly can you get started?",
    a: "We typically begin the consultation process within a few days of your initial call. Full auction preparation usually takes 2–4 weeks, though we can work with compressed timelines when needed.",
  },
];

const reviews = [
  {
    text: "BB Realty & Auctions handled our mother's entire estate perfectly. From start to finish, they were professional, communicative, and got us far more than we expected.",
    name: "Patricia H.",
    city: "Lee's Summit, MO",
  },
  {
    text: "I'd tried to manage my father's estate myself for months. These folks came in and had everything organized and sold within a few weeks. I wish I'd called them first.",
    name: "James T.",
    city: "Independence, MO",
  },
  {
    text: "Mary and her team treated our family's belongings with real respect. Very professional, very thorough, and excellent results.",
    name: "Susan K.",
    city: "Overland Park, KS",
  },
];

export default function EstateAuctionPage() {
  return (
    <>
      <PageBanner
        title="Estate Auctions"
        subtitle="Professional Estate Liquidation Auctions Across Kansas City, MO & Kansas"
        breadcrumbs={[
          { label: "Services", href: "/our-services" },
          { label: "Auction Services", href: "/our-services/auction-services" },
          { label: "Estate Auction" },
        ]}
      />

      {/* Stats Bar */}
      <div className="bg-[#0f0f0f] border-b border-yellow-700/15 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "15+", label: "Years Experience" },
            { num: "10,000+", label: "Registered Buyers" },
            { num: "222+", label: "5-Star Reviews" },
            { num: "A-Rating", label: "Better Business Bureau" },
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
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Intro */}
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Estate Sales & Auction Services in Kansas City
              </h2>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                <p>
                  When a loved one passes, or when you're ready to move forward to the next chapter of life, liquidating an estate can feel overwhelming. BB Realty & Auctions has helped hundreds of Kansas City families and individuals through this process — professionally, respectfully, and with consistently strong results.
                </p>
                <p>
                  Our mission is simple: help you liquidate your estate as efficiently and profitably as possible, so you can focus on what matters most. We handle every detail — from sorting and photographing to marketing, managing auction day, and delivering your settlement — so you don't have to.
                </p>
                <p>
                  With CAGA-certified appraisers on staff, a network of 10,000+ registered buyers, and a team with over 200 years of combined experience, we consistently deliver results that exceed expectations. We are a licensed, bonded, and insured auction company in both Missouri and Kansas.
                </p>
                <p>
                  Ready to learn more? Contact us for a free, no-obligation consultation. We'll walk you through exactly what to expect, answer all your questions, and create a personalized plan for your estate.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="tel:8168201124" className="btn-gold text-sm">
                  <Phone size={14} />
                  Call (816) 820-1124
                </a>
                <Link href="/contact-us" className="btn-outline-gold text-sm">Free Consultation</Link>
                <Link href="/current-sales" className="btn-outline-gold text-sm">View Current Sales</Link>
              </div>
            </div>

            {/* Why Auction Grid */}
            <div>
              <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                Why Choose a BB Realty & Auctions Estate Auction?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {whyAuction.map((item) => (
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
                Our Estate Auction Process — Step by Step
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

            {/* Item Types */}
            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                What We Sell at Estate Auctions
              </h2>
              <p className="text-white/60 text-sm mb-5">
                We handle virtually any type of personal property. Here are just some of the categories that perform well at our estate auctions:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {itemTypes.map((item) => (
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
                What Our Estate Clients Say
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

            {/* FAQ */}
            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                Estate Auction FAQ
              </h2>
              <div className="space-y-5">
                {faqs.map((faq) => (
                  <div key={faq.q} className="border-b border-white/5 pb-4">
                    <h3 className="text-yellow-400 font-semibold text-sm mb-2">{faq.q}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Areas */}
            <div className="card-dark p-8">
              <h2 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Estate Auction Service Areas
              </h2>
              <p className="text-white/60 text-sm mb-4">
                We serve the entire Kansas City metro area and surrounding regions:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Kansas City, MO", "Overland Park, KS", "Independence, MO",
                  "Lee's Summit, MO", "Liberty, MO", "Olathe, KS",
                  "Blue Springs, MO", "Shawnee, KS", "Leawood, KS",
                  "Lenexa, KS", "Smithville, MO", "Platte City, MO",
                  "Prairie Village, KS", "Raytown, MO", "Grain Valley, MO",
                  "Harrisonville, MO", "Excelsior Springs, MO", "St. Joseph, MO",
                  "And all surrounding areas",
                ].map((area) => (
                  <span key={area} className="bg-yellow-900/15 border border-yellow-700/20 text-white/60 text-xs px-3 py-1 rounded-full">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="card-dark p-6 sticky top-24">
              <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Free Estate Evaluation
              </h3>
              <p className="text-white/60 text-sm mb-5">
                Contact our team today for a free, no-obligation consultation. We'll assess your estate and create a personalized plan.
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
              <div className="mt-4 pt-4 border-t border-white/5 space-y-2 text-white/50 text-xs">
                <div className="flex items-center gap-2"><Shield size={11} className="text-yellow-600" /> Licensed, Bonded & Insured</div>
                <div className="flex items-center gap-2"><Award size={11} className="text-yellow-600" /> CAGA Certified Appraisers</div>
                <div className="flex items-center gap-2"><Users size={11} className="text-yellow-600" /> 10,000+ Registered Buyers</div>
                <div className="flex items-center gap-2"><Clock size={11} className="text-yellow-600" /> Settlement in 10 Business Days</div>
              </div>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Related Services</h3>
              <ul className="space-y-2">
                {[
                  { label: "Estate Sale Services", href: "/our-services/estate-sales" },
                  { label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" },
                  { label: "We Buy Estates", href: "/our-services/estate-sales/we-buy-estates" },
                  { label: "Estate Liquidation Services", href: "/estate-liquidation-services" },
                  { label: "Farm Auctions", href: "/our-services/auction-services/farm-auction" },
                  { label: "Vehicle Auctions", href: "/our-services/auction-services/vehicle-auction" },
                  { label: "Real Estate Auctions", href: "/our-services/auction-services/real-estate-auction" },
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

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Certifications & Memberships</h3>
              <div className="space-y-2.5">
                {[
                  "National Auction Association Member",
                  "CAGA Certified Appraisers",
                  "BBB Accredited — A Rating",
                  "Licensed Missouri Auctioneers",
                  "Licensed Kansas Auctioneers",
                  "Google Reviews — Avg. 5 Stars",
                ].map((cert) => (
                  <div key={cert} className="flex items-center gap-2 text-white/60 text-xs">
                    <CheckCircle size={11} className="text-yellow-600 flex-shrink-0" />
                    {cert}
                  </div>
                ))}
              </div>
            </div>

            <div className="card-dark p-6">
              <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Auction Articles</h3>
              <ul className="space-y-2">
                {[
                  { label: "Estate Auction vs. Estate Sale — Which Is Better?", href: "/what-is-the-difference-between-an-estate-sale-and-an-estate-auction" },
                  { label: "How to Handle a Large Estate Sale", href: "/how-do-you-handle-a-large-estate-sale-in-kansas-city" },
                  { label: "What Items Sell Best at Auction?", href: "/what-types-of-items-actually-sell-best-at-auction-and-what-doesnt" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-1.5 text-white/60 hover:text-yellow-400 text-xs transition-colors leading-snug">
                      <ArrowRight size={10} className="text-yellow-700 flex-shrink-0 mt-0.5" />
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
        title="Ready to Schedule Your Kansas City Estate Auction?"
        subtitle="Our certified appraisers and experienced auctioneers provide prompt, professional service to help you liquidate assets of any size across Kansas City, Eastern Kansas, and Western Missouri."
      />
    </>
  );
}
