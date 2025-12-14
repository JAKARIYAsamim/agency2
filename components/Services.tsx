import React, { useState } from 'react';
import Reveal from './Reveal';

const services = [
  { 
    id: '01', 
    name: "Strategy", 
    desc: "We define the roadmap for digital transformation.",
    tags: ["Brand Architecture", "Cultural Insight", "Positioning", "Market Analysis"] 
  },
  { 
    id: '02', 
    name: "Identity", 
    desc: "Visual systems that cut through the noise.",
    tags: ["Visual Systems", "Logo Design", "Typography", "Motion Guidelines"] 
  },
  { 
    id: '03', 
    name: "Digital", 
    desc: "Immersive web experiences pushing browser limits.",
    tags: ["Creative Coding", "Web Development", "UI/UX Design", "Three.js"] 
  },
  { 
    id: '04', 
    name: "Content", 
    desc: "Storytelling adapted for the algorithmic age.",
    tags: ["Art Direction", "3D Motion", "Campaign Assets", "Copywriting"] 
  }
];

const Marquee: React.FC<{ reverse?: boolean }> = ({ reverse }) => (
  <div className="bg-brand-lime border-y border-black py-3 md:py-5 overflow-hidden select-none relative z-20">
    <div className={`flex gap-12 md:gap-24 whitespace-nowrap ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
      {Array(10).fill("").map((_, i) => (
         <div key={i} className="flex items-center gap-12 md:gap-24">
            <span className="text-xl md:text-4xl font-mono font-black uppercase tracking-widest text-black">
                Capabilities
            </span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-8 md:h-8 text-black animate-spin-slow">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
            </svg>
            <span className="text-xl md:text-4xl font-mono font-black uppercase tracking-widest text-black">
                Services
            </span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-8 md:h-8 text-black animate-spin-slow">
                 <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
            </svg>
            <span className="text-xl md:text-4xl font-mono font-black uppercase tracking-widest text-black">
                Expertise
            </span>
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 md:w-8 md:h-8 text-black animate-spin-slow">
                 <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor"/>
            </svg>
         </div>
      ))}
    </div>
  </div>
);

const Services: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="w-full min-h-screen bg-white text-black relative z-20 overflow-hidden flex flex-col">
      
      {/* Top Marquee */}
      <Reveal className="flex-none" effect="fade">
        <Marquee />
      </Reveal>

      <div className="flex-grow flex flex-col justify-center container mx-auto px-4 md:px-8 max-w-[98%] xl:max-w-7xl py-12 md:py-24">
        
        {/* Section Header */}
        <Reveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 px-2 md:px-4">
                <h2 className="text-6xl md:text-9xl font-serif italic tracking-tighter leading-[0.85] mb-8 md:mb-0">
                    Our<br/>Expertise
                </h2>
                <div className="max-w-md text-base md:text-xl font-sans text-gray-500 leading-relaxed border-l-2 border-black pl-8">
                    We are a full-service agency partnering with brands to build digital products, identities, and campaigns that matter.
                </div>
            </div>
        </Reveal>

        {/* Interactive List */}
        <Reveal delay={200}>
            <div className="flex flex-col border-t-2 border-black">
            {services.map((service, index) => (
                <div 
                key={service.id} 
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative border-b-2 border-black cursor-pointer overflow-hidden"
                >
                
                {/* Animated Background Curtain */}
                <div className="absolute inset-0 bg-black origin-top transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-0"></div>

                {/* Content Container */}
                <div className="relative z-10 w-full px-2 md:px-8 py-10 md:py-16 flex flex-col lg:flex-row justify-between items-start lg:items-center">
                    
                    {/* Left: ID & Title */}
                    <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-12 w-full lg:w-1/2 mb-8 lg:mb-0">
                    <span className={`font-mono text-lg font-bold tracking-wider transition-colors duration-300 ${hoveredIndex === index ? 'text-brand-lime' : 'text-gray-400'}`}>
                        ({service.id})
                    </span>
                    <h3 className={`text-5xl md:text-7xl xl:text-8xl font-medium tracking-tight leading-none transition-all duration-300 ${hoveredIndex === index ? 'text-white translate-x-2 md:translate-x-6' : 'text-black'}`}>
                        {service.name}
                    </h3>
                    </div>

                    {/* Right: Info & Tags */}
                    {/* Mobile: Always visible. Desktop: Reveal on hover. */}
                    <div className="w-full lg:w-1/2 flex flex-col lg:items-end gap-6 relative">
                        
                        {/* Arrow Icon - Desktop Only Position */}
                        <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                            <div className={`w-32 h-32 rounded-full border border-white/20 flex items-center justify-center transition-all duration-500 ease-out ${hoveredIndex === index ? 'bg-brand-lime scale-100 rotate-0' : 'bg-transparent scale-50 rotate-45 opacity-0'}`}>
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-black">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </div>
                        </div>

                        {/* Description */}
                        <p className={`text-lg md:text-2xl font-serif italic max-w-lg lg:text-right transition-all duration-500 delay-75 lg:pr-32
                            ${hoveredIndex === index ? 'text-gray-200 lg:translate-y-0 opacity-100' : 'text-gray-600 lg:translate-y-8 lg:opacity-0'}
                        `}>
                            {service.desc}
                        </p>

                        {/* Tags */}
                        <div className={`flex flex-wrap lg:justify-end gap-2 transition-all duration-500 delay-100 lg:pr-32
                            ${hoveredIndex === index ? 'lg:translate-y-0 lg:opacity-100' : 'lg:translate-y-8 lg:opacity-0'}
                        `}>
                            {service.tags.map((tag, i) => (
                                <span key={i} className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider border transition-colors duration-300
                                    ${hoveredIndex === index ? 'bg-white/10 border-white/20 text-white' : 'bg-gray-100 border-gray-200 text-gray-500'}
                                `}>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Mobile Arrow (Always Visible) */}
                        <div className="lg:hidden mt-4 flex justify-end">
                            <div className="w-12 h-12 rounded-full border border-black flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </div>
                        </div>

                    </div>

                </div>
                </div>
            ))}
            </div>
        </Reveal>
      </div>

    </section>
  );
};

export default Services;