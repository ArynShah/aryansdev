import React from "react";

export function HeroWaves({ parallax }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Layered neutral-teal atmosphere anchored in Yorktowne Green & Pacific Sea */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 18%, rgba(124, 148, 150, 0.48) 0%, rgba(72, 93, 96, 0.34) 38%, transparent 72%), linear-gradient(156deg, #16262B 0%, #233635 30%, #2B4344 62%, #3D5558 100%)",
        }}
      />

      {/* Fine crisp architectural grid fading smoothly into the horizon */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.34) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.34) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom, black 0%, transparent 74%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 74%)",
        }}
      />

      {/* Soft mist-teal depth halo behind upper-right contours */}
      <div
        className="absolute -right-28 -top-24 w-[540px] h-[540px] rounded-full opacity-45"
        style={{
          background:
            "radial-gradient(circle, #7C9496 0%, #485D60 40%, transparent 72%)",
          transform: `translate3d(${parallax.x * -1.1}px, ${parallax.y * -0.9}px, 0)`,
          transition: "transform 260ms ease-out",
        }}
      />

      {/* Wave Layer 1: Muted Sea-Mist / Yorktowne swell */}
      <div
        className="absolute -left-[8%] -right-[8%] bottom-[17%] h-[46%]"
        style={{
          transform: `translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.3}px, 0)`,
          transition: "transform 240ms ease-out",
        }}
      >
        <svg
          className="w-full h-full animate-wave-slow"
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
        >
          <path
            d="M0,185 C190,110 340,255 560,175 C780,95 940,225 1170,132 C1290,84 1375,112 1440,128 L1440,340 L0,340 Z"
            fill="#5D7477"
            fillOpacity="0.46"
          />
          <path
            d="M0,185 C190,110 340,255 560,175 C780,95 940,225 1170,132 C1290,84 1375,112 1440,128"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.38"
          />
          <path
            d="M0,214 C190,139 340,284 560,204 C780,124 940,254 1170,161 C1290,113 1375,141 1440,157"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeOpacity="0.18"
          />
        </svg>
      </div>

      {/* Wave Layer 2: Mallard / Pacific neutral-teal swell */}
      <div
        className="absolute -left-[9%] -right-[9%] bottom-[6%] h-[40%]"
        style={{
          transform: `translate3d(${parallax.x * -0.85}px, ${parallax.y * -0.55}px, 0)`,
          transition: "transform 220ms ease-out",
        }}
      >
        <svg
          className="w-full h-full animate-wave-mid"
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
        >
          <path
            d="M0,162 C170,88 300,220 510,145 C720,70 845,48 1020,132 C1175,206 1300,98 1440,146 L1440,310 L0,310 Z"
            fill="#2B4344"
            fillOpacity="0.92"
          />
          <path
            d="M0,162 C170,88 300,220 510,145 C720,70 845,48 1020,132 C1175,206 1300,98 1440,146"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.46"
          />
          <path
            d="M0,188 C170,114 300,246 510,171 C720,96 845,74 1020,158 C1175,232 1300,124 1440,172"
            fill="none"
            stroke="#C8D6D6"
            strokeWidth="1"
            strokeOpacity="0.24"
          />
        </svg>
      </div>

      {/* Wave Layer 3: Grounded slate-teal trough merging into the page canvas */}
      <div
        className="absolute -left-[9%] -right-[9%] -bottom-[2%] h-[30%]"
        style={{
          transform: `translate3d(${parallax.x * -1.35}px, ${parallax.y * -0.8}px, 0)`,
          transition: "transform 190ms ease-out",
        }}
      >
        <svg
          className="w-full h-full animate-wave-fast"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
        >
          <path
            d="M0,112 C220,170 400,52 640,118 C880,184 1080,66 1300,118 C1365,134 1408,122 1440,108 L1440,240 L0,240 Z"
            fill="#142023"
          />
          <path
            d="M0,112 C220,170 400,52 640,118 C880,184 1080,66 1300,118 C1365,134 1408,122 1440,108"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.32"
          />
        </svg>
      </div>

      {/* Subtle fine grain across hero gradient */}
      <div
        className="absolute inset-0 opacity-[0.085] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")",
          backgroundSize: "160px 160px",
        }}
      />
    </div>
  );
}