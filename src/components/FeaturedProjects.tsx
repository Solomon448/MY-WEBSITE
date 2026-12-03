import React, { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { LazyVideo } from './LazyVideo';
import { optimizeCloudinaryImage } from '../utils/media';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<string>('ALL');

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'ALL') return true;
    return p.categoryTag === filter;
  });

  return (
    <section
      id="work"
      className="py-24 sm:py-32 bg-[#050608] relative text-white border-b border-white/10 overflow-x-clip"
    >
      {/* Subtle Ambient Teal Glow (Zero Blur Filter Cost) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 40% at 50% 35%, rgba(3,74,70,0.16), transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header + Filter Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 sm:mb-20 gap-6">
          <div className="space-y-3">
            <p className="font-montserrat text-xs font-bold tracking-[0.2em] text-[#0eb0a4] uppercase">
              SELECTED CASE STUDIES
            </p>
            <h2 className="font-montserrat text-2xl sm:text-3xl lg:text-[40px] font-extrabold tracking-tight text-white leading-snug sm:leading-tight text-balance">
              Websites Built To Make An Impact.
            </h2>
          </div>

          {/* Interactive Category Filter Buttons (Single Straight Row) */}
          <div className="inline-flex flex-nowrap items-center gap-1 sm:gap-1.5 p-1.5 rounded-full bg-[#0d1114] border border-white/10 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar shrink-0">
            {['ALL', 'SHOPIFY', 'ECOMMERCE', 'WORDPRESS'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[12px] sm:text-[14px] font-bold tracking-wide font-montserrat transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-[#034A46] text-white shadow-md shadow-[#034A46]/40 border border-[#0eb0a4]/60'
                    : 'text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Stacked Rounded Cards (Matching Reference Video 00:05) */}
        <div className="space-y-10 sm:space-y-14 pb-8">
          {filteredProjects.map((project, index) => {
            const leftTopImg = project.galleryImages?.[0] || project.desktopImage;
            const leftBottomImg = project.galleryImages?.[1] || project.mobileImage;
            const rightShowcaseImg = project.galleryImages?.[2] || project.desktopImage;
            const stickyTop = 76 + Math.min(index, 4) * 14;

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                data-cursor="view"
                data-cursor-text="OPEN"
                style={{ top: `${stickyTop}px` }}
                className="group lg:sticky rounded-[28px] sm:rounded-[36px] bg-[#0b0e11] border border-white/15 hover:border-[#0eb0a4]/60 p-5 sm:p-7 lg:p-8 shadow-[0_-24px_60px_rgba(0,0,0,0.85)] transition-colors duration-300 cursor-pointer"
              >
                {/* Top Card Header Bar (Number + Client/Project Title + Action Pill) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-white/10">
                  <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                    <span className="font-bebas text-5xl sm:text-6xl font-black leading-none text-white group-hover:text-[#0eb0a4] transition-colors tabular-nums shrink-0">
                      0{index + 1}
                    </span>

                    <div className="min-w-0 space-y-0.5">
                      <p className="font-montserrat text-[11px] font-bold uppercase tracking-[0.16em] text-[#0eb0a4] truncate">
                        {project.category}
                      </p>
                      <h3 className="font-montserrat text-lg sm:text-2xl font-extrabold text-white truncate">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="self-start sm:self-auto inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-white/25 bg-white/[0.03] group-hover:bg-[#034A46] group-hover:border-[#0eb0a4] text-[14px] font-montserrat font-bold uppercase tracking-wider text-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>VIEW PROJECT</span>
                    <ArrowUpRight className="w-4 h-4 ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

                {/* 3-Tile Bento Media Showcase (Exact Video Composition: 2 Left Stacked + 1 Large Right) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4 pt-5 sm:pt-6">
                  
                  {/* Left Column: 2 Stacked Mockups */}
                  <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-3.5 sm:gap-4">
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#12171a] border border-white/10">
                      <img
                        src={optimizeCloudinaryImage(leftTopImg, 840)}
                        alt={`${project.title} desktop showcase`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#12171a] border border-white/10">
                      <img
                        src={optimizeCloudinaryImage(leftBottomImg, 840)}
                        alt={`${project.title} secondary mockup`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  {/* Right Column: Large Hero Media (Auto-playing Viewport-Aware Video or High-Res Mockup) */}
                  <div className="md:col-span-7 relative rounded-2xl overflow-hidden bg-[#12171a] border border-white/10 aspect-[16/10] md:aspect-auto md:h-full min-h-[220px] sm:min-h-[340px]">
                    {project.videoUrl ? (
                      <>
                        <LazyVideo
                          src={project.videoUrl}
                          poster={project.desktopImage}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                        />
                        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/80 border border-white/15 flex items-center gap-1.5 text-[10px] font-montserrat font-bold text-white uppercase tracking-wider">
                          <Play className="w-2.5 h-2.5 fill-current text-[#0eb0a4]" />
                          <span>Live Reel</span>
                        </div>
                      </>
                    ) : (
                      <img
                        src={optimizeCloudinaryImage(rightShowcaseImg, 1100)}
                        alt={`${project.title} full showcase`}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                  </div>

                </div>

                {/* Bottom Unboxed Summary & Key Metrics Row */}
                <div className="pt-5 mt-5 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <p className="font-montserrat text-[14px] sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14px] font-montserrat shrink-0 tabular-nums">
                    {project.metrics.map((metric, mIdx) => (
                      <React.Fragment key={metric.label}>
                        <span className="text-slate-400">
                          <strong className="text-[#0eb0a4] font-extrabold">{metric.value}</strong>{' '}
                          {metric.label}
                        </span>
                        {mIdx < project.metrics.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
