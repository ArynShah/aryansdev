import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, Play } from "lucide-react";
import { ProjectArtwork } from "./ProjectArtwork";

function CarouselSlide({ project, shot, index }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [shot.src]);

  const showImage = shot.src && !failed;

  return (
    <div className="relative w-full h-full flex-shrink-0 snap-center flex flex-col items-center justify-center p-6 text-center overflow-hidden bg-[#16262B]">
      {showImage ? (
        <img
          src={shot.src}
          alt={shot.alt}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-0">
            <ProjectArtwork project={project} />
          </div>
          <div className="absolute inset-0 bg-[#142023]/48 backdrop-blur-[4px]" />
          <span className="relative z-10 font-display text-3xl font-bold text-white mb-2">
            0{index + 1}
          </span>
          <span className="relative z-10 font-mono text-[11px] text-white max-w-[300px] bg-[#142023]/76 px-3 py-1 border border-white/20">
            {shot.alt}
          </span>
          <span className="relative z-10 font-mono text-[9px] tracking-[0.12em] text-[#C8D6D6] mt-2">
            PLACE FILE AT public{shot.src}
          </span>
        </>
      )}
    </div>
  );
}

export function ProjectMedia({ project }) {
  const [tab, setTab] = useState("video");
  const [videoMounted, setVideoMounted] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const trackRef = useRef(null);

  const slides = project.screenshots || [];

  const goToSlide = (nextIdx) => {
    if (!slides.length) return;
    const clamped = (nextIdx + slides.length) % slides.length;
    setSlideIdx(clamped);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: clamped * trackRef.current.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const handleTrackScroll = () => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth || 1;
    const idx = Math.round(trackRef.current.scrollLeft / width);
    if (idx !== slideIdx) setSlideIdx(idx);
  };

  return (
    <div className="flex flex-col gap-2.5">
      {/* Mode switcher */}
      <div className="flex items-center justify-between">
        <div className="inline-flex border border-white/15 bg-[#142023] p-0.5">
          <button
            type="button"
            onClick={() => setTab("video")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors ${
              tab === "video"
                ? "bg-white text-[#142023] font-semibold"
                : "text-[#A8BDBD] hover:text-white"
            }`}
          >
            <Film className="w-3 h-3" />
            DEMO
          </button>
          <button
            type="button"
            onClick={() => setTab("shots")}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] transition-colors ${
              tab === "shots"
                ? "bg-white text-[#142023] font-semibold"
                : "text-[#A8BDBD] hover:text-white"
            }`}
          >
            <ImageIcon className="w-3 h-3" />
            SHOTS ({slides.length})
          </button>
        </div>

        <span className="font-mono text-[10px] tracking-[0.1em] text-[#9EB2B2]">
          16:9 // PREVIEW
        </span>
      </div>

      {/* 16:9 Frame */}
      <div className="relative aspect-video w-full overflow-hidden border border-white/18 bg-[#142023]">
        {tab === "video" ? (
          videoMounted && project.youtubeId ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
              title={`${project.title} Demo Video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => project.youtubeId && setVideoMounted(true)}
              className="group relative w-full h-full flex flex-col items-center justify-center p-4 text-center overflow-hidden"
            >
              <div className="absolute inset-0 scale-105 transition-transform duration-500 group-hover:scale-100">
                <ProjectArtwork project={project} />
              </div>
              <div className="absolute inset-0 bg-[#142023]/42 group-hover:bg-[#142023]/24 transition-colors duration-300" />

              <span className="relative z-10 w-14 h-14 flex items-center justify-center bg-white border border-white/70 mb-3 transition-transform duration-200 group-hover:scale-105 shadow-[3px_3px_0px_#485D60]">
                <Play className="w-4 h-4 fill-[#142023] text-[#142023] ml-0.5" />
              </span>
              <span className="relative z-10 font-mono text-[10px] tracking-[0.14em] font-medium text-white bg-[#142023]/80 border border-white/20 px-3 py-1">
                {project.youtubeId ? "PLAY DEMO VIDEO" : "YOUTUBE EMBED SLOT"}
              </span>
            </button>
          )
        ) : (
          <div className="relative w-full h-full">
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
            >
              {slides.map((shot, i) => (
                <CarouselSlide key={i} project={project} shot={shot} index={i} />
              ))}
            </div>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goToSlide(slideIdx - 1)}
                  aria-label="Previous screenshot"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-[#142023]/85 border border-white/25 text-white hover:bg-white hover:text-[#142023] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(slideIdx + 1)}
                  aria-label="Next screenshot"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-[#142023]/85 border border-white/25 text-white hover:bg-white hover:text-[#142023] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => goToSlide(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-1.5 transition-all ${
                        i === slideIdx ? "w-6 bg-white" : "w-1.5 bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}