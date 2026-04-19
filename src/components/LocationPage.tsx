import type { Metadata } from "next";
import Link from "next/link";
import { Phone, MapPin, CheckCircle, ArrowRight, Star, Award, Users, Clock, Shield } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

interface LocationPageProps {
  cityName: string;
  state: string;
  slug: string;
  metaDescription?: string;
  intro?: string;
  specialty?: string;
  nearbyAreas?: string[];
  serviceTypes?: string[];
}

export function generateLocationMetadata(props: LocationPageProps): Metadata {
  const title = `${props.cityName} Auction Company | BB Realty & Auctions`;
  const description =
    props.metaDescription ||
    `BB Realty & Auctions provides professional auction and liquidation services in ${props.cityName}, ${props.state}. Estate auctions, farm auctions, vehicle auctions & business liquidations. Licensed, bonded & insured. Call (816) 820-1124 for a free consultation.`;
  return {
    title,
    description,
    alternates: { canonical: `https://busybeever.com/${props.slug}/` },
    openGraph: {
      title,
      description,
      url: `https://busybeever.com/${props.slug}/`,
    },
  };
}

const steps = [
  {
    num: 1,
    title: "Free Consultation & Appraisal",
    body: "Whether you're searching for liquidation companies or online auction companies, we start by learning your goals. We'll walk you through the process, provide accurate appraisals, and help determine the best approach for your sale — at no cost and no obligation.",
  },
  {
    num: 2,
    title: "Strategic Marketing & Advertising",
    body: "We connect your items to buyers actively searching for them. We promote your sale using digital ads, social media, email lists, and targeted outreach to our network of 10,000+ registered buyers to make sure your auction reaches the right audience.",
  },
  {
    num: 3,
    title: "Pre-Auction Setup & Cataloging",
    body: "Our team handles everything — organizing items, photographing them professionally, and creating detailed online listings. Whether your sale is online or on-site, we make sure every item is presented beautifully to maximize bidder interest.",
  },
  {
    num: 4,
    title: "Auction Day Management",
    body: "Our licensed auctioneers oversee your sale from start to finish. Whether it's an online auction, live event, or hybrid format, we keep bidders engaged and competitive while managing all transactions and logistics smoothly.",
  },
  {
    num: 5,
    title: "Payment, Settlement & Post-Sale Support",
    body: "After the auction ends, we take care of payment collection, buyer coordination, and item pickup. You receive your settlement within 10 business days. Any unsold inventory can be listed through our online auction platform for additional exposure.",
  },
];

const whyChooseUs = [
  { icon: <Shield size={14} />, text: "Licensed Missouri & Kansas Auctioneers" },
  { icon: <Award size={14} />, text: "CAGA Certified Appraisers on Staff" },
  { icon: <Users size={14} />, text: "10,000+ Registered Buyers" },
  { icon: <Star size={14} />, text: "BBB A-Rating & 5-Star Reviews" },
  { icon: <CheckCircle size={14} />, text: "Free No-Obligation Consultations" },
  { icon: <Clock size={14} />, text: "Over 15 Years of Experience" },
  { icon: <CheckCircle size={14} />, text: "Fast Settlement — 10 Business Days" },
  { icon: <CheckCircle size={14} />, text: "Transparent Process & Communication" },
];

const serviceTypes = [
  { title: "Estate Auctions", href: "/our-services/auction-services/estate-auction", desc: "Full estate liquidation with professional marketing and management." },
  { title: "Farm Auctions", href: "/our-services/auction-services/farm-auction", desc: "Tractors, equipment, implements, and entire farm operations." },
  { title: "Business Liquidations", href: "/business-liquidation", desc: "Inventory, equipment, fixtures — partial or complete closeouts." },
  { title: "Vehicle Auctions", href: "/our-services/auction-services/vehicle-auction", desc: "Cars, trucks, trailers, motorcycles, and specialty vehicles." },
  { title: "Real Estate Auctions", href: "/our-services/auction-services/real-estate-auction", desc: "Residential and commercial property sales through competitive bidding." },
  { title: "Equipment Auctions", href: "/our-services/auction-services/equipment-auction", desc: "Heavy equipment, machinery, tools, and construction assets." },
];

const upcomingAuctions = [
  {
    title: "Auction Time & Machinery Trader Online Auction",
    dates: "4/13 – 5/6",
    category: "Equipment & Vehicles",
    href: "/auction-time-machinery-trader-online-auction-4-13-5-6",
  },
  {
    title: "Treasure-hunt Style Picker Sale in Raytown",
    dates: "4/15 – 4/16",
    category: "Estate & Household",
    href: "/treasure-hunt-style-picker-sale-in-raytown",
  },
  {
    title: "Osawatomie, KS April Picker Sale",
    dates: "4/19 – 4/20",
    category: "Tools & Equipment",
    href: "/osawatomie-ks-april-picker-sale",
  },
];

