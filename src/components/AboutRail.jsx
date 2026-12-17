import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { PALETTE_SWATCHES, PROFILE } from "../data/projects";

export function AboutRail() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Desktop: Neutral slate-teal pinned right rail with pure white text */}
      <aside className="hidden lg:flex fixed top-0 right-0 h-screen w-[256px] xl:w-[276px] border-l border-white/12 bg-[#1A292D] z-30 flex-col justify-between p-6 overflow-hidden">
        <div>
          <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.16em] text-[#9EB2B2] mb-6">
            <span>PROFILE</span>
            <span className="inline-flex items-center gap-1.5 text-white font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C9496]" />
              2026
            </span>
          </div>

          <div className="mb-5">
            <h2 className="font-display font-bold text-base tracking-[-0.03em] leading-tight text-white">
              {PROFILE.brand}
            </h2>
            <p className="font-mono text-[10px] tracking-[0.08em] text-[#A8BDBD] mt-1">
              {PROFILE.status}
            </p>
          </div>

          <p className="font-mono text-[12px] leading-relaxed text-[#D0DDDD] border-t border-white/10 pt-5">
            {PROFILE.bio}
          </p>

          <div className="mt-6 pt-4 border-t border-white/10">
            <p className="font-mono text-[9px] tracking-[0.14em] text-[#9EB2B2] mb-2.5">
              FOCUS
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["FULL-STACK", "AI / RL", "CLOUD", "UI SYSTEMS"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[9px] tracking-[0.08em] px-2 py-1 bg-[#25373B] border border-white/12 text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-t border-white/10 pt-4">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#9EB2B2] mb-3">
              CONTACT
            </p>
            <div className="flex flex-col gap-2">
              {PROFILE.links.map((link) => {
                const isExternal = link.href.startsWith("http");
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer" : undefined}
                    title={link.isPhone ? `Call ${link.meta}` : link.meta}
                    className="group flex items-center justify-between font-mono text-[11px] tracking-[0.08em] text-white hover:text-[#C8D6D6] transition-colors py-1 border-b border-transparent hover:border-white/15"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        {link.label}
                      </span>
                      {link.meta && (
                        <span className="text-[9px] tracking-[0.04em] text-[#9EB2B2] truncate mt-0.5">
                          {link.meta}
                        </span>
                      )}
                    </div>
                    {link.isPhone ? (
                      <Phone className="w-3.5 h-3.5 text-[#9EB2B2] group-hover:text-white flex-shrink-0" />
                    ) : (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#9EB2B2] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white flex-shrink-0" />
                    )}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <span className="font-mono text-[10px] tracking-[0.1em] text-[#9EB2B2]">
              {PROFILE.location}
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              {PALETTE_SWATCHES.map((hex) => (
                <span
                  key={hex}
                  className="w-2 h-2 rounded-full border border-white/20"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile / Tablet trigger */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="lg:hidden fixed top-4 right-4 z-40 px-3.5 py-2 bg-[#1D2F33]/90 backdrop-blur-md text-white font-mono text-[10px] tracking-[0.14em] border border-white/25 active:scale-95 transition-transform"
      >
        ABOUT
      </button>

      {/* Mobile / Tablet bottom sheet */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="lg:hidden fixed inset-0 bg-[#0F1B1F]/70 backdrop-blur-[4px] z-40"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#1A292D] border-t border-white/20 p-6 max-h-[84vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#9EB2B2]">
                  PROFILE // {PROFILE.location}
                </span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close about panel"
                  className="p-1.5 border border-white/20 hover:bg-[#2B4344]"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              <h2 className="font-display font-bold text-lg tracking-tight text-white">
                {PROFILE.brand}
              </h2>
              <p className="font-mono text-[10px] tracking-[0.08em] text-[#A8BDBD] mt-0.5 mb-4">
                {PROFILE.status}
              </p>

              <p className="font-mono text-[12px] leading-relaxed text-[#D0DDDD] mb-6">
                {PROFILE.bio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-white/12 pt-4">
                {PROFILE.links.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noreferrer" : undefined}
                      className="flex items-center justify-between px-3 py-2.5 bg-[#24363A] border border-white/14 font-mono text-[11px] tracking-[0.08em] text-white"
                    >
                      <span className="truncate">
                        {link.label}
                        {link.meta ? ` · ${link.meta}` : ""}
                      </span>
                      {link.isPhone ? (
                        <Phone className="w-3.5 h-3.5 text-[#C8D6D6] flex-shrink-0" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#C8D6D6] flex-shrink-0" />
                      )}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}