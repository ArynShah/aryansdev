import React, { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import { AboutRail } from "./components/AboutRail";
import { HeroWaves } from "./components/HeroWaves";
import { ProjectAccordion } from "./components/ProjectAccordion";
import { PROFILE } from "./data/projects";

export default function App() {
  const [activeId, setActiveId] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let rafId = null;
    const handleMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 16;
        const ny = (e.clientY / window.innerHeight - 0.5) * 10;
        setParallax({ x: nx, y: ny });
        rafId = null;
      });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#142023] text-white relative">
      {/* Subtle tactile grain */}
      <div className="paper-grain" aria-hidden="true" />

      {/* Pinned neutral-teal profile rail */}
      <AboutRail />

      <main className="lg:pr-[256px] xl:pr-[276px]">
        {/* Framed neutral-teal layered wave hero */}
        <div className="px-3 sm:px-5 lg:px-6 pt-3 sm:pt-5 lg:pt-6">
          <header className="relative min-h-[70vh] lg:min-h-[73vh] text-white flex flex-col justify-between px-6 sm:px-10 lg:px-12 pt-7 pb-32 sm:pb-36 overflow-hidden border border-white/14 shadow-2xl shadow-[#0F1B1F]/50">
            <HeroWaves parallax={parallax} />

            {/* Clean minimal top bar */}
            <div className="relative z-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-white/75 pr-20 lg:pr-0">
              <span>{PROFILE.domain}</span>
              <span className="hidden sm:inline">{PROFILE.location}</span>
            </div>

            {/* Razor-sharp left-aligned hero block */}
            <div
              className="relative z-10 my-auto py-8 max-w-2xl"
              style={{
                transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * 0.3}px, 0)`,
                transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <div className="inline-flex items-center gap-2.5 border border-white/24 bg-[#142023]/48 backdrop-blur-[4px] px-3 py-1 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] text-white">
                  {PROFILE.role}
                </span>
              </div>

              <h1 className="font-display font-bold text-[clamp(3.2rem,8.8vw,7.4rem)] leading-[0.88] tracking-[-0.055em] text-white select-none">
                ARYAN
                <br />
                SHAH<span className="text-[#9AB0B1]">.</span>
              </h1>

              <p className="font-mono text-[12px] sm:text-[13px] leading-relaxed text-white/82 max-w-md mt-6">
                Full-stack SaaS, reinforcement learning simulations, real-time
                platforms, and consumer web applications—engineered with clarity
                and restraint.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="group inline-flex items-center gap-3 px-6 py-3.5 bg-white text-[#142023] font-mono text-[11px] font-semibold tracking-[0.14em] border border-white hover:bg-transparent hover:text-white hover:border-white/75 transition-colors duration-200"
                >
                  <span>EXPLORE PROJECTS</span>
                  <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
                </button>
              </div>
            </div>
          </header>
        </div>

        {/* Peeking frosted-glass accordion straddling the wave horizon */}
        <ProjectAccordion
          activeId={activeId}
          setActiveId={setActiveId}
          onActivateFromPeek={() => {
            if (window.scrollY < window.innerHeight * 0.25) {
              scrollToProjects();
            }
          }}
        />
      </main>
    </div>
  );
}