import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenAboutModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenAboutModal }) => {
  const skills = ['Shopify Liquid', 'Ecommerce UX', 'WordPress & Elementor', 'Conversion Optimization', 'WhatsApp AI', 'Technical SEO'];

  return (
    <section
      id="about"
      className="py-28 sm:py-36 bg-[#050608] relative overflow-hidden text-white"
    >
      {/* Subtle Ambient Teal Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 50%, rgba(3,74,70,0.2), transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top-Left Floating Architectural Crescent Accent */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute -top-6 left-2 lg:-left-10 w-20 h-20 rounded-2xl bg-[#0b1113]/90 border border-[#0eb0a4]/30 shadow-[0_18px_40px_rgba(3,74,70,0.35)] items-center justify-center animate-float pointer-events-none"
        >
          <svg viewBox="0 0 64 64" className="w-11 h-11">
            <defs>
              <linearGradient id="tealGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#0eb0a4" />
                <stop offset="100%" stopColor="#034A46" />
              </linearGradient>
            </defs>
            <path
              d="M42 12C26.5 12 14 24.5 14 40C14 46.8 16.4 53 20.4 57.8C12.8 53.2 7.8 44.8 7.8 35.2C7.8 20.6 19.6 8.8 34.2 8.8C37 8.8 39.6 9.2 42 10V12Z"
              fill="url(#tealGrad1)"
            />
            <circle cx="44" cy="24" r="5" fill="#0eb0a4" opacity="0.7" />
          </svg>
        </div>

        {/* Top-Right Floating Isometric Block Accent */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute -top-4 right-2 lg:-right-10 w-20 h-20 rounded-2xl bg-[#0b1113]/90 border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.6)] items-center justify-center animate-float-delayed pointer-events-none"
        >
          <svg viewBox="0 0 64 64" className="w-11 h-11">
            <polygon points="32,8 54,20 32,32 10,20" fill="#0eb0a4" fillOpacity="0.85" />
            <polygon points="10,20 32,32 32,56 10,44" fill="#034A46" />
            <polygon points="54,20 32,32 32,56 54,44" fill="#132224" stroke="#0eb0a4" strokeOpacity="0.5" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Bottom-Left Floating Creative Badge Accent */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute -bottom-8 left-6 lg:-left-6 w-20 h-20 rounded-2xl bg-[#0b1113]/90 border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.6)] items-center justify-center animate-float-delayed pointer-events-none"
        >
          <svg viewBox="0 0 64 64" className="w-11 h-11" fill="none">
            <circle cx="32" cy="32" r="22" stroke="#0eb0a4" strokeWidth="2.5" />
            <circle cx="24" cy="26" r="2.5" fill="#ffffff" />
            <circle cx="40" cy="26" r="2.5" fill="#ffffff" />
            <path d="M22 37C24.5 42 39.5 42 42 37" stroke="#0eb0a4" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Bottom-Right Floating Precision Cursor Accent */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute -bottom-6 right-6 lg:-right-6 w-20 h-20 rounded-2xl bg-[#0b1113]/90 border border-[#0eb0a4]/30 shadow-[0_18px_40px_rgba(3,74,70,0.35)] items-center justify-center animate-float pointer-events-none"
        >
          <svg viewBox="0 0 64 64" className="w-10 h-10" fill="none">
            <path
              d="M16 12L50 28L34 34L28 50L16 12Z"
              fill="url(#tealGrad1)"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Centered Video-Style About Composition */}
        <div className="text-center space-y-8 py-4">
          <h2 className="font-bebas text-[clamp(3.5rem,11vw,8rem)] font-black tracking-tight uppercase leading-[0.9] text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-300 to-slate-600/80 select-none">
            ABOUT ME
          </h2>

          <p className="font-montserrat text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
            With more than{' '}
            <strong className="text-white font-semibold">five years of experience</strong>{' '}
            in design, I focus on{' '}
            <strong className="text-white font-semibold">
              Shopify storefronts, WordPress platforms, and conversion-focused UX
            </strong>
            . I truly enjoy working with businesses that aim to stand out and present their best digital presence. Let&apos;s build something{' '}
            <strong className="text-white font-semibold">incredible together!</strong>
          </p>

          {/* Clean Unboxed Expertise Line */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[14px] font-montserrat text-slate-400 max-w-2xl mx-auto">
            {skills.map((skill, idx) => (
              <React.Fragment key={skill}>
                <span className="text-slate-300 font-medium">{skill}</span>
                {idx < skills.length - 1 && (
                  <span aria-hidden="true" className="text-[#0eb0a4]">·</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Centered Glowing Teal Pill CTA */}
          <div className="pt-2 flex justify-center">
            <button
              onClick={onOpenAboutModal}
              data-cursor="view"
              data-cursor-text="BIO"
              className="group inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gradient-to-r from-[#034A46] via-[#077f76] to-[#0eb0a4] text-white font-montserrat text-[14px] font-extrabold tracking-[0.1em] uppercase shadow-[0_0_30px_rgba(14,176,164,0.4)] hover:shadow-[0_0_45px_rgba(14,176,164,0.65)] hover:brightness-110 transition-all duration-200 cursor-pointer"
            >
              <span>MORE ABOUT ME</span>
              <ArrowUpRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
