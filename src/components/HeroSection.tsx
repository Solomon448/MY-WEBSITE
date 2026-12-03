import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/portfolioData';
import { optimizeCloudinaryImage } from '../utils/media';

interface HeroSectionProps {
  onStartProject: () => void;
  onViewWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartProject, onViewWork }) => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen pt-24 pb-10 sm:pb-14 flex flex-col justify-between overflow-hidden bg-[#050608] text-white"
    >
      {/* Subtle Studio Radial Glow Behind Central Portrait (Zero Blur Filter Cost) */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(14,176,164,0.16) 0%, rgba(3,74,70,0.24) 24%, rgba(5,6,8,0) 60%)',
        }}
      />

      {/* CENTER HERO COMPOSITION (Giant Metallic Headline + Overlapping Portrait) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-1 flex flex-col justify-center items-center pt-4 sm:pt-8">
        
        {/* Giant Full-Width Metallic Headline Behind Portrait */}
        <div className="relative w-full flex flex-col items-center justify-center">
          <h1
            className="font-bebas text-[clamp(3.6rem,15.4vw,13.6rem)] font-black tracking-[-0.02em] uppercase leading-[0.88] text-center whitespace-nowrap select-none text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-300 to-slate-600/80 drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)] z-0"
          >
            HI, I&apos;M SOLOMON
          </h1>

          {/* Central Cutout Portrait Overlapping the Metallic Letters */}
          <div
            onClick={onViewWork}
            data-cursor="view"
            data-cursor-text="WORK"
            className="relative z-10 -mt-10 sm:-mt-20 md:-mt-28 lg:-mt-36 w-[280px] sm:w-[370px] md:w-[420px] lg:w-[460px] aspect-[4/4.3] flex items-end justify-center cursor-pointer group"
          >
            <img
              src={optimizeCloudinaryImage(HERO_IMAGE, 900)}
              alt="Solomon Elijah (ELIJDEV) — Web Designer and Shopify Specialist"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-contain object-bottom group-hover:scale-[1.03] transition-transform duration-700 drop-shadow-[0_28px_50px_rgba(0,0,0,0.95)]"
            />
            {/* Bottom vignette so portrait blends cleanly into dark canvas */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050608] via-[#050608]/60 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* BOTTOM HERO RAIL (Left Editorial Statement · Right Glowing CTA, Matching Reference Video) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 pt-2 sm:pt-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t border-white/10 pt-6">
          
          {/* Bottom-Left: Crisp Role Bio & Unboxed Proof Metrics */}
          <div className="space-y-3 max-w-lg text-left">
            <p className="font-montserrat text-[14px] sm:text-[15px] font-semibold uppercase tracking-[0.1em] text-slate-200 leading-relaxed">
              A WEB DESIGNER &amp; SHOPIFY SPECIALIST DRIVEN BY CRAFTING HIGH-CONVERTING &amp; UNFORGETTABLE EXPERIENCES
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] font-montserrat text-slate-400 tabular-nums">
              <span className="text-[#0eb0a4] font-bold">5+ Years Experience</span>
              <span aria-hidden="true">·</span>
              <span>100+ Projects Completed</span>
              <span aria-hidden="true">·</span>
              <span>100% Client Satisfaction</span>
            </div>
          </div>

          {/* Bottom-Right: Glowing Gradient Pill CTA + View Work */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={onViewWork}
              data-cursor="view"
              data-cursor-text="WORK"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] text-slate-200 hover:text-white border border-white/15 font-montserrat text-[14px] font-bold tracking-[0.08em] uppercase transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>VIEW PROJECTS</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>

            <button
              onClick={onStartProject}
              className="group inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gradient-to-r from-[#034A46] via-[#077f76] to-[#0eb0a4] text-white font-montserrat text-[14px] font-extrabold tracking-[0.08em] uppercase shadow-[0_0_32px_rgba(14,176,164,0.45)] hover:shadow-[0_0_45px_rgba(14,176,164,0.7)] hover:brightness-110 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>CONTACT ME</span>
              <ArrowUpRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
