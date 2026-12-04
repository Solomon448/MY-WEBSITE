import React from 'react';
import { Award, CheckCircle2, ShoppingBag, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { GlobeStudy } from './GlobeStudy';

export const TrustStats: React.FC = () => {
  const stats = [
    {
      value: '100+',
      label: 'WEBSITES LAUNCHED',
      subtext: 'High-converting Shopify, WordPress, & custom web applications.',
      icon: <Award className="w-5 h-5 text-[#0eb0a4]" />,
    },
    {
      value: '5+',
      label: 'YEARS OF EXPERTISE',
      subtext: 'Specialized in ecommerce, UX design, & revenue growth.',
      icon: <ShoppingBag className="w-5 h-5 text-[#0eb0a4]" />,
    },
    {
      value: '100%',
      label: 'RESPONSIVE QUALITY',
      subtext: 'Pixel-perfect mobile layout & 90+ Google PageSpeed performance.',
      icon: <CheckCircle2 className="w-5 h-5 text-[#0eb0a4]" />,
    },
    {
      value: 'SHOPIFY',
      label: '& WORDPRESS EXPERT',
      subtext: 'End-to-end store build, theme customization, & WhatsApp AI.',
      icon: <ShieldCheck className="w-5 h-5 text-[#0eb0a4]" />,
    },
  ];

  return (
    <section className="relative z-20 py-14 sm:py-20 bg-[#080b0d] border-y border-white/10 section-defer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Label */}
        <div className="text-center mb-8">
          <p className="text-[14px] font-montserrat font-extrabold tracking-widest text-[#0eb0a4] uppercase">
            PROVEN TRACK RECORD &amp; GLOBAL REACH
          </p>
        </div>

        {/* 4 Cards Grid with 45px Display Values and 14px/16px Copy */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl bg-[#0e1416] border border-white/10 p-6 sm:p-7 hover:border-[#0eb0a4]/50 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2.5 rounded-xl bg-[#034A46]/20 border border-[#0eb0a4]/30 group-hover:border-[#0eb0a4] transition-colors">
                    {stat.icon}
                  </div>
                  <span className="text-xs font-mono text-slate-500 font-bold">0{idx + 1}</span>
                </div>

                {/* 45px Display Stat Heading */}
                <div className="font-bebas font-extrabold text-[45px] text-white tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-[#0eb0a4] group-hover:text-[#0eb0a4] transition-colors">
                  {stat.value}
                </div>

                {/* 14px/16px Label */}
                <div className="text-[14px] font-montserrat font-extrabold tracking-wider text-[#0eb0a4] uppercase mt-2">
                  {stat.label}
                </div>

                {/* 14px/15px Subtext */}
                <p className="text-[14px] sm:text-[15px] text-slate-300 mt-2 font-montserrat leading-relaxed">
                  {stat.subtext}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Global Client Reach Showcase with Interactive GlobeStudy */}
        <div className="mt-10 rounded-3xl bg-[#0e1416] border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-[14px] font-montserrat font-semibold text-[#0eb0a4]">
              <span>Worldwide Delivery</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>4 Active Hubs</span>
            </div>

            <h2 className="section-heading text-white text-balance">
              Building High-Converting Brands Across Every Timezone
            </h2>

            <p className="text-[15px] sm:text-[16px] font-montserrat text-slate-300 leading-relaxed">
              From North American ecommerce launches to European luxury storefronts and fast-growing brands across Africa and Asia-Pacific, every build is engineered for fast global loading, localized checkout trust, and smooth mobile browsing.
            </p>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] font-montserrat text-slate-400">
              <span>North America</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>United Kingdom &amp; EU</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>West Africa</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Asia-Pacific</span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#034A46] hover:bg-[#0eb0a4] text-white hover:text-[#050608] text-[15px] font-montserrat font-bold transition-colors whitespace-nowrap"
              >
                <span>Start a Global Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="text-[14px] font-montserrat text-slate-400">
                Drag globe to spin or click to drop a pin
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <GlobeStudy phrase="ELIJDEV·SHOPIFY·WORDPRESS·GLOBAL·" />
          </div>
        </div>
      </div>
    </section>
  );
};
