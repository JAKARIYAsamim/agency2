import React from 'react';
import Reveal from './Reveal';

interface ProjectProps {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  theme: 'lime' | 'purple' | 'blue' | 'pink';
  services: string[];
}

const projects: ProjectProps[] = [
  { 
    id: '01', 
    title: "Vogue Rewind", 
    category: "Editorial Platform", 
    year: "2024", 
    description: "A complete digital archival reimaging for the fashion giant, creating a non-linear browsing experience for Gen Z natives.",
    theme: "lime",
    services: ["Art Direction", "UI/UX Design", "Archive System"]
  },
  { 
    id: '02', 
    title: "Acid House", 
    category: "E-Commerce", 
    year: "2023", 
    description: "Challenging luxury retail norms with a brutalist, high-octane shopping experience that prioritizes speed and raw aesthetics.",
    theme: "purple",
    services: ["E-Commerce Strategy", "3D WebGL", "Motion"]
  },
  { 
    id: '03', 
    title: "Neo Tokyo", 
    category: "Immersive Web", 
    year: "2024", 
    description: "A browser-based city guide capturing the kinetic energy of Shibuya through sound-reactive visuals and interactive maps.",
    theme: "blue",
    services: ["Creative Coding", "Sound Design", "Interactive"]
  },
  { 
    id: '04', 
    title: "Raw Materials", 
    category: "Visual Identity", 
    year: "2023", 
    description: "Sustainable architecture firm identity focused on texture, honesty, and negative space.",
    theme: "pink",
    services: ["Brand Identity", "Typography", "Print Design"]
  },
];

// Reusable Dark Mode Header inspired by the Hero's SelectionHeader
const DarkSelectionHeader: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div className="relative inline-block p-2 group select-none">
      <div className="relative bg-transparent border-2 border-brand-lime text-brand-lime px-6 py-2 md:px-8 md:py-3 text-lg md:text-xl font-mono uppercase tracking-[0.2em] font-bold z-10 group-hover:bg-brand-lime group-hover:text-black transition-colors duration-300">
        {text}
      </div>
      {/* Decorative Handles */}
      <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-white border border-black z-20" />
      <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white border border-black z-20" />
      <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-white border border-black z-20" />
      <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-white border border-black z-20" />
    </div>
  );
};

// Pixel Pattern Background for Cards
const PixelArt: React.FC<{ theme: string }> = ({ theme }) => {
    const colors = {
        lime: 'bg-[#a3e635]',
        purple: 'bg-[#e9d5ff]',
        blue: 'bg-[#93c5fd]',
        pink: 'bg-pink-400'
    };
    const colorClass = colors[theme] || colors.lime;

    return (
        <div className="absolute inset-0 overflow-hidden bg-[#111]">
            {/* Base Gradient */}
            <div className={`absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_${theme === 'lime' ? '#a3e635' : theme === 'purple' ? '#e9d5ff' : '#93c5fd'},transparent_70%)]`}></div>
            
            {/* Animated Pixel Blocks */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] opacity-20">
                 <div className="grid grid-cols-12 gap-2 w-full h-full transform -rotate-12 scale-150">
                    {Array.from({ length: 60 }).map((_, i) => (
                        <div key={i} className={`${colorClass} w-full h-full opacity-0 animate-pulse`} 
                             style={{ 
                                 animationDuration: `${2 + Math.random() * 3}s`,
                                 animationDelay: `${Math.random() * 2}s`,
                                 opacity: Math.random() > 0.7 ? 0.3 : 0
                             }}></div>
                    ))}
                 </div>
            </div>

            {/* Scanline / Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.15]" 
                 style={{ backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
            
            {/* Floating geometric shape */}
            <div className={`absolute top-1/4 right-1/4 w-32 h-32 ${colorClass} mix-blend-overlay blur-3xl opacity-40 animate-float`}></div>
        </div>
    )
}

