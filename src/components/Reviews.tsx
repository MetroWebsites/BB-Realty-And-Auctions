import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Lisa Wolf",
    text: "Professional, friendly, and honest. Great people to work with.",
    rating: 5,
  },
  {
    name: "Cindy Frakes",
    text: "I was very surprised at the quick ability of getting my item that I purchased sent to me so fast, very satisfied with the guidance and help!! Will return to this site often!",
    rating: 5,
  },
  {
    name: "Christopher Beale",
    text: "You can always find great deals on items @busybeeverauctions — always my first choice for auctions in Kansas City!",
    rating: 5,
  },
  {
    name: "Coree Loyet",
    text: "They auctioned my Grandmas farm. Very friendly, and seemed up front honest. They worked hard and got a huge job done. From what I heard the auction went smooth and quickly! I would recommend Busy Beever!",
    rating: 5,
  },
  {
    name: "Christopher Nichols",
    text: "Steve and his crew are awesome! Dependable auctioneer in KC area. Check them out!",
    rating: 5,
  },
  {
    name: "Don S.",
    text: "Great honest people to deal with....every time I contacted them with a question, they responded right away.....great auctions + estate sales....bought many items and look forward to buying many more in the future!!!",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <section className="section-padding bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block bg-yellow-900/20 border border-yellow-700/30 text-yellow-500 text-xs font-semibold uppercase tracking-widest px-4 py-1 rounded-full mb-3">
            Client Testimonials
          </span>
          <h2 className="section-title mb-1">
            What Our <span>Clients Say</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-3 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="fill-yellow-500 text-yellow-500" />
            ))}
            <span className="text-white font-bold ml-1">EXCELLENT</span>
          </div>
          <p className="text-white/40 text-sm">Based on 222+ Google Reviews</p>
          <div className="gold-divider mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="card-dark p-6 relative">
              <Quote size={28} className="text-yellow-800/50 absolute top-4 right-4" />
              <div className="flex items-center gap-1 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-white/75 text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
              <div className="border-t border-white/5 pt-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-yellow-900/30 border border-yellow-700/30 flex items-center justify-center text-yellow-500 font-bold text-sm">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{review.name}</div>
                  <div className="text-white/40 text-xs flex items-center gap-1">
                    <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google Review
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.google.com/search?q=BB+Realty+and+Auctions+Kansas+City+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold text-sm"
          >
            View All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
