import React, { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, X } from "lucide-react";
import { PROJECTS } from "../data/projects";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectMedia } from "./ProjectMedia";

export function ProjectAccordion({ activeId, setActiveId, onActivateFromPeek }) {
  const cardRefs = useRef({});

  const handleSelect = (id) => {
    const next = activeId === id ? null : id;
    setActiveId(next);
    if (next && onActivateFromPeek) onActivateFromPeek();

    if (next && window.innerWidth < 1024 && cardRefs.current[id]) {
      setTimeout(() => {
        cardRefs.current[id]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 120);
    }
  };

  return (
    <section
      id="projects"
      aria-label="Aryan Shah Projects"
      className="relative z-20 w-full px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 pb-16 scroll-mt-6"
    >
      {/* Floating frosted section bar straddling the wave horizon */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="inline-flex items-center gap-2 bg-[#1A292D]/90 backdrop-blur-md border border-white/20 px-3 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white" />
          <span className="font-mono text-[10px] tracking-[0.14em] text-white font-medium">
            PROJECTS // 01—06
          </span>
        </div>

        <button
          type="button"
          onClick={() => activeId && setActiveId(null)}
          className={`hidden sm:inline-flex items-center gap-1.5 bg-[#1A292D]/90 backdrop-blur-md border border-white/18 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#C8D6D6] transition-colors ${
            activeId
              ? "hover:text-white hover:border-white/50 cursor-pointer"
              : "cursor-default"
          }`}
        >
          {activeId ? "CLOSE VIEW" : "HOVER TO UNFROST · CLICK TO EXPAND"}
        </button>
      </div>

      {/* DESKTOP: Frosted Glass Horizontal Accordion */}
      <div className="hidden lg:flex h-[64vh] min-h-[500px] max-h-[620px] gap-2.5">
        {PROJECTS.map((project) => {
          const isActive = activeId === project.id;
          const noneActive = activeId === null;

          const flexClass = isActive
            ? "flex-[6]"
            : noneActive
              ? project.isEmpty
                ? "flex-[0.8] hover:flex-[0.98]"
                : "flex-[1.22] hover:flex-[1.76]"
              : project.isEmpty
                ? "flex-[0.4] hover:flex-[0.54]"
                : "flex-[0.54] hover:flex-[0.76]";

          return (
            <motion.article
              key={project.id}
              layout
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              onClick={() => !isActive && handleSelect(project.id)}
              className={`group relative overflow-hidden border transition-[flex,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${flexClass} ${
                project.isEmpty
                  ? isActive
                    ? "bg-[#1A292D] border-dashed border-white/35"
                    : "tech-grid border-dashed border-white/18 hover:border-white/40 cursor-pointer"
                  : isActive
                    ? "bg-[#1A292D] border-white/28 shadow-2xl shadow-[#0F1B1F]/60"
                    : "bg-[#16262B] border-white/18 hover:border-white/60 cursor-pointer shadow-lg shadow-[#0F1B1F]/40"
              }`}
            >
              {/* COLLAPSED: Neutral-teal artwork under pure-white frosted glass veil */}
              {!isActive && (
                <>
                  {!project.isEmpty && (
                    <div className="absolute inset-0 overflow-hidden">
                      <div className="w-full h-full scale-[1.07] group-hover:scale-[1.0] transition-transform duration-700 ease-out">
                        <ProjectArtwork project={project} />
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-b from-[#142023]/52 via-transparent to-[#142023]/72" />

                      {/* Frosted glass: opaque mist at rest -> partially dissipates on hover */}
                      <div
                        aria-hidden="true"
                        className="frost-veil absolute inset-0 opacity-95 group-hover:opacity-18 transition-opacity duration-500 ease-out"
                      >
                        <div className="frost-grain absolute inset-0" />
                      </div>

                      {/* Crisp white glass sheen sweeping on hover */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/22 to-transparent pointer-events-none"
                      />
                    </div>
                  )}

                  <div className="relative z-10 w-full h-full flex flex-col justify-between p-4 select-none">
                    <div className="flex flex-col items-start gap-2">
                      <div className="w-full flex items-center justify-between">
                        <span
                          className={`font-mono text-[10px] tracking-[0.14em] font-medium ${
                            project.isEmpty ? "text-[#9EB2B2]" : "text-white/90"
                          }`}
                        >
                          {project.index}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${
                            project.isEmpty
                              ? "border border-[#8FA3A4]"
                              : "bg-white"
                          }`}
                        />
                      </div>

                      {noneActive && (
                        <div className="pt-1.5">
                          <div
                            className={`font-display font-bold text-sm xl:text-[15px] tracking-[-0.03em] leading-tight ${
                              project.isEmpty ? "text-[#C8D6D6]" : "text-white"
                            }`}
                          >
                            {project.isEmpty ? "OPEN" : project.title}
                          </div>
                          <div
                            className={`font-mono text-[9px] tracking-[0.1em] mt-1 ${
                              project.isEmpty
                                ? "text-[#8FA3A4]"
                                : "text-white/75"
                            }`}
                          >
                            {project.shortStat}
                          </div>
                        </div>
                      )}
                    </div>

                    {!noneActive && (
                      <span
                        className={`writing-vertical-up self-center font-display font-bold text-xs tracking-tight whitespace-nowrap ${
                          project.isEmpty ? "text-[#9EB2B2]" : "text-white"
                        }`}
                      >
                        {project.isEmpty ? "RESERVED" : project.title}
                      </span>
                    )}

                    <div
                      className={`font-display font-bold leading-none tracking-[-0.06em] transition-transform duration-300 group-hover:-translate-y-1 ${
                        noneActive
                          ? "text-[clamp(2.8rem,4.4vw,4rem)]"
                          : "text-sm text-center"
                      } ${
                        project.isEmpty
                          ? "text-white/16"
                          : "text-white/30 group-hover:text-white/80"
                      }`}
                    >
                      {noneActive ? project.index : "—"}
                    </div>
                  </div>
                </>
              )}

              {/* EXPANDED: Frost dissolves fully into neutral-teal workspace & crisp white text */}
              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="relative w-full h-full flex flex-col overflow-hidden"
                  >
                    {!project.isEmpty && (
                      <motion.div
                        aria-hidden="true"
                        initial={{ opacity: 0.95, scale: 1 }}
                        animate={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="frost-veil absolute inset-0 z-30 pointer-events-none"
                      />
                    )}

                    {project.isEmpty ? (
                      <div className="relative h-full tech-grid flex flex-col items-center justify-center text-center p-8">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveId(null);
                          }}
                          aria-label="Collapse slot"
                          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center border border-white/25 bg-[#1A292D] text-white hover:bg-white hover:text-[#142023] transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#9EB2B2] mb-2">
                          INDEX {project.index} // RESERVED
                        </span>
                        <h3 className="font-display font-bold text-3xl tracking-[-0.04em] text-white/65 mb-3">
                          COMING SOON
                        </h3>
                        <p className="font-mono text-[12px] leading-relaxed text-[#C8D6D6] max-w-sm">
                          {project.emptyNote}
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Clear cover banner header */}
                        <div className="relative px-6 xl:px-7 py-5 flex items-start justify-between gap-4 overflow-hidden border-b border-white/14">
                          <div className="absolute inset-0">
                            <ProjectArtwork project={project} />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-r from-[#142023]/90 via-[#142023]/65 to-[#142023]/40" />

                          <div className="relative z-10">
                            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#D0DDDD] mb-1.5">
                              <span>{project.index}</span>
                              <span>//</span>
                              <span>{project.category}</span>
                              <span className="hidden xl:inline text-[#9EB2B2]">
                                · {project.timeline}
                              </span>
                            </div>
                            <h3 className="font-display font-bold text-3xl xl:text-4xl tracking-[-0.04em] leading-none text-white">
                              {project.title}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveId(null);
                            }}
                            aria-label="Close project view"
                            className="relative z-10 inline-flex items-center justify-center w-9 h-9 border border-white/30 bg-[#142023]/65 text-white hover:bg-white hover:text-[#142023] transition-colors flex-shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Unified neutral-teal reading workspace */}
                        <div className="flex-1 p-6 xl:p-7 grid grid-cols-12 gap-6 items-start overflow-y-auto bg-[#1A292D]">
                          <div className="col-span-7">
                            <ProjectMedia project={project} />
                          </div>

                          <div className="col-span-5 flex flex-col justify-between h-full gap-4">
                            <div className="space-y-4">
                              <p className="font-mono text-[12px] leading-relaxed text-[#DCE6E6]">
                                {project.description}
                              </p>

                              <div className="grid grid-cols-3 gap-2">
                                {project.metrics.map((m) => (
                                  <div
                                    key={m.label}
                                    className="border border-white/12 bg-[#233539] px-2.5 py-2"
                                  >
                                    <div className="font-mono text-[9px] tracking-[0.1em] text-[#9EB2B2]">
                                      {m.label}
                                    </div>
                                    <div className="font-display font-bold text-xs text-white mt-0.5">
                                      {m.value}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="border border-white/12 bg-[#233539] p-3">
                                <div className="font-mono text-[9px] tracking-[0.14em] text-[#9EB2B2] mb-2">
                                  TECH STACK
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {project.stack.map((tech) => (
                                    <span
                                      key={tech}
                                      className="font-mono text-[10px] px-2 py-0.5 bg-[#1A292D] border border-white/14 text-white"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5 pt-1">
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-[#142023] font-mono text-[11px] tracking-[0.12em] font-semibold transition-colors bg-white hover:bg-[#485D60] hover:text-white shadow-[3px_3px_0px_#485D60]"
                              >
                                <span>{project.ctaLabel}</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                              <a
                                href={project.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${project.title} Source Code`}
                                className="inline-flex items-center justify-center w-11 h-11 border border-white/22 bg-[#233539] text-white hover:bg-white hover:text-[#142023] transition-colors"
                              >
                                <Code2 className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>

      {/* MOBILE / TABLET: Vertical neutral-teal frosted bars */}
      <div className="lg:hidden flex flex-col gap-2.5">
        {PROJECTS.map((project) => {
          const isActive = activeId === project.id;

          return (
            <article
              key={project.id}
              ref={(el) => (cardRefs.current[project.id] = el)}
              className={`border scroll-mt-4 overflow-hidden ${
                project.isEmpty
                  ? "tech-grid border-dashed border-white/22"
                  : "bg-[#1A292D] border-white/20"
              }`}
            >
              <button
                type="button"
                onClick={() => handleSelect(project.id)}
                className="relative w-full h-[74px] flex items-center justify-between px-4 text-left overflow-hidden"
              >
                {!project.isEmpty && (
                  <>
                    <div className="absolute inset-0">
                      <ProjectArtwork project={project} />
                    </div>
                    <div className="absolute inset-0 bg-[#142023]/52" />
                    <div
                      aria-hidden="true"
                      className={`frost-veil absolute inset-0 transition-opacity duration-500 ${
                        isActive ? "opacity-0" : "opacity-90"
                      }`}
                    />
                  </>
                )}

                <div className="relative z-10 flex items-center gap-3">
                  <span
                    className={`font-mono text-[10px] tracking-[0.12em] font-medium ${
                      project.isEmpty ? "text-[#9EB2B2]" : "text-white/80"
                    }`}
                  >
                    {project.index}
                  </span>
                  <span
                    className={`font-display font-bold text-base tracking-tight ${
                      project.isEmpty ? "text-[#C8D6D6]" : "text-white"
                    }`}
                  >
                    {project.isEmpty ? "COMING SOON" : project.title}
                  </span>
                </div>

                <span
                  className={`relative z-10 hidden sm:inline font-mono text-[10px] tracking-[0.1em] ${
                    project.isEmpty ? "text-[#8FA3A4]" : "text-white/85"
                  }`}
                >
                  {project.shortStat}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-5 pt-4 border-t border-white/12 space-y-4 bg-[#1A292D]">
                      {project.isEmpty ? (
                        <p className="font-mono text-[12px] text-[#C8D6D6] py-2">
                          {project.emptyNote}
                        </p>
                      ) : (
                        <>
                          <ProjectMedia project={project} />

                          <p className="font-mono text-[12px] leading-relaxed text-[#DCE6E6]">
                            {project.description}
                          </p>

                          <div className="grid grid-cols-3 gap-2">
                            {project.metrics.map((m) => (
                              <div
                                key={m.label}
                                className="border border-white/12 bg-[#233539] px-2.5 py-2"
                              >
                                <div className="font-mono text-[9px] tracking-[0.1em] text-[#9EB2B2]">
                                  {m.label}
                                </div>
                                <div className="font-display font-bold text-xs text-white mt-0.5">
                                  {m.value}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="border border-white/12 bg-[#233539] p-3">
                            <div className="font-mono text-[9px] tracking-[0.14em] text-[#9EB2B2] mb-2">
                              TECH STACK
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="font-mono text-[10px] px-2 py-0.5 bg-[#1A292D] border border-white/14 text-white"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-[#142023] bg-white font-mono text-[11px] tracking-[0.12em] font-semibold shadow-[3px_3px_0px_#485D60]"
                          >
                            <span>{project.ctaLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}