import React from 'react';
import Reveal from './Reveal';

const reviews = [
  {
    quote: "They didn't just build a website. They built a digital cult for our brand.",
    author: "Sarah Jenkins",
    role: "VP Marketing, Nike",
    rating: 5
  },
  {
    quote: "Absolute chaos in the best way possible. Our conversion rates doubled.",
    author: "Marcus Thorne",
    role: "Director, Supreme",
    rating: 5
  },
  {
    quote: "PixelPop understands the internet better than the internet understands itself.",
    author: "Elena Ku",
    role: "Editor, Vogue",
    rating: 5
  },
  {
    quote: "Fast, brutal, and undeniably effective. The new identity is iconic.",
    author: "David Chen",
    role: "Founder, Off-White",
    rating: 5
  }
];

const Star: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-brand-lime">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
  </svg>
);

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="w-full bg-[#f4f4f5] border-t border-black text-black py-24 md:py-32 relative overflow-hidden flex flex-col justify-center">
        
        {/* Header */}
        <div className="container mx-auto px-6 mb-16 md:mb-24 flex flex-col md:flex-row items-end justify-between gap-8">
            <Reveal>
                <h2 className="text-5xl md:text-8xl font-serif italic tracking-tighter leading-[0.9]">
                    Client<br/>Confessionals
                </h2>
            </Reveal>
            <Reveal delay={200}>
                <div className="flex items-center gap-4">
                    <div className="flex gap-1">
                        {[1,2,3,4,5].map(i => <Star key={i} />)}
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-gray-500">5.0 Average Rating</span>
                </div>
            </Reveal>
        </div>

        {/* Scroll Track */}
        <Reveal delay={400} effect="fade">
            <div className="w-full overflow-hidden group">
                {/* Using arbitrary value for play-state pause on hover */}
                <div className="flex gap-8 animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap px-4 py-8">
                    {[...reviews, ...reviews, ...reviews].map((review, i) => (
                        <div key={i} className="inline-block w-[350px] md:w-[600px] bg-white border-2 border-black p-8 md:p-12 whitespace-normal flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-all duration-300 cursor-default">
                            <div className="flex gap-1 mb-6 opacity-60">
                                {[...Array(review.rating)].map((_, i) => <Star key={i} />)}
                            </div>
                            <p className="text-2xl md:text-3xl font-medium leading-tight mb-8 font-sans">
                                "{review.quote}"
                            </p>
                            <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                                <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold font-mono text-xs">
                                    {review.author.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-sm uppercase tracking-wide">{review.author}</div>
                                    <div className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">{review.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Reveal>

        {/* Decorative footer for section */}
        <div className="container mx-auto px-6 mt-8 flex justify-end">
            <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400">
                Verified reviews from verified legends
            </span>
        </div>

    </section>
  );
};

export default Reviews;