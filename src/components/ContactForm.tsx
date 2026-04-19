'use client';
import { Phone } from 'lucide-react';

export default function ContactForm() {
  return (
    <section className="section-padding bg-[#0d0d0d]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-4">
              Free Consultation
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              Need to Liquidate Fast?
            </h2>
            <div className="gold-divider mb-5" style={{ margin: '0 0 1.5rem 0' }} />
            <p className="text-white/65 leading-relaxed mb-6">
              Whether you're wanting to place your items in our online auctions, or plan a full estate auction — we're here to help. Fill out this form or call us directly at{' '}
              <a href="tel:8168201124" className="text-yellow-400 font-semibold hover:text-yellow-300">(816) 820-1124</a>{' '}
              anytime to discuss your needs!
            </p>
            <a href="tel:8168201124" className="btn-gold inline-flex mb-8">
              <Phone size={16} />
              Call (816) 820-1124
            </a>

            <div className="space-y-3">
              {[
                '✔ Licensed Missouri & Kansas Auctioneers',
                '✔ 10,000+ Registered Buyers',
                '✔ Local Kansas City Auction Company',
                '✔ Free No-Obligation Consultation',
                '✔ CAGA Certified Appraisers on Staff',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/80 text-sm">
                  <span className="text-yellow-500 font-bold">{item.split(' ')[0]}</span>
                  <span>{item.split(' ').slice(1).join(' ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Form */}
          <div className="card-dark p-8">
            <h3 className="text-white font-bold text-xl mb-6" style={{ fontFamily: 'Georgia, serif' }}>
              Get A Free Auction Evaluation
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-xs mb-1.5 uppercase tracking-wider">First Name</label>
                  <input type="text" placeholder="John" />
                </div>
                <div>
                  <label className="block text-white/60 text-xs mb-1.5 uppercase tracking-wider">Last Name</label>
                  <input type="text" placeholder="Smith" />
                </div>
              </div>
              <div>
                <label className="block text-white/60 text-xs mb-1.5 uppercase tracking-wider">Phone Number</label>
                <input type="tel" placeholder="(816) 555-0000" />
              </div>
              <div>
                <label className="block text-white/60 text-xs mb-1.5 uppercase tracking-wider">Email Address</label>
                <input type="email" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-white/60 text-xs mb-1.5 uppercase tracking-wider">What are you looking to sell?</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your estate, farm, business, vehicles, or other items..."
                  style={{ resize: 'vertical' }}
                />
              </div>
              <button type="submit" className="btn-gold w-full justify-center text-sm">
                Send My Free Consultation Request
              </button>
              <p className="text-white/30 text-xs text-center">
                No obligation. We'll contact you within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
