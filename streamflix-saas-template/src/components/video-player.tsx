"use client";
import Hls from "hls.js";
import { useEffect, useRef } from "react";

/** HLS player. Native HLS on Safari, hls.js elsewhere. Saves progress every 10s. */
export function VideoPlayer({ src, poster, titleId, startAt = 0 }: { src: string; poster?: string; titleId: string; startAt?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let hls: Hls | null = null;
    if (v.canPlayType("application/vnd.apple.mpegurl")) v.src = src;
    else if (Hls.isSupported()) { hls = new Hls(); hls.loadSource(src); hls.attachMedia(v); }
    const onMeta = () => { if (startAt) v.currentTime = startAt; };
    v.addEventListener("loadedmetadata", onMeta);
    const timer = setInterval(() => {
      if (v.paused || !v.duration) return;
      void fetch("/api/progress", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ titleId, seconds: Math.floor(v.currentTime), duration: Math.floor(v.duration) }) });
    }, 10_000);
    return () => { clearInterval(timer); v.removeEventListener("loadedmetadata", onMeta); hls?.destroy(); };
  }, [src, titleId, startAt]);
  return <video ref={ref} poster={poster} controls playsInline className="aspect-video w-full rounded-lg bg-black" aria-label="Video player" />;
}
