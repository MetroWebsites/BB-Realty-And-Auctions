import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, ArrowRight, Phone, CheckCircle } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Auction Rules & Terms | BB Realty & Auctions",
  description:
    "Read the complete auction rules and terms for BB Realty & Auctions. Buyer registration, payment terms, buyer's premium, warranties, and more. Kansas City's trusted auction company.",
  alternates: { canonical: "https://busybeever.com/auction-rules-and-terms/" },
};

export default function AuctionRulesPage() {
  return (
    <>
      <PageBanner
        title="Auction Rules & Terms"
        subtitle="Online and In-Person Auction Terms and Conditions"
        breadcrumbs={[{ label: "Auction Rules & Terms" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {/* Notice */}
            <div className="bg-yellow-900/20 border border-yellow-700/40 rounded-lg p-5">
              <p className="text-yellow-300 text-sm leading-relaxed">
                <strong>Important Notice:</strong> This particular auction's terms may not be the same as another current auction or as listed in our terms in other locations on our website or other advertising agencies. All separate auctions can have separate terms.
              </p>
            </div>

            {/* Online Auction Terms */}
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Online Auction Terms and Conditions
              </h2>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />
              <div className="space-y-4 text-white/70 text-sm leading-relaxed">
                <p>Vehicles and Heavy equipment will not be removed and released until full payment is received.</p>
                <p>Anyone who places a winning bid on a vehicle or equipment but fails to pay for it in full will still be held responsible for <strong className="text-white">25% of the winning bid amount</strong>. Unpaid balances will be pursued, and collection may be handled through a professional collection agency.</p>
                <p>Once payment is received BB Realty and Auctions will release cars and titles within 24 hours. All buyers will receive an invoice stating payment has been taken and approved the moment payment is made. We will only accept <strong className="text-white">Cash, Cashiers Checks, or Wire Transfers</strong> for payment on heavy equipment and vehicles.</p>
                <p>Test drives will not be allowed as insurance will not cover accidents at auction. Cars can be moved at request. All items are sold as is where is with no Guarantees and no warranties with also no returns.</p>
                <p>BB Realty and Auctions LLC are NOT responsible for accidents or injuries. Please bring help to load when buying large purchases — we will help load but can be extremely busy at times.</p>
                <p>We round up when giving discounts on our percentage off days as we do not carry nickels and dimes for our till. <strong className="text-white">No returns or refunds for any reason. All items are sold As-Is Where-Is.</strong></p>
                <p>One entrance and one exit to our sales only. No smoking inside of sales including e-cigs. Parents must accompany and pay attention to children under the age of 18 at all times.</p>
                <p>We offer a <strong className="text-white">5% discount</strong> at our estate sales and auctions for any Military Service member with a proper I.D. Not included in this discount is property, homes, vehicles, or any item or items over $500.00. Thank you for your service.</p>
                <p>Once you buy an item you are completely responsible for that item. All items that are not picked up by 8:30 pm on auction day at our auction house will be stored. If the item or items are left beyond 48 hours, items will be re-sold or donated. Animals are not allowed inside of our sales except service animals.</p>
              </div>
            </div>

            {/* Auction Terms */}
            <div className="card-dark p-8">
              <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "Georgia, serif" }}>
                Auction Terms
              </h2>
              <div className="gold-divider mb-6" style={{ margin: "0 0 1.5rem 0" }} />

              <div className="space-y-5">
                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Bidder Registration</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    All bidders must register and receive a bidder number for use at the auction as well as use a valid I.D. to register. Bidders must use their bidder number on the bid sheet for their bid to be valid.
                  </p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Payment Terms</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    If BB Realty and Auctions are asked to ship any item, the purchaser must pay for the shipping and handling as well as any insurance. The minimum handling fee is $40. <strong className="text-white">ALL PURCHASES ARE TO BE PAID IN FULL THE DAY OF THE AUCTION</strong> (30 minutes after the last item is sold). We accept CASH and CREDIT CARD.
                  </p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Buyer's Premium</h3>
                  <div className="bg-[#1a1a1a] border border-yellow-700/20 rounded-lg p-4 space-y-2 text-sm text-white/70">
                    <p>The sale price will have a <strong className="text-white">Buyer's Premium</strong> added to the final bid accepted by the Auctioneer:</p>
                    <ul className="space-y-1 mt-2 ml-4">
                      <li>• <strong className="text-white">13%</strong> for cash payments</li>
                      <li>• <strong className="text-white">16%</strong> for credit card payments</li>
                    </ul>
                    <p className="mt-2 font-semibold text-white/80">Heavy Equipment Buyer's Premium:</p>
                    <ul className="space-y-1 ml-4">
                      <li>• Winning bids <strong className="text-white">$36,000 or less</strong>: 10%</li>
                      <li>• Bids <strong className="text-white">$36,001 – $60,000</strong>: 6%</li>
                      <li>• Bids <strong className="text-white">over $60,000</strong>: 3%</li>
                    </ul>
                    <p>All Vehicles: 10% buyer's premium</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Accepted Payment Methods</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    We accept CASH, Certified CHECKS, or a check with a bank letter of guarantee to BB Realty and Auctions LLC. This will need to be shown at the time of registration. NSF checks incur a <strong className="text-white">$500 fee</strong>.
                  </p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Warranty Disclaimer</h3>
                  <div className="bg-red-950/20 border border-red-900/30 rounded-lg p-4 text-sm text-white/70">
                    <p className="font-semibold text-white mb-2">EVERYTHING IN THE AUCTION IS BEING SOLD "AS IS, WHERE IS"</p>
                    <p>WITHOUT WARRANTY OR GUARANTEE OF ANY KIND, AS TO AGE, YEAR OF MANUFACTURER, MAKE, MODEL, CONDITION, ETC. It is the buyer's responsibility to determine age, value, quality, and quantity. NO EQUIPMENT IS TO BE REMOVED UNTIL A COMPLETE SETTLEMENT HAS BEEN MADE.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Liability</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    This auction company has NO LIABILITY policy. Once an object has been legally transferred over to the winning bidder, BB Realty and Auctions LLC ceases holding any liability over the object. Any damages incurred due to its use or misuse are not BB Realty and Auction's responsibility.
                  </p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Successful Bidders</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    The highest Bidder "Acknowledged" by the auctioneer is the buyer. The auctioneer shall be the sole determinant of all winning bidders and shall hold the official record of all sale prices. The auctioneer's declaration of the winning bidder will take precedence over any and all electronic record.
                  </p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Acceptance of Terms</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    <strong className="text-white">Bidding on any item indicates the bidder's acceptance of the above and below terms and conditions.</strong>
                  </p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Disclaimers</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    The information in the auction advertising was obtained from sources believed to be accurate but is subject to verification by all parties relying on it. All sketches and dimensions are approximate. No liability for its accuracy, errors, or omissions is assumed by the Seller or the auction company. All bidders are responsible for conducting their own inspections, investigations, inquiries, and due diligence concerning the property. All announcements made by the Auctioneer during the auction take precedence over any previously printed material.
                  </p>
                </div>

                <div>
                  <h3 className="text-yellow-500 font-bold text-sm uppercase tracking-wider mb-2">Phone & Absentee Bids</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    We are accepting phone bids and absentee bids. Call us with your information to get you set up.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center text-white/50 text-sm card-dark p-6">
              <p className="mb-2 font-semibold text-white">Thank you, Kansas City!</p>
              <p>For attending our sales and auctions — we know we cannot do this without you.</p>
              <div className="flex justify-center gap-4 mt-5">
                <a href="tel:8168201124" className="btn-gold text-sm"><Phone size={14} />(816) 820-1124</a>
                <Link href="/contact-us" className="btn-outline-gold text-sm">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
