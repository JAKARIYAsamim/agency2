import React from 'react';
import Reveal from './Reveal';

const brandsRow1 = [
  "Google", "Nike", "Spotify", "Aesop", "Vogue", "Off-White", "Netflix", "Tesla"
];

const brandsRow2 = [
  "Acne Studios", "Supreme", "Apple", "MoMA", "Balenciaga", "Rimowa", "Dyson", "Sony"
];

const Separator: React.FC<{ index: number }> = ({ index }) => {
  // varied separators for visual interest
  const shapes = [
    // Star
    <svg key="1" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-brand-lime w-8 h-8 md:w-16 md:h-16"><path d="M12 2L14.4 8.6L21.4 9.6L16.4 14.6L17.6 21.6L12 18.6L6.4 21.6L7.6 14.6L2.6 9.6L9.6 8.6L12 2Z"/></svg>,
    // Globe
    <svg key="2" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black w-8 h-8 md:w-16 md:h-16"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    // Asterisk
    <svg key="3" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 w-8 h-8 md:w-16 md:h-16"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>,
    // Bracket
    <span key="4" className="font-mono text-4xl md:text-8xl text-brand-lime font-bold">/</span>
  ];
  return (
    <div className="flex items-center justify-center mx-8 md:mx-16">
      {shapes[index % shapes.length]}
    </div>
  );
}

const BrandTicker: React.FC<{ brands: string[]; direction: 'left' | 'right'; speed?: string; variant?: 'fill' | 'outline' }> = ({ brands, direction, speed = '30s', variant = 'fill' }) => {
  return (
    <div className="flex overflow-hidden relative w-full select-none border-y border-black/10 bg-white hover:bg-gray-50 transition-colors duration-500">
      <div 
        className={`flex whitespace-nowrap py-6 md:py-12 items-center ${direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'}`}
        style={{ animationDuration: speed }}
      >
        {[...brands, ...brands, ...brands].map((brand, i) => (
          <div key={i} className="flex items-center group cursor-pointer">
             <Separator index={i} />
             <span 
                className={`text-6xl md:text-9xl font-bold font-sans tracking-tighter transition-all duration-300 transform group-hover:scale-105 group-hover:text-brand-lime group-hover:bg-none
                    ${variant === 'outline' 
                        ? 'text-transparent [-webkit-text-stroke:1px_#000] md:[-webkit-text-stroke:2px_#000]' 
                        : 'text-black'
                    }`}
             >
              {brand.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Metric: React.FC<{ label: string; value: string; desc: string }> = ({ label, value, desc }) => (
    <div className="flex flex-col gap-2 p-6 border-l border-black/10 first:border-l-0 min-w-[200px]">
        <span className="font-mono text-xs uppercase tracking-widest text-gray-500">{label}</span>
        <span className="text-4xl md:text-5xl font-serif italic text-black">{value}</span>
        <span className="text-xs text-gray-600 font-medium max-w-[150px]">{desc}</span>
    </div>
)

const Clients: React.FC = () => {
  return (
    <section className="w-full bg-[#fdfbf7] py-24 md:py-32 overflow-hidden flex flex-col justify-center relative">
      
      {/* Background Grid Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      {/* Header */}
      <div className="container mx-auto px-6 mb-20 relative z-10">
        <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b-2 border-black pb-8">
                <div className="max-w-2xl">
                     <div className="flex items-center gap-3 mb-4">
                        <div className="w-2 h-2 bg-brand-lime rounded-full animate-pulse"></div>
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-gray-400">[ TRUST_INDEX_V1.0 ]</span>
                     </div>
                     <h2 className="text-5xl md:text-8xl font-medium tracking-tight leading-[0.9]">
                        We engineer <br/>
                        <span className="font-serif italic text-gray-400">culture.</span>
                    </h2>
                </div>
                <div className="hidden md:block text-right">
                    <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-2">Deployed Projects</p>
                    <p className="text-4xl font-bold">142<span className="text-brand-lime">.</span></p>
                </div>
            </div>
        </Reveal>
      </div>

      {/* Marquees */}
      <div className="flex flex-col gap-0 border-t border-black relative z-10">
          <Reveal delay={100} effect="fade">
             <BrandTicker brands={brandsRow1} direction="left" speed="40s" variant="fill" />
          </Reveal>
      </div>

      {/* Bottom Metrics Grid */}
      <div className="container mx-auto px-6 mt-20 relative z-10">
          <Reveal delay={300}>
             <div className="bg-white border border-black/10 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center overflow-x-auto">
                 <Metric label="Valuation Added" value="$500M+" desc="Combined market cap growth for our clients." />
                 <Metric label="Global Reach" value="120+" desc="Countries reached by our digital campaigns." />
                 <Metric label="Awards Won" value="45" desc="Awwwards, Webbys, and FWA recognitions." />
                 
                 {/* CTA */}
                 <div className="p-6 md:p-8 flex-grow flex justify-end items-center">
                    <button className="group flex items-center gap-4 text-sm font-bold uppercase tracking-widest hover:text-brand-lime transition-colors">
                        View Case Studies
                        <div className="w-8 h-8 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                             →
                        </div>
                    </button>
                 </div>
             </div>
          </Reveal>
      </div>

    </section>
  );
};

export default Clients;