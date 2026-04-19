import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Privacy Policy | BB Realty & Auctions",
  description: "Privacy Policy for BB Realty & Auctions LLC. Learn how we collect, use, and protect your personal information. Effective Date: 11/01/2024.",
  alternates: { canonical: "https://busybeever.com/privacy-policy-2/" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        title="Privacy Policy"
        subtitle="Effective Date: November 1, 2024"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="section-padding bg-[#0d0d0d]">
        <div className="max-w-3xl mx-auto">
          <div className="card-dark p-8 space-y-8 text-sm text-white/70 leading-relaxed">
            <p>
              BB Realty & Auctions LLC ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you interact with our website, online auctions, live auctions, and related services.
            </p>
            {[
              {
                title: "1. Information We Collect",
                content: (
                  <div className="space-y-3">
                    <p><strong className="text-white">Personal Information</strong></p>
                    <p>We may collect the following personal information when you register for auctions, request consultations, or use our services:</p>
                    <ul className="ml-5 space-y-1 list-disc">
                      <li>Name, mailing address, email address, and phone number</li>
                      <li>Payment information (processed securely by third-party providers; we do not store full payment details)</li>
                      <li>Government-issued identification for bidder verification</li>
                      <li>Items you consign, purchase, or inquire about</li>
                    </ul>
                    <p><strong className="text-white">Non-Personal Information</strong></p>
                    <ul className="ml-5 space-y-1 list-disc">
                      <li>Browser type, device information, and operating system</li>
                      <li>IP address and general geolocation data</li>
                      <li>Cookies and tracking technologies</li>
                      <li>Pages visited and actions taken on our website</li>
                    </ul>
                  </div>
                ),
              },
              {
                title: "2. How We Use Your Information",
                content: (
                  <ul className="ml-5 space-y-1 list-disc">
                    <li>Register bidders and process auction participation</li>
                    <li>Facilitate purchases, settlements, and consignment transactions</li>
                    <li>Communicate with you about auctions, appointments, updates, or promotional opportunities</li>
                    <li>Improve website performance, services, marketing, and customer experience</li>
                    <li>Ensure compliance with legal requirements and prevent fraud or misuse</li>
                  </ul>
                ),
              },
              {
                title: "3. How We Share Your Information",
                content: (
                  <div className="space-y-3">
                    <p>We do not sell or rent your personal information. We may share information only with:</p>
                    <ul className="ml-5 space-y-1 list-disc">
                      <li>Trusted service providers (payment processors, shipping partners, email platforms) needed to complete transactions</li>
                      <li>Technology providers who support our website, bidding platforms, and marketing tools</li>
                      <li>Legal authorities when required by law, court order, or to protect our rights</li>
                    </ul>
                    <p>All third-party partners are required to handle your information securely and only for intended purposes.</p>
                  </div>
                ),
              },
              {
                title: "4. Data Security",
                content: <p>We implement administrative, technical, and physical safeguards to help protect your personal information. However, no method of online transmission or storage is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.</p>,
              },
              {
                title: "5. Cookies & Tracking Technologies",
                content: (
                  <div className="space-y-2">
                    <p>Our website may use cookies, pixel tags, analytics tools, and third-party tracking (e.g., Google Analytics, Meta Pixel). These technologies help improve site performance, remember user preferences, and analyze traffic. You may manage cookie preferences through your browser settings.</p>
                  </div>
                ),
              },
              {
                title: "6. Third-Party Links",
                content: <p>Our website may contain links to third-party websites or services. We are not responsible for the content, security, or privacy practices of these external sites. We encourage you to review their privacy policies separately.</p>,
              },
              {
                title: "7. Your Rights & Choices",
                content: (
                  <div className="space-y-2">
                    <p>Depending on your location and applicable laws, you may request access to, updates to, or deletion of certain personal information. You may also opt-out of marketing emails via the unsubscribe link. Some data may be retained for legal, accounting, or business continuity purposes.</p>
                  </div>
                ),
              },
              {
                title: "8. Changes to This Privacy Policy",
                content: <p>We may update this Privacy Policy as needed. When changes occur, we will post the updated version on our website with a new effective date. Continued use of our services constitutes acceptance of the updated policy.</p>,
              },
              {
                title: "9. Contact Us",
                content: (
                  <div className="space-y-1">
                    <p>For questions or requests regarding this Privacy Policy, please contact:</p>
                    <p className="font-semibold text-white">BB Realty & Auctions LLC</p>
                    <p>Phone: <a href="tel:8168201124" className="text-yellow-400 hover:text-yellow-300">(816) 820-1124</a></p>
                    <p>Email: <a href="mailto:bbrealtyandauctionsllc@gmail.com" className="text-yellow-400 hover:text-yellow-300">bbrealtyandauctionsllc@gmail.com</a></p>
                  </div>
                ),
              },
            ].map((section, i) => (
              <div key={i}>
                <h2 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "Georgia, serif" }}>{section.title}</h2>
                <div className="border-l-2 border-yellow-700/30 pl-4">{section.content}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
