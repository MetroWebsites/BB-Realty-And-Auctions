import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Estate Sale Services Kansas City | BB Realty & Auctions",
  description:
    "Professional estate sale services in Kansas City, MO. BB Realty & Auctions has been helping clients liquidate estates for over 15 years. Free consultation — call (816) 820-1124.",
  alternates: { canonical: "https://busybeever.com/our-services/estate-sales/" },
};

const steps = [
  {
    num: 1,
    title: "Free, No-Obligation Consultation",
    body: "Conducting an estate sale isn't as easy as putting a sign in the yard. Our professional staff will come to you to discuss your goals for your estate sale. We'll explain our valuation process, sale process, marketing and what to expect on sale day. We take your questions and concerns to heart and will make sure that we cover all the bases so the sale goes off without a hitch.",
  },
  {
    num: 2,
    title: "Estate Sales Item Appraisal",
    body: "Once we reach an agreement and sign a contract, our qualified appraisers will come to your property and carefully look through the contents. We do our best to make sure you get the right price for every item. Our appraisers specialize in antiques, glass, collectables, tools, vehicles and just about every other thing you may offer for sale.",
  },
  {
    num: 3,
    title: "Estate Sales Marketing",
    body: "Marketing your estate sale is key to getting a good turnout. We promote sales on popular sites such as estatesales.net, Facebook, X and with our newsletter that goes out to thousands of people. In addition to online marketing, we take the extra step of good old fashioned fliers and cold-calling folks who we know would be interested in what you have to offer.",
  },
  {
    num: 4,
    title: "Estate Sales Setup & Staging",
    body: "The estate sale preparation begins with our staff coming to your property to inventory all items, de-clutter and stage your items for the sale. We consider the flow of the crowd through the property and place items in strategic areas. We make sure the items are clean and tag each item with an easy-to-read price tag. We take loads of pictures to use in your estate sale ads.",
  },
  {
    num: 5,
    title: "Sale Day",
    body: "Our staff typically starts work on sale day around 4:30 am. We double check that all of our advertising has the address of the property as well as clear directions. We place estate sale signs directing people to your home. Our staff fields phone calls from people asking questions about the sale. Before the doors open, we talk to the crowd and position our staff in important areas.",
  },
  {
    num: 6,
    title: "Post-Sale Cleanup",
    body: "Once the sale is concluded our staff removes all of the tables, display cases and gear we setup. We coordinate with an independent, insured clean up company to move remaining items to a location of your choice. We prepare an invoice for our services and once you approve, you'll get a check with the proceeds of your sale within 10 business days.",
  },
];

export default function EstateSalesPage() {
  return (
    <>
      <PageBanner
        title="Estate Sale Services"
        subtitle="Professional Estate Liquidation Services in Kansas City for Over 15 Years"
        breadcrumbs={[{ label: "Our Services", href: "/our-services" }, { label: "Estate Sales" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="card-dark p-8">
                <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Estate Sale Services
                </h2>
                <div className="gold-divider mb-5" style={{ margin: "0 0 1.5rem 0" }} />
                <div className="text-white/70 space-y-4 text-sm leading-relaxed">
                  <p>
                    BB Realty and Auctions has been helping clients liquidate estates for over 15 years. We help our clients transition to the next chapter of life. Organizing an estate sale to downsize can cause a lot of stress. Our goal is to make your sale as painless and easy as possible.
                  </p>
                  <p>
                    We'll meet with you to discuss your goals, the items you want to sell and our plan to move forward. Our professional appraisers will make sure you get the most value from every item. You choose what you want to sell, and we handle the rest.
                  </p>
                  <p>
                    Contact us to find out how we can make your estate sale a success. Be sure to check out our active sales below. Following the active sales is a detailed overview of our estate sale process which will help you get a picture of what it looks like for us to conduct an estate sale for you.
                  </p>
                </div>
                <div className="mt-6">
                  <Link href="/contact-us" className="btn-gold text-sm">
                    Schedule a Free, No-Obligation Consultation Today!
                  </Link>
                </div>
              </div>

              {/* Process Steps */}
              <div className="card-dark p-8">
                <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "Georgia, serif" }}>
                  Estate Sales Process
                </h2>
                <div className="space-y-6">
                  {steps.map((step) => (
                    <div key={step.num} className="flex gap-4">
                      <div className="step-number flex-shrink-0">{step.num}</div>
                      <div>
                        <h3 className="text-white font-semibold text-base mb-1.5">{step.title}</h3>
                        <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-white font-bold text-lg mb-4" style={{ fontFamily: "Georgia, serif" }}>
                  Ready to Get Started?
                </h3>
                <p className="text-white/60 text-sm mb-5">
                  Contact us for a free, no-obligation consultation about your estate sale needs.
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
              </div>

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">
                  Related Services
                </h3>
                <ul className="space-y-2">
                  {[
                    { label: "Estate Auctions", href: "/our-services/auction-services/estate-auction" },
                    { label: "Estate Valuation", href: "/our-services/estate-sales/estate-valuation" },
                    { label: "We Buy Estates", href: "/our-services/estate-sales/we-buy-estates" },
                    { label: "Estate Liquidation", href: "/estate-liquidation-services" },
                    { label: "Current Sales", href: "/current-sales" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="flex items-center gap-1.5 text-white/65 hover:text-yellow-400 text-sm transition-colors">
                        <CheckCircle size={12} className="text-yellow-600" />
                        {link.label}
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
        title="Contact Us for a Free, No-Obligation Consultation"
        subtitle="It really couldn't be any easier. Let us handle everything from start to finish."
      />
    </>
  );
}
