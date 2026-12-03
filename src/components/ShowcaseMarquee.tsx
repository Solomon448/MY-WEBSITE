import React from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import { MARQUEE_SHOWCASE_ROW_1, MARQUEE_SHOWCASE_ROW_2, PROJECTS } from '../data/portfolioData';
import { MarqueeShowcaseItem, Project } from '../types';
import { LazyVideo } from './LazyVideo';
import { optimizeCloudinaryImage } from '../utils/media';

interface ShowcaseMarqueeProps {
  onSelectProject: (project: Project) => void;
}

const ShowcaseTile: React.FC<{
  item: MarqueeShowcaseItem;
  onSelect: () => void;
}> = ({ item, onSelect }) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      data-cursor="view"
      data-cursor-text="VIEW"
      className="group relative w-[260px] sm:w-[340px] lg:w-[400px] aspect-[16/10] rounded-2xl overflow-hidden bg-[#0e1214] border border-white/10 hover:border-[#0eb0a4]/60 shrink-0 transition-colors duration-300 shadow-2xl cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0eb0a4]"
    >
      {item.mediaType === 'video' ? (
        <LazyVideo
          src={item.mediaUrl}
          poster={item.posterUrl}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      ) : (
        <img
          src={optimizeCloudinaryImage(item.mediaUrl, 720)}
          alt={item.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
        />
      )}

      {/* Measured contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

      {/* Bottom Caption & Action */}
      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="font-montserrat text-[11px] uppercase tracking-widest text-[#0eb0a4] font-semibold truncate">
            {item.category}
          </p>
          <p className="font-montserrat text-[14px] sm:text-base font-bold text-white truncate">
            {item.title}
          </p>
        </div>

        <span className="w-8 h-8 rounded-full bg-black/75 border border-white/15 flex items-center justify-center text-white group-hover:bg-[#034A46] group-hover:border-[#0eb0a4] transition-colors shrink-0">
          {item.mediaType === 'video' ? (
            <Play className="w-3.5 h-3.5 fill-current" />
          ) : (
            <ArrowUpRight className="w-4 h-4" />
          )}
        </span>
      </div>
    </button>
  );
};

export const ShowcaseMarquee: React.FC<ShowcaseMarqueeProps> = ({ onSelectProject }) => {
  const row1 = [...MARQUEE_SHOWCASE_ROW_1, ...MARQUEE_SHOWCASE_ROW_1];
  const row2 = [...MARQUEE_SHOWCASE_ROW_2, ...MARQUEE_SHOWCASE_ROW_2];

  const handleOpenProject = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId) || PROJECTS[0];
    onSelectProject(found);
  };

  return (
    <section
      aria-label="Live Showcase Reel"
      className="py-6 sm:py-10 bg-[#050608] overflow-hidden relative select-none border-b border-white/5 space-y-4 sm:space-y-5"
    >
      {/* Left/Right Gradient Edge Fades */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#050608] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#050608] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Scrolling Left */}
      <div className="flex animate-marquee gap-4 sm:gap-5 px-2">
        {row1.map((item, idx) => (
          <ShowcaseTile
            key={`${item.id}-${idx}`}
            item={item}
            onSelect={() => handleOpenProject(item.projectId)}
          />
        ))}
      </div>

      {/* Row 2: Scrolling Right */}
      <div className="flex animate-marquee-reverse gap-4 sm:gap-5 px-2">
        {row2.map((item, idx) => (
          <ShowcaseTile
            key={`${item.id}-${idx}`}
            item={item}
            onSelect={() => handleOpenProject(item.projectId)}
          />
        ))}
      </div>
    </section>
  );
};
