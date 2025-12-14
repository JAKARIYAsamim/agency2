import React from 'react';
import PixelBackground from './PixelBackground';
import SelectionHeader from './SelectionHeader';

interface HeroProps {
  startAnimation?: boolean;
}

const Hero: React.FC<HeroProps> = ({ startAnimation = false }) => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-12 md:py-20">
      <PixelBackground />
      
      {/* Main Content Wrapper */}
      <div className="relative z-30 flex flex-col items-center text-center max-w-6xl mx-auto w-full mt-12 md:mt-0">
        
        {/* Top Tagline with Selection Box - Unique Glitch Slam Animation */}
        <div className={`mb-4 md:mb-2 relative z-50 ${startAnimation ? 'animate-glitch-slam' : 'opacity-0'}`}>
            {/* Inner div maintains the rotation and hover effect independently of the entrance animation */}
            <div className="transform -rotate-1 hover:rotate-0 transition-transform duration-500 origin-center">
                <SelectionHeader text="GEN Z BROKE" />
            </div>
        </div>

        {/* Massive Headline Group */}
        <div className="flex flex-col items-center leading-[0.85] tracking-tighter text-black">
            
            {/* Line 1 - Masked Slide Up */}
            <div className="overflow-hidden pb-1 md:pb-4">
                <h1 className={`text-[13vw] md:text-[9rem] lg:text-[10rem] font-medium tracking-tight transform ${startAnimation ? 'animate-mask-up delay-100' : 'translate-y-[110%]'}`}>
                  the marketing
                </h1>
            </div>

            {/* Line 2 with Sticker - Masked Slide Up with Delay */}
            <div className="flex items-center justify-center flex-wrap gap-2 md:gap-6 w-full">
                <div className="overflow-hidden pb-1 md:pb-4">
                    <h1 className={`text-[13vw] md:text-[9rem] lg:text-[10rem] font-medium tracking-tight transform ${startAnimation ? 'animate-mask-up delay-200' : 'translate-y-[110%]'}`}>
                       funnel
                    </h1>
                </div>
                
                {/* Green Highlight Box - Elastic Pop In */}
                <div className={`relative mt-2 md:mt-4 ${startAnimation ? 'animate-pop-in-elastic delay-600' : 'opacity-0'}`}>
                     <span className="bg-brand-lime px-3 py-1 md:px-5 md:py-2 text-[4vw] md:text-[2.5rem] font-sans font-medium rounded-none shadow-none inline-block align-middle transform -rotate-2 hover:scale-110 hover:rotate-3 transition-transform duration-300 cursor-default">
                        (part II)
                     </span>
                </div>
            </div>

        </div>

        {/* Subheadline - Blur In Up with longer delay */}
        <div className={`mt-6 md:mt-4 ${startAnimation ? 'animate-blur-in-up delay-700' : 'opacity-0'}`}>
            <p className="font-serif italic text-5xl md:text-[5rem] text-black leading-none">
                What now?
            </p>
        </div>

        {/* CTA Button - "Magic Pill" Style matching the requested image */}
        <div className={`mt-12 md:mt-16 ${startAnimation ? 'animate-blur-in-up delay-[850ms]' : 'opacity-0'}`}>
           <button 
             onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
             className="group relative inline-flex items-center justify-center"
           >
              {/* Glow Blur Effect (Behind) */}
              <div className="absolute inset-2 bg-purple-500 rounded-full blur-[24px] opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>

              {/* Button Body */}
              <div className="relative rounded-full px-14 py-5 overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1">
                  
                  {/* Animated Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-600 bg-[length:200%_auto] animate-gradient-move"></div>
                  
                  {/* Noise Texture Overlay (Keeps the 'PixelPop' vibe) */}
                  <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

                  {/* Top Gloss Reflection */}
                  <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/30 to-transparent opacity-90 pointer-events-none"></div>
                  
                  {/* Bottom Rim Reflection */}
                  <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-white/10 to-transparent opacity-50 pointer-events-none"></div>

                  {/* Inner Shadow Ring (Pill depth) */}
                  <div className="absolute inset-0 rounded-full shadow-[inset_0px_1px_1px_rgba(255,255,255,0.4),inset_0px_-2px_4px_rgba(0,0,0,0.2)]"></div>

                  {/* Content */}
                  <div className="relative flex items-center gap-3 z-10">
                      <span className="text-white font-sans text-xl font-medium tracking-wide drop-shadow-md">
                          Book a Meeting
                      </span>
                      <div className="flex relative items-center justify-center h-6 w-6">
                          {/* Large Star */}
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="animate-sparkle-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                          </svg>
                          {/* Small Star (Brand Lime accent) */}
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="#a3e635" className="animate-sparkle-2 absolute -top-1 -right-2">
                              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                          </svg>
                      </div>
                  </div>
              </div>
           </button>
        </div>

      </div>
      
      {/* Bottom Right Floating Action Button (Share) - Fade In & Float */}
      <div className={`absolute bottom-8 right-8 md:bottom-12 md:right-12 z-40 ${startAnimation ? 'animate-blur-in-up delay-1000' : 'opacity-0'}`}>
        <button className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-black/10 bg-white/50 backdrop-blur-sm hover:bg-black hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group animate-float-delayed">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:scale-110 group-hover:rotate-180 transition-transform duration-500">
                <circle cx="18" cy="5" r="3"></circle>
                <circle cx="6" cy="12" r="3"></circle>
                <circle cx="18" cy="19" r="3"></circle>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
            </svg>
        </button>
      </div>
      
      <style>{`
        /* Continuous Gradient Movement */
        @keyframes gradient-move {
          0% { background-position: 0% 50%; }
          100% { background-position: 200% 50%; }
        }
        .animate-gradient-move {
          animation: gradient-move 4s linear infinite;
        }

        /* Sparkle 1: Slow Rotate & Pulse */
        @keyframes sparkle-1 {
          0%, 100% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
          50% { transform: translate(-50%, -50%) scale(1.1) rotate(15deg); opacity: 0.9; }
        }
        .animate-sparkle-1 {
          animation: sparkle-1 3s ease-in-out infinite;
        }

        /* Sparkle 2: Faster Float & Scale */
        @keyframes sparkle-2 {
          0%, 100% { transform: scale(0.8) translateY(0); opacity: 0.8; }
          50% { transform: scale(1.2) translateY(-3px); opacity: 1; }
        }
        .animate-sparkle-2 {
          animation: sparkle-2 2s ease-in-out infinite reverse;
        }
      `}</style>

    </div>
  );
};

export default Hero;