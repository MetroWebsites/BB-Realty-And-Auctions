import Link from "next/link";
import { ArrowRight, Calendar, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CTASection from "@/components/CTASection";

interface ArticlePageProps {
  title: string;
  slug: string;
  date?: string;
  intro: string;
  sections: { heading?: string; content: string | string[] }[];
  relatedLinks?: { label: string; href: string }[];
  ctaTitle?: string;
  ctaSubtitle?: string;
}

export default function ArticlePage({
  title,
  slug,
  date,
  intro,
  sections,
  relatedLinks,
  ctaTitle,
  ctaSubtitle,
}: ArticlePageProps) {
  return (
    <>
      <PageBanner
        title={title}
        breadcrumbs={[{ label: "Blog" }, { label: title }]}
      />

      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Article */}
            <article className="lg:col-span-2">
              <div className="card-dark p-8">
                {date && (
                  <div className="flex items-center gap-2 text-white/40 text-xs mb-5">
                    <Calendar size={12} />
                    <span>{date}</span>
                  </div>
                )}

                <p className="text-white/75 text-base leading-relaxed mb-8 border-l-4 border-yellow-600 pl-5 italic">
                  {intro}
                </p>

                <div className="article-prose space-y-6">
                  {sections.map((section, i) => (
                    <div key={i}>
                      {section.heading && (
                        <h2 className="text-yellow-400 font-bold text-xl mb-3" style={{ fontFamily: "Georgia, serif" }}>
                          {section.heading}
                        </h2>
                      )}
                      {Array.isArray(section.content) ? (
                        <ul className="space-y-2">
                          {section.content.map((item, j) => (
                            <li key={j} className="flex items-start gap-2 text-white/70 text-sm">
                              <span className="text-yellow-600 mt-1 flex-shrink-0">–</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-white/70 text-sm leading-relaxed">{section.content}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-6 border-t border-white/5 flex flex-wrap gap-3">
                  <Link href="/contact-us" className="btn-gold text-sm">Request a Free Consultation</Link>
                  <a href="tel:8168201124" className="btn-outline-gold text-sm"><Phone size={14} />(816) 820-1124</a>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <div className="card-dark p-6">
                <h3 className="text-white font-bold mb-3" style={{ fontFamily: "Georgia, serif" }}>
                  Get a Free Consultation
                </h3>
                <p className="text-white/55 text-sm mb-4">
                  Ready to talk about your auction or liquidation needs? We're here to help — no pressure, no obligation.
                </p>
                <div className="space-y-3">
                  <a href="tel:8168201124" className="btn-gold w-full justify-center text-sm"><Phone size={14} />(816) 820-1124</a>
                  <Link href="/contact-us" className="btn-outline-gold w-full justify-center text-sm">Send a Message</Link>
                </div>
              </div>

              {relatedLinks && relatedLinks.length > 0 && (
                <div className="card-dark p-6">
                  <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Related Pages</h3>
                  <ul className="space-y-2">
                    {relatedLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="flex items-center gap-1.5 text-white/60 hover:text-yellow-400 text-sm transition-colors">
                          <ArrowRight size={11} className="text-yellow-700" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="card-dark p-6">
                <h3 className="text-yellow-500 font-bold text-xs uppercase tracking-wider mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  {[
                    { label: "Current Sales", href: "/current-sales" },
                    { label: "Past Results", href: "/results" },
                    { label: "Our Services", href: "/our-services" },
                    { label: "About Us", href: "/about-us" },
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
        title={ctaTitle || "Ready to Get Started?"}
        subtitle={ctaSubtitle || "Contact BB Realty & Auctions for a free, no-obligation consultation about your auction or liquidation needs."}
      />
    </>
  );
}
