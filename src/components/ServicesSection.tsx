import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Service } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: Service) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section id="services" className="bg-[#050608] relative">
      {/* High-Contrast Rounded White Sheet Transition (Matching Reference Video) */}
      <div className="bg-white text-[#07090b] rounded-t-[36px] sm:rounded-t-[56px] rounded-b-[36px] sm:rounded-b-[56px] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 shadow-[0_-20px_70px_rgba(0,0,0,0.75)]">
        <div className="max-w-6xl mx-auto">
          
          {/* Giant Centered Display Title + Balanced Desktop Subtitle */}
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-5">
            <h2 className="font-bebas text-[clamp(3.75rem,12.5vw,9.5rem)] font-black tracking-[-0.02em] uppercase leading-[0.86] text-[#07090b] select-none">
              SERVICES
            </h2>
            <h3 className="font-montserrat text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#07090b] leading-snug">
              Digital Experiences <br className="hidden sm:inline" />
              Built For Business <br className="hidden sm:inline" />
              Growth.
            </h3>
            <p className="font-montserrat text-[14px] sm:text-base text-zinc-600 max-w-xl mx-auto leading-relaxed">
              Every service is engineered to increase revenue, build instant customer trust, and deliver frictionless digital experiences.
            </p>
          </div>

          {/* Editorial Numbered Service Rows (Matching Video 01-04 Layout) */}
          <div className="border-b border-zinc-200">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                data-cursor="view"
                data-cursor-text="DETAILS"
                className="group w-full text-left border-t border-zinc-200 py-8 sm:py-10 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8 hover:bg-zinc-50/80 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#034A46]"
              >
                <div className="flex items-start sm:items-center gap-6 sm:gap-12 lg:gap-16 flex-1 min-w-0">
                  {/* Massive Condensed Index Number */}
                  <span className="font-bebas text-5xl sm:text-7xl lg:text-[84px] font-black leading-none text-[#07090b] group-hover:text-[#034A46] transition-colors tabular-nums shrink-0 w-14 sm:w-20">
                    {service.number}
                  </span>

                  {/* Service Title & Concise Summary */}
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h4 className="font-montserrat text-lg sm:text-2xl font-extrabold tracking-tight text-[#07090b] group-hover:text-[#034A46] transition-colors">
                        {service.title}
                      </h4>
                      <span className="font-montserrat text-[14px] text-zinc-500 font-semibold">
                        · {service.turnaroundTime}
                      </span>
                    </div>
                    <p className="font-montserrat text-[14px] sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Right Action Arrow */}
                <div className="flex items-center justify-end sm:justify-center shrink-0">
                  <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-zinc-300 bg-white flex items-center justify-center text-[#07090b] group-hover:bg-[#034A46] group-hover:border-[#034A46] group-hover:text-white transition-all duration-200 shadow-sm">
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
