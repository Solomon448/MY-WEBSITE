import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, TrendingUp, Calendar, User, Play, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { Project } from '../types';
import { optimizeCloudinaryImage, optimizeCloudinaryVideo } from '../utils/media';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onStartProject: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onStartProject }) => {
  const [activeMedia, setActiveMedia] = useState<'video' | number>('video');

  useEffect(() => {
    if (project) {
      setActiveMedia(project.videoUrl ? 'video' : 0);
    }
  }, [project]);

  if (!project) return null;

  const images = Array.from(
    new Set([
      ...(project.galleryImages || []),
      project.desktopImage,
      project.mobileImage,
    ].filter(Boolean))
  );

  const selectedImage =
    typeof activeMedia === 'number' && images[activeMedia]
      ? images[activeMedia]
      : project.desktopImage;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-[#0e1214] border border-white/15 rounded-3xl p-6 sm:p-10 text-white shadow-2xl max-h-[90vh] overflow-y-auto my-8"
      >
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-6 right-6 p-2.5 rounded-full bg-[#141b1d] border border-white/10 text-slate-300 hover:text-white hover:bg-[#034A46] transition-all cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-12">
          <span className="text-xs font-bold font-montserrat text-[#0eb0a4] uppercase tracking-widest">
            {project.category}
          </span>
          <h2 className="font-montserrat text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
            {project.title}
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-[14px] text-slate-400 font-montserrat pt-1">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#0eb0a4]" /> Client: {project.client}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#0eb0a4]" /> Year: {project.year}
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-montserrat font-semibold text-[#0eb0a4] hover:text-white transition-colors"
              >
                <span>Showcase Archive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-4 my-6 p-4 rounded-2xl bg-[#07090b] border border-white/10 tabular-nums">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="text-center">
              <p className="font-mono text-lg sm:text-2xl font-extrabold text-[#0eb0a4]">{m.value}</p>
              <p className="text-[14px] text-slate-400 font-montserrat">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Main Showcase Media (Video Reel or High-Res Mockup) */}
        <div className="space-y-3 my-6">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-black">
            {project.videoUrl && activeMedia === 'video' ? (
              <video
                key={project.videoUrl}
                src={optimizeCloudinaryVideo(project.videoUrl)}
                poster={optimizeCloudinaryImage(project.desktopImage, 1200)}
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={optimizeCloudinaryImage(selectedImage, 1200)}
                alt={project.title}
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            )}
          </div>

          {/* Clickable Gallery & Reel Selector Strip */}
          {(project.videoUrl || images.length > 1) && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
              {project.videoUrl && (
                <button
                  type="button"
                  onClick={() => setActiveMedia('video')}
                  className={`relative w-28 sm:w-32 aspect-[16/10] rounded-xl overflow-hidden border shrink-0 transition-all cursor-pointer ${
                    activeMedia === 'video'
                      ? 'border-[#0eb0a4] ring-2 ring-[#0eb0a4]/40'
                      : 'border-white/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={optimizeCloudinaryImage(project.desktopImage, 360)}
                    alt={`${project.title} reel`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover brightness-75"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/35 text-white">
                    <Play className="w-4 h-4 fill-current text-[#0eb0a4]" />
                    <span className="font-mono text-[9px] font-bold uppercase tracking-wider">Video Reel</span>
                  </div>
                </button>
              )}

              {images.map((imgUrl, idx) => {
                const isSelected = activeMedia === idx || (!project.videoUrl && activeMedia === 'video' && idx === 0);
                return (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setActiveMedia(idx)}
                    className={`relative w-28 sm:w-32 aspect-[16/10] rounded-xl overflow-hidden border shrink-0 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#0eb0a4] ring-2 ring-[#0eb0a4]/40'
                        : 'border-white/15 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={optimizeCloudinaryImage(imgUrl, 360)}
                      alt={`${project.title} mockup ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute bottom-1 right-1.5 px-1.5 py-0.5 rounded bg-black/70 text-[9px] font-mono text-white flex items-center gap-1">
                      <ImageIcon className="w-2.5 h-2.5 text-[#0eb0a4]" />
                      {idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Story Section */}
        <div className="space-y-4 my-6">
          <h3 className="font-montserrat text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#0eb0a4]" />
            Project Background & Strategy
          </h3>
          <p className="text-slate-300 text-[14px] sm:text-base font-montserrat leading-relaxed">
            {project.fullStory}
          </p>
        </div>

        {/* Key Deliverables & Features */}
        <div className="space-y-3 my-6">
          <h3 className="font-montserrat text-lg font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#0eb0a4]" />
            Key Conversion Features
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] sm:text-[15px] font-montserrat text-slate-300">
            {project.keyFeatures.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-[#141b1d] border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0eb0a4] mt-2.5 shrink-0" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tools Used */}
        <div className="my-6">
          <p className="text-xs font-montserrat font-bold text-slate-400 uppercase tracking-widest mb-2">
            TECHNOLOGY STACK
          </p>
          <div className="flex flex-wrap gap-2">
            {project.toolsUsed.map((tool) => (
              <span key={tool} className="px-3 py-1 rounded-md bg-[#141b1d] border border-white/10 text-xs font-mono text-slate-300">
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartProject();
            }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#034A46] text-white font-bold text-xs tracking-wider uppercase border border-[#0eb0a4] hover:bg-[#056a64] transition-colors cursor-pointer"
          >
            WANT A SIMILAR RESULT? START A PROJECT
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#141b1d] border border-white/15 text-white font-bold text-xs tracking-wider uppercase hover:bg-white/10 transition-colors cursor-pointer"
          >
            CLOSE CASE STUDY
          </button>
        </div>

      </div>
    </div>
  );
};