const reviews = [
  {
    text: "BB Realty & Auctions made our estate sale completely stress-free. They handled every detail from pricing to pickup. Highly recommend to anyone in the Kansas City area.",
    name: "Sandra M.",
    location: "Kansas City, MO",
  },
  {
    text: "Mary and her team were incredibly professional and honest throughout the entire process. We got much more than expected from our auction. Worth every penny.",
    name: "Robert T.",
    location: "Lee's Summit, MO",
  },
  {
    text: "I was skeptical about using an auction company, but these folks exceeded all my expectations. Fast, organized, and they really know their buyers.",
    name: "James P.",
    location: "Overland Park, KS",
  },
];

export default function LocationPage({
  cityName,
  state,
  slug,
  intro,
  specialty,
  nearbyAreas,
}: LocationPageProps) {
  const fullCity = `${cityName}, ${state}`;

  return (
    <>
      <PageBanner
        title={`${cityName} Auction Company`}
        subtitle={`Professional Liquidation and Auction Services in ${fullCity}`}
        breadcrumbs={[{ label: fullCity }]}
      />

      {/* Stats Bar */}
      <div className="bg-[#0f0f0f] border-b border-yellow-700/15 py-6 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: "15+", label: "Years in Business" },
            { num: "10,000+", label: "Registered Buyers" },
            { num: "222+", label: "5-Star Reviews" },
            { num: "100%", label: "Free Consultations" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-yellow-400 font-bold text-2xl md:text-3xl" style={{ fontFamily: "Georgia, serif" }}>{stat.num}</div>
              <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Main intro */}
              <div className="card-dark p-8">
                <h2
                  className="text-2xl font-bold text-white mb-4"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Liquidation and Auction Services in {fullCity}
                </h2>
                <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
                <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                  <p>
                    {intro ||
                      `If you're in ${fullCity} and need a professional, reliable way to sell property, an estate, or business assets, our team at BB Realty & Auctions is here to help. As a trusted Kansas City auction company, we specialize in everything from estate auctions and farm auctions to online auctions and business liquidations — serving ${cityName} and the entire Kansas City metro.`}
                  </p>
                  <p>
                    Whether you're clearing out a property, handling a loved one's estate, or selling excess inventory, we simplify the entire process. Our experienced, licensed auctioneers in Missouri and Kansas handle everything from start to finish — including sorting, photography, marketing, auction day management, and post-sale settlement — so you don't have to.
                  </p>
                  <p>
                    With our broad network of local buyers and online bidders, your items get exposure to the right audience. Whether you're selling vehicles, machinery, antiques, collectibles, real estate, or everyday household items, we know how to generate competitive bidding and maximize results.
                  </p>
                  {specialty && <p>{specialty}</p>}
                  <p>
                    We are a licensed, bonded, and insured auction company with CAGA-certified appraisers on staff, over 10,000 registered buyers, and an A-rating from the Better Business Bureau. When you work with us, you're working with a team that values transparency, communication, and results.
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
                  Our Auction Services in {cityName}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceTypes.map((service) => (
                    <Link
                      key={service.title}
                      href={service.href}
                      className="card-dark p-5 group hover:border-yellow-600/40 transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-yellow-400 font-bold text-base group-hover:text-yellow-300 transition-colors">
                          {service.title}
                        </h3>
                        <ArrowRight size={14} className="text-yellow-700 group-hover:text-yellow-400 flex-shrink-0 mt-0.5 transition-colors" />
                      </div>
                      <p className="text-white/55 text-xs leading-relaxed">{service.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div className="card-dark p-8">
                <h2
                  className="text-xl font-bold text-white mb-6"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Our {cityName} Auction Process — Step by Step
                </h2>
                <div className="space-y-6">
                  {steps.map((step) => (
                    <div key={step.num} className="flex gap-4">
                      <div className="step-number flex-shrink-0">{step.num}</div>
                      <div>
                        <h3 className="text-white font-semibold text-base mb-1">
                          {step.title}
                        </h3>
                        <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div>
                <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  What Our Clients Say
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {reviews.map((review) => (
                    <div key={review.name} className="card-dark p-5">
                      <div className="flex gap-0.5 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={13} className="text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>
                      <p className="text-white/65 text-xs italic leading-relaxed mb-3">{review.text}</p>
                      <div>
                        <div className="text-white font-semibold text-xs">{review.name}</div>
                        <div className="text-yellow-600 text-xs">{review.location}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Areas */}
              {nearbyAreas && nearbyAreas.length > 0 && (
                <div className="card-dark p-6">
                  <h2 className="text-lg font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                    Also Serving Areas Near {cityName}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {nearbyAreas.map((area) => (
                      <span key={area} className="bg-yellow-900/15 border border-yellow-700/25 text-white/65 text-xs px-3 py-1 rounded-full">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ */}
              <div className="card-dark p-8">
                <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  Frequently Asked Questions About {cityName} Auctions
                </h2>
                <div className="space-y-5">
                  {[
                    {
                      q: `Do you hold auctions in ${cityName}?`,
                      a: `Yes — we serve ${fullCity} and the surrounding area. We can hold on-site auctions at your location, or manage your items through our online auction platform, reaching buyers across the Kansas City metro and beyond.`,
                    },
                    {
                      q: "What types of items can I sell?",
                      a: "We handle virtually everything — estates and household goods, farm equipment and machinery, business inventory and fixtures, vehicles, real estate, tools, collectibles, antiques, coins, jewelry, and more.",
                    },
                    {
                      q: "How much does it cost to use your services?",
                      a: "We work on commission — we earn a percentage of total sales. There are no upfront fees. Our commission structure is explained clearly during your free consultation, with no surprises.",
                    },
                    {
                      q: "How quickly can you get started?",
                      a: "We can often begin the consultation and assessment process within a few days of your call. Auction timelines vary by size and type, but we work efficiently to get your items in front of buyers as quickly as possible.",
                    },
                    {
                      q: "How do I get started?",
                      a: "Simply call us at (816) 820-1124 or fill out our contact form. We'll schedule a free, no-obligation consultation to assess your items, discuss your goals, and outline a plan.",
                    },
                  ].map((faq) => (
                    <div key={faq.q} className="border-b border-white/5 pb-4">
                      <h3 className="text-yellow-400 font-semibold text-sm mb-2">{faq.q}</h3>
                      <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Contact Box */}
              <div className="card-dark p-6 sticky top-24">
                <h3
                  className="text-white font-bold text-lg mb-4"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Get a Free Consultation
                </h3>
                <p className="text-white/60 text-sm mb-5">
                  We're proud to serve {cityName} with professional, hassle-free auction services. Contact us today — no pressure, no obligation.
                </p>
                <div className="space-y-3">
                  <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm">
                    <Phone size={15} />
                    (816) 820-1124
                  </a>
                  <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">
                    Send a Message
                  </Link>
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 space-y-2 text-white/50 text-xs">
                  <div className="flex items-center gap-2"><CheckCircle size={12} className="text-yellow-600" /> Free, No-Obligation Consultation</div>
                  <div className="flex items-center gap-2"><CheckCircle size={12} className="text-yellow-600" /> Licensed, Bonded & Insured</div>
                  <div className="flex items-center gap-2"><CheckCircle size={12} className="text-yellow-600" /> Settlement in 10 Business Days</div>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">
                  Why {cityName} Chooses BB Realty & Auctions
                </h3>
                <ul className="space-y-2.5">
                  {whyChooseUs.map((item) => (
                    <li key={item.text} className="flex items-start gap-2 text-white/65 text-xs">
                      <span className="text-yellow-500 flex-shrink-0 mt-0.5">{item.icon}</span>
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Upcoming Auctions */}
              <div className="card-dark p-6">
                <h3
                  className="text-white font-bold text-sm mb-4"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Current & Upcoming Auctions
                </h3>
                <div className="space-y-3">
                  {upcomingAuctions.map((auction) => (
                    <Link
                      key={auction.href}
                      href={auction.href}
                      className="block p-3 bg-yellow-900/10 border border-yellow-700/20 rounded hover:border-yellow-600/40 transition-all"
                    >
                      <div className="text-yellow-500 text-xs mb-0.5">{auction.dates}</div>
                      <div className="text-white text-xs font-medium leading-snug mb-1">{auction.title}</div>
                      <div className="text-white/40 text-xs">{auction.category}</div>
                      <div className="flex items-center gap-1 text-yellow-600 text-xs mt-1.5">
                        View Details <ArrowRight size={10} />
                      </div>
                    </Link>
                  ))}
                </div>
                <Link href="/current-sales" className="block mt-4 text-center text-yellow-500 text-xs hover:text-yellow-400 transition-colors">
                  View All Current Sales →
                </Link>
              </div>

              {/* Locations */}
              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-3">
                  <MapPin size={12} className="inline mr-1" />
                  Our Office Locations
                </h3>
                <div className="space-y-3 text-white/55 text-xs">
                  <div>
                    <div className="text-white/75 font-medium mb-0.5">Independence, MO</div>
                    23208 East US 24 HWY - Building 6<br />Independence, MO 64056
                  </div>
                  <div>
                    <div className="text-white/75 font-medium mb-0.5">Overland Park, KS</div>
                    8101 College Blvd Suite 100<br />Overland Park, KS 66210
                  </div>
                  <div>
                    <div className="text-white/75 font-medium mb-0.5">Kansas City, MO</div>
                    3809 NW 73 St<br />Kansas City, MO 64151
                  </div>
                </div>
              </div>

              {/* Service Area Links */}
              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Related Pages</h3>
                <ul className="space-y-2">
                  {[
                    { label: "Estate Auction Services", href: "/our-services/auction-services/estate-auction" },
                    { label: "Farm Auction Services", href: "/our-services/auction-services/farm-auction" },
                    { label: "Business Liquidation", href: "/business-liquidation" },
                    { label: "Current Sales", href: "/current-sales" },
                    { label: "About Our Team", href: "/about-us" },
                    { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex items-center gap-1.5 text-white/60 hover:text-yellow-400 text-xs transition-colors">
                        <ArrowRight size={10} className="text-yellow-700" />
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
        title={`Your Trusted ${cityName} Auction Company`}
        subtitle={`We've built a reputation for being straightforward, professional, and easy to work with across ${fullCity} and the entire Kansas City metro. Call or fill out our form to get started with a free consultation today.`}
      />
    </>
  );
}