const WorkGrid: React.FC = () => {
  return (
    <section id="work" className="w-full bg-[#050505] text-[#e5e5e5] relative z-10 border-t border-white/10">
      
      {/* Section Background Texture */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      </div>

      {/* Intro Header */}
      <div className="w-full px-4 md:px-12 pt-24 pb-8 md:pt-40 md:pb-20 relative z-10 flex flex-col md:flex-row items-end justify-between bg-gradient-to-b from-[#050505] to-transparent">
         <div className="flex flex-col items-start gap-8 w-full md:w-auto">
             <Reveal>
                <DarkSelectionHeader text="Featured Projects" />
             </Reveal>
             <Reveal delay={200}>
                <h2 className="text-6xl md:text-[8rem] leading-[0.8] font-serif italic tracking-tighter text-white mix-blend-difference">
                    Selected<br/>Works
                </h2>
             </Reveal>
         </div>
         
         <div className="hidden md:flex flex-col items-end gap-2 mb-4">
             <Reveal delay={400} effect="fade">
                <div className="text-right font-mono text-xs uppercase text-gray-500 tracking-widest">
                    Index (01—04)
                </div>
                <div className="w-64 h-[1px] bg-gradient-to-r from-transparent to-brand-lime"></div>
             </Reveal>
         </div>
      </div>

      {/* Full Screen Sticky Stack */}
      <div className="w-full relative pb-[10vh]"> 
        {projects.map((project, index) => (
          <div 
            key={project.id}
            className="sticky top-0 w-full h-screen flex items-center justify-center p-0 md:p-6 overflow-hidden"
            style={{ 
               zIndex: index + 1,
            }}
          >
            {/* Card Container */}
            <div className="relative w-full h-full md:h-[90vh] bg-[#0a0a0a] md:rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col md:flex-row group transition-transform duration-500 ease-out hover:scale-[1.01]">
                
                {/* Visual Half (Mobile: Top, Desktop: Left) */}
                <div className="w-full md:w-[45%] h-[30vh] md:h-full relative overflow-hidden border-b md:border-b-0 md:border-r border-white/10 bg-[#000]">
                    <PixelArt theme={project.theme} />
                    
                    {/* Live Indicator */}
                    <div className="absolute top-6 left-6 z-20">
                         <div className="bg-black/40 backdrop-blur-md border border-white/10 text-white font-mono text-[10px] md:text-xs px-3 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full ${project.theme === 'lime' ? 'bg-brand-lime' : project.theme === 'purple' ? 'bg-purple-400' : 'bg-blue-400'} animate-pulse`}></div>
                            Live
                         </div>
                    </div>

                    {/* Giant Number Watermark - Styled differently now */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 opacity-20 mix-blend-overlay">
                        <span className="text-[30vw] md:text-[20vw] font-bold tracking-tighter text-white">{project.id}</span>
                    </div>
                </div>

                {/* Content Half (Mobile: Bottom, Desktop: Right) - STRUCTURED GRID LAYOUT */}
                <div className="w-full md:w-[55%] h-[70vh] md:h-full relative bg-[#080808] flex flex-col">
                    
                    {/* 1. Header Strip */}
                    <div className="w-full border-b border-white/10 p-6 md:px-10 md:py-6 flex justify-between items-center bg-white/[0.02]">
                        <div className="flex items-center gap-4">
                            <span className="text-brand-lime font-mono text-xl md:text-2xl font-bold tracking-tighter">/{project.id}</span>
                            <div className="h-4 w-px bg-white/20"></div>
                            <span className="text-gray-400 font-mono text-[10px] md:text-xs uppercase tracking-widest">{project.category}</span>
                        </div>
                        <div className="font-mono text-[10px] md:text-xs text-gray-500 border border-white/10 px-3 py-1 rounded-full bg-white/5">
                            Est. {project.year}
                        </div>
                    </div>

                    {/* 2. Main Body */}
                    <div className="flex-grow flex flex-col justify-center p-6 md:p-12 relative overflow-y-auto custom-scrollbar">
                        {/* Title */}
                        <h3 className="text-5xl md:text-7xl lg:text-8xl font-serif italic text-white mb-8 leading-[0.9] tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all duration-500">
                           {project.title}
                        </h3>
                        
                        {/* Divider */}
                        <div className="w-16 h-1 bg-brand-lime mb-8 transform origin-left group-hover:scale-x-150 transition-transform duration-500"></div>
                        
                        {/* Description */}
                        <p className="text-gray-400 text-lg md:text-2xl font-light leading-relaxed max-w-xl">
                            {project.description}
                        </p>
                    </div>

                    {/* 3. Footer / Specs Grid */}
                    <div className="grid grid-cols-2 border-t border-white/10 divide-x divide-white/10 bg-white/[0.01]">
                        
                        {/* Capabilities Cell */}
                        <div className="p-6 md:p-8 flex flex-col justify-between gap-4">
                            <span className="text-[10px] uppercase tracking-widest text-gray-600 font-mono block">Capabilities</span>
                            <div className="flex flex-wrap gap-2">
                               {project.services.map((tag, i) => (
                                   <span key={i} className="text-xs md:text-sm text-gray-300 font-sans border-b border-white/10 pb-0.5">{tag}</span>
                               ))}
                            </div>
                        </div>

                        {/* CTA Cell */}
                        <div className="p-6 md:p-8 flex flex-col justify-between items-start md:items-end group/btn cursor-pointer hover:bg-white/5 transition-colors">
                            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white mb-2 md:mb-0 group-hover/btn:bg-brand-lime group-hover/btn:text-black group-hover/btn:border-brand-lime transition-all duration-300">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transform group-hover/btn:-rotate-45 transition-transform duration-300">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </div>
                            <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-white/50 group-hover/btn:text-white transition-colors">Open Project</span>
                        </div>

                    </div>
                </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default WorkGrid;