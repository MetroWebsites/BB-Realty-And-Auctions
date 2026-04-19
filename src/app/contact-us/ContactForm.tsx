'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-yellow-900/30 border border-yellow-700/40 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-white font-bold text-xl mb-2" style={{ fontFamily: 'Georgia, serif' }}>
          Message Sent!
        </h3>
        <p className="text-white/60 text-sm">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-white/60 text-xs uppercase tracking-wider mb-1.5">First Name *</label>
          <input type="text" name="firstName" placeholder="John" required />
        </div>
        <div>
          <label className="block text-white/60 text-xs uppercase tracking-wider mb-1.5">Last Name *</label>
          <input type="text" name="lastName" placeholder="Smith" required />
        </div>
      </div>
      <div>
        <label className="block text-white/60 text-xs uppercase tracking-wider mb-1.5">Email Address *</label>
        <input type="email" name="email" placeholder="john@example.com" required />
      </div>
      <div>
        <label className="block text-white/60 text-xs uppercase tracking-wider mb-1.5">Phone Number</label>
        <input type="tel" name="phone" placeholder="(816) 555-0000" />
      </div>
      <div>
        <label className="block text-white/60 text-xs uppercase tracking-wider mb-1.5">City / Location</label>
        <input type="text" name="city" placeholder="Kansas City, MO" />
      </div>
      <div>
        <label className="block text-white/60 text-xs uppercase tracking-wider mb-1.5">What are you looking to sell?</label>
        <textarea
          name="message"
          rows={5}
          placeholder="Please describe the items, estate, farm, or business you'd like to liquidate..."
          style={{ resize: 'vertical' }}
        />
      </div>
      <button type="submit" className="btn-gold w-full justify-center">
        Send My Message
      </button>
      <p className="text-white/30 text-xs text-center">
        Free consultation, no obligation. We typically respond within 24 hours.
      </p>
    </form>
  );
}
