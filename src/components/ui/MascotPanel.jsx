import { useEffect, useRef, useState } from 'react';

/**
 * MascotPanel
 * Full turtle mascot with a fade-in and sun glow.
 * If /videos/turtle-walk.webm or .mp4 exist, the video plays ONCE when ~40%
 * visible and holds the last frame; otherwise the still image stays.
 */
export default function MascotPanel({ className = '' }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Rejects when the video files are missing or autoplay is blocked.
    videoRef.current?.play().catch(() => {});
  }, [isVisible]);

  return (
    <div
      ref={containerRef}
      className={`relative aspect-[9/16] overflow-hidden bg-navy-hero ${className}`}
    >
      <div className={`absolute inset-0 ${isVisible ? 'mascot-enter' : ''}`}>
        <img
            src="/images/turtle-mascot.webp"
            srcSet="/images/turtle-mascot-sm.webp 640w, /images/turtle-mascot.webp 941w"
            sizes="(max-width: 1024px) 100vw, 42vw"
            width={941}
            height={1672}
            loading="lazy"
            alt="Ram India Corp turtle mascot in green cap standing on a construction site"
            className={`h-full w-full object-cover`}
          />
      </div>

      <video
        ref={videoRef}
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setVideoPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover ${
          videoPlaying ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <source src="/videos/turtle-walk.webm" type="video/webm" />
        <source src="/videos/turtle-walk.mp4" type="video/mp4" />
      </video>

      <div aria-hidden="true" className="mascot-glow pointer-events-none absolute inset-0" />
    </div>
  );
}
