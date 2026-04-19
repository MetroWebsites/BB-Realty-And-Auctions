import type { Metadata } from "next";
import { Phone, MapPin, Mail } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact BB Realty & Auctions | Kansas City Auction Company",
  description:
    "Contact BB Realty & Auctions in Kansas City. Call (816) 820-1124 or fill out our form for a free consultation. We serve Kansas City, Eastern Kansas, and Western Missouri.",
  alternates: { canonical: "https://busybeever.com/contact-us/" },
};

const areas = [
  "Leawood", "Olathe", "Overland Park", "Mission Hills", "Prairie Village",
  "Lee's Summit", "Kansas City KS & MO", "Holt", "Liberty", "Louisburg",
  "Independence", "Platte City", "Tonganoxie", "Edgerton", "Eudora",
  "Raytown", "Stillwell", "Brookside", "Waldo", "Midtown", "North Kansas City",
  "Smithville", "Kearney", "Leavenworth", "and everywhere in between",
];

export default function ContactUsPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Get a Free, No-Obligation Consultation — We're Here to Help"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="card-dark p-8">
                <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "Georgia, serif" }}>
                  Send Us a Message
                </h2>
                <p className="text-white/55 text-sm mb-6">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>
                <div className="gold-divider mb-7" style={{ margin: "0 0 2rem 0" }} />
                <ContactForm />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact info */}
              <div className="card-dark p-6">
                <h3 className="text-white font-bold text-lg mb-5" style={{ fontFamily: "Georgia, serif" }}>
                  Contact Information
                </h3>
                <ul className="space-y-5">
                  <li>
                    <a href="tel:8168201124" className="flex items-start gap-3 text-white/70 hover:text-yellow-400 transition-colors group">
                      <div className="w-9 h-9 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500 flex-shrink-0 group-hover:bg-yellow-600 group-hover:text-white transition-all">
                        <Phone size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-white/40 uppercase tracking-wider mb-0.5">Phone / Text</div>
                        <div className="font-semibold text-white">(816) 820-1124</div>
                      </div>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:bbrealtyandauctionsllc@gmail.com" className="flex items-start gap-3 text-white/70 hover:text-yellow-400 transition-colors group">
                      <div className="w-9 h-9 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500 flex-shrink-0 group-hover:bg-yellow-600 group-hover:text-white transition-all">
                        <Mail size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-white/40 uppercase tracking-wider mb-0.5">Email</div>
                        <div className="text-sm break-all">bbrealtyandauctionsllc@gmail.com</div>
                      </div>
                    </a>
                  </li>
                  <li>
                    <div className="flex items-start gap-3 text-white/70">
                      <div className="w-9 h-9 rounded-lg bg-yellow-900/20 border border-yellow-700/30 flex items-center justify-center text-yellow-500 flex-shrink-0">
                        <MapPin size={16} />
                      </div>
                      <div>
                        <div className="text-xs text-white/40 uppercase tracking-wider mb-1">Locations</div>
                        <div className="space-y-3 text-sm">
                          <div>
                            <div className="text-white/80 font-medium">Independence, MO (Main Office)</div>
                            <div className="text-white/50">23208 East US 24 HWY - Building 6</div>
                            <div className="text-white/50">Independence, MO 64056</div>
                          </div>
                          <div>
                            <div className="text-white/80 font-medium">Overland Park, KS</div>
                            <div className="text-white/50">8101 College Blvd Suite 100</div>
                            <div className="text-white/50">Overland Park, KS 66210</div>
                          </div>
                          <div>
                            <div className="text-white/80 font-medium">Kansas City, MO</div>
                            <div className="text-white/50">3809 NW 73 St</div>
                            <div className="text-white/50">Kansas City, MO 64151</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Areas served */}
              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">
                  Areas We Serve
                </h3>
                <p className="text-white/55 text-xs leading-relaxed">
                  Busy Beever proudly serves the greater Kansas City area including:{" "}
                  {areas.join(", ")}.
                </p>
              </div>

              {/* Quick links */}
              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">
                  Quick Links
                </h3>
                <ul className="space-y-2 text-sm">
                  {[
                    { label: "Current Sales", href: "/current-sales" },
                    { label: "Our Services", href: "/our-services" },
                    { label: "About Us", href: "/about-us" },
                    { label: "Auction Rules & Terms", href: "/auction-rules-and-terms" },
                  ].map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="text-white/55 hover:text-yellow-400 transition-colors flex items-center gap-1.5">
                        <span className="text-yellow-700">›</span>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
