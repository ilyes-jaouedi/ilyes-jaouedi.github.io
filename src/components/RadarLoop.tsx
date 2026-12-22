"use client";

import { useEffect, useRef, useState } from "react";

/** Silent loop. Plays only while visible, never by itself for visitors who asked for less motion, and can always be paused. */
export default function RadarLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false); // the visitor's own choice wins over autoplay
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!stopped.current) v.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <figure className="mt-12 lg:mt-16">
      <div className="relative overflow-hidden rounded-lg">
        <video
          ref={ref}
          className="block w-full h-auto"
          width={1280}
          height={720}
          muted
          loop
          playsInline
          preload="none"
          poster="/radar-loop-poster.jpg"
          aria-label="Two cars on a motorway. Standard beamforming shows them as a blur, my radar method alone as points on and around them, and the camera-guided method as points on the cars."
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/radar-loop.mp4" type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the video" : "Play the video"}
          className="absolute top-3 right-3 grid place-items-center w-11 h-11 rounded-full cursor-pointer"
          style={{ background: "rgba(7,18,43,.78)", color: "#f3f7ff" }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M4 3h3.5v12H4zM10.5 3H14v12h-3.5z" /> : <path d="M5 2.5v13l10.5-6.5z" />}
          </svg>
        </button>
      </div>
      <figcaption className="small muted mt-3 max-w-[46rem]">
        The same radar data processed in three ways: standard beamforming, my radar method alone, then guided by the camera.
        Brightness and dot size show power, and only the points around the two cars are drawn. Real driving data from the RADIal dataset (Rebut et al., CVPR 2022).
      </figcaption>
    </figure>
  );
}
