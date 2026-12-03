import React, { useEffect, useRef, useState } from 'react';
import { optimizeCloudinaryImage, optimizeCloudinaryVideo } from '../utils/media';

interface LazyVideoProps {
  src: string;
  poster?: string;
  className?: string;
  controls?: boolean;
  eager?: boolean;
}

/**
 * Viewport-aware video player that only buffers and plays when near/inside the viewport,
 * pausing automatically when scrolled out of view to keep scrolling smooth and initial load fast.
 */
export const LazyVideo: React.FC<LazyVideoProps> = ({
  src,
  poster,
  className = '',
  controls = false,
  eager = false,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(eager);

  const optimizedSrc = optimizeCloudinaryVideo(src);
  const optimizedPoster = poster ? optimizeCloudinaryImage(poster, 900) : undefined;

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (videoEl.readyState >= 2) {
            videoEl.play().catch(() => {});
          }
        } else {
          if (!videoEl.paused) {
            videoEl.pause();
          }
        }
      },
      {
        rootMargin: '220px 0px',
        threshold: 0.05,
      }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? optimizedSrc : undefined}
      poster={optimizedPoster}
      controls={controls}
      autoPlay={shouldLoad}
      muted
      loop
      playsInline
      preload={shouldLoad ? 'metadata' : 'none'}
      className={className}
    />
  );
};
