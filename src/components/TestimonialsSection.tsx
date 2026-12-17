import React from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, Quote } from 'lucide-react';
import { optimizeCloudinaryImage } from '../utils/media';

export const TestimonialsSection: React.FC = () => {
  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="py-20 sm:py-24 bg-[#07090b] relative overflow-hidden text-white border-b border-white/10 section-defer">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_82%_55%,rgba(3,74,70,0.18),transparent_55%)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12 sm:mb-14">
        <div className="max-w-2xl space-y-3">
          <p className="text-[14px] font-montserrat font-extrabold tracking-widest text-[#0eb0a4] uppercase">
            CLIENT FEEDBACK
          </p>
          <h2 className="font-montserrat text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight text-white leading-snug sm:leading-tight text-balance">
            Trusted By Businesses That Want To Grow.
          </h2>
        </div>
      </div>

      {/* Continuous Auto-Moving Testimonial Track (No Manual Toggle Needed) */}
      <div className="relative z-10 overflow-hidden">
        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-20 bg-gradient-to-r from-[#07090b] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-20 bg-gradient-to-l from-[#07090b] to-transparent"
        />

        <div className="animate-marquee-slow py-2">
          {marqueeItems.map((item, idx) => {
            const isDuplicate = idx >= TESTIMONIALS.length;
            return (
              <article
                key={`${item.id}-${idx}`}
                aria-hidden={isDuplicate}
                className="w-[310px] sm:w-[430px] lg:w-[480px] shrink-0 mx-3 rounded-3xl bg-[#0e1214] border border-white/15 p-6 sm:p-8 shadow-2xl flex flex-col justify-between gap-6 hover:border-[#0eb0a4]/50 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#0eb0a4]/35 shrink-0" aria-hidden="true" />
                  </div>

                  <p className="text-[14px] sm:text-[16px] font-montserrat leading-relaxed text-slate-100">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#0eb0a4]/40 shrink-0 bg-[#080b0d]">
                      <img
                        src={optimizeCloudinaryImage(item.avatar, 240)}
                        alt={isDuplicate ? '' : item.clientName}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-montserrat text-[15px] sm:text-[16px] font-bold text-white truncate">
                        {item.clientName}
                      </h3>
                      <p className="text-[14px] font-montserrat text-slate-400 truncate">
                        {item.clientRole} · <span className="text-[#0eb0a4]">{item.company}</span>
                      </p>
                    </div>
                  </div>

                  <span className="text-[14px] font-montserrat font-bold text-[#0eb0a4] tabular-nums shrink-0 whitespace-nowrap">
                    {item.metricHighlight}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
