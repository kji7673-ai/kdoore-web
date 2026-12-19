"use client";

import { useState } from "react";

interface VideoPlayerProps {
  videoId: string;
}

export default function VideoPlayer({ videoId }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <div className="aspect-video w-full bg-black rounded-[20px] overflow-hidden border border-apple-divider-soft shadow-lg relative">
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title="케이두레 기업 소개 영상"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  // Use YouTube's high-res thumbnail (fallback to hqdefault if maxres isn't available)
  const thumbnailSrc = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label="케이두레 기업 소개 영상 재생"
      className="aspect-video w-full bg-apple-surface-pearl rounded-[20px] overflow-hidden border border-apple-divider-soft flex items-center justify-center relative group cursor-pointer shadow-lg p-0"
    >
      <img
        src={thumbnailSrc}
        alt="케이두레 기업 소개 영상 썸네일"
        className="absolute inset-0 w-full h-full object-cover opacity-80 motion-safe:group-hover:scale-105 transition-transform duration-700"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"
      />

      {/* Play Button */}
      <span
        aria-hidden="true"
        className="w-16 h-16 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg z-10 motion-safe:group-hover:scale-110 transition-transform"
      >
        <span className="w-0 h-0 border-t-8 border-t-transparent border-l-[14px] border-l-apple-primary border-b-8 border-b-transparent ml-1" />
      </span>
    </button>
  );
}
