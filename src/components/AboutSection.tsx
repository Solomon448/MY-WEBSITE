import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GlassIcon } from './GlassIcon';

interface AboutSectionProps {
  onOpenAboutModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenAboutModal }) => {
  const skills = ['Shopify Liquid', 'Ecommerce UX', 'WordPress & Elementor', 'Conversion Optimization', 'WhatsApp AI', 'Technical SEO'];

  return (
    <section
      id="about"
      className="py-24 sm:py-36 bg-[#050608] relative overflow-hidden text-white"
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
        
        {/* Top Interactive Raymarched Glass Sculptures (Row on Mobile, Corner Anchors on Desktop) */}
        <div className="flex items-center justify-center gap-6 mb-4 md:mb-0 md:block">
          {/* Top-Left: Sculpted Glass Torus */}
          <div className="md:absolute md:-top-10 md:left-0 lg:-left-12 animate-float z-20">
            <GlassIcon
              shape="torus"
              size={112}
              tint={[0.055, 0.69, 0.64]}
              autoRotateSpeed={0.55}
              ariaLabel="Interactive 3D glass torus — drag to orbit"
            />
          </div>

          {/* Top-Right: Chamfered Glass Cube */}
          <div className="md:absolute md:-top-8 md:right-0 lg:-right-12 animate-float-delayed z-20">
            <GlassIcon
              shape="cube"
              size={112}
              tint={[0.08, 0.72, 0.68]}
              autoRotateSpeed={-0.48}
              ariaLabel="Interactive 3D glass cube — drag to orbit"
            />
          </div>
        </div>

        {/* Bottom-Left: Crystal Orb Glass Sculpture */}
        <div className="hidden md:block absolute -bottom-10 left-4 lg:-left-8 animate-float-delayed z-20">
          <GlassIcon
            shape="sphere"
            size={108}
            tint={[0.04, 0.62, 0.58]}
            autoRotateSpeed={0.42}
            ariaLabel="Interactive 3D glass orb — drag to orbit"
          />
        </div>

        {/* Bottom-Right: Faceted Glass Gem / X Sculpture */}
        <div className="hidden md:block absolute -bottom-8 right-4 lg:-right-8 animate-float z-20">
          <GlassIcon
            shape="gem"
            size={114}
            tint={[0.07, 0.75, 0.7]}
            autoRotateSpeed={-0.52}
            ariaLabel="Interactive 3D glass gem — drag to orbit"
          />
        </div>

        {/* Centered Video-Style About Composition */}
        <div className="text-center space-y-8 py-4 relative z-10">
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
