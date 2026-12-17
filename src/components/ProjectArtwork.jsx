import React, { useEffect, useState } from "react";

export function ProjectArtwork({ project, className = "" }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project.coverImage]);

  if (project.coverImage && !imgFailed) {
    return (
      <img
        src={project.coverImage}
        alt={`${project.title} preview`}
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  switch (project.id) {
    case "creatoros":
      return (
        <svg
          className={`w-full h-full ${className}`}
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="co-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B625D" />
              <stop offset="48%" stopColor="#264A45" />
              <stop offset="100%" stopColor="#16262B" />
            </linearGradient>
          </defs>
          <rect width="400" height="600" fill="url(#co-grad)" />
          <g stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1">
            {[60, 120, 180, 240, 300, 360].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="600" />
            ))}
            {[100, 200, 300, 400, 500].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
          </g>
          <g fill="#7C9496" fillOpacity="0.34">
            <rect x="40" y="340" width="38" height="260" />
            <rect x="96" y="290" width="38" height="310" />
            <rect x="152" y="245" width="38" height="355" />
            <rect x="208" y="270" width="38" height="330" />
            <rect x="264" y="195" width="38" height="405" />
            <rect x="320" y="160" width="38" height="440" />
          </g>
          <path
            d="M0,385 C75,340 125,295 190,260 C250,228 295,188 400,155"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <circle cx="283" cy="199" r="7" fill="#264A45" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M0,445 C105,390 215,495 400,415 L400,600 L0,600 Z"
            fill="#2B4344"
            fillOpacity="0.88"
          />
          <path
            d="M0,445 C105,390 215,495 400,415"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.5"
          />
          <path
            d="M0,510 C125,465 245,555 400,485 L400,600 L0,600 Z"
            fill="#16262B"
          />
        </svg>
      );

    case "aurai":
      return (
        <svg
          className={`w-full h-full ${className}`}
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="au-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16262B" />
              <stop offset="52%" stopColor="#2B4344" />
              <stop offset="100%" stopColor="#485D60" />
            </linearGradient>
          </defs>
          <rect width="400" height="600" fill="url(#au-grad)" />
          <g fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1">
            <circle cx="200" cy="210" r="85" />
            <circle cx="200" cy="210" r="135" strokeDasharray="4 6" />
            <circle cx="200" cy="210" r="185" />
          </g>
          <path
            d="M-20,380 C95,330 130,195 210,175 C295,155 325,290 420,235"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeOpacity="0.88"
          />
          <path
            d="M-20,260 C90,285 135,345 225,305 C315,265 325,130 420,148"
            fill="none"
            stroke="#C8D6D6"
            strokeWidth="2"
            strokeOpacity="0.68"
          />
          <path
            d="M65,610 C120,445 165,340 205,245 C240,165 250,95 270,-10"
            fill="none"
            stroke="#9AB0B1"
            strokeWidth="1.6"
            strokeOpacity="0.58"
          />
          {[
            [115, 292],
            [210, 175],
            [225, 305],
            [144, 412],
            [316, 250],
            [248, 128],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="8" fill="#16262B" stroke="#FFFFFF" strokeWidth="1.8" />
              <circle cx={cx} cy={cy} r="2.2" fill="#FFFFFF" />
            </g>
          ))}
          <path
            d="M0,468 C115,412 225,515 400,442 L400,600 L0,600 Z"
            fill="#16262B"
            fillOpacity="0.92"
          />
          <path
            d="M0,468 C115,412 225,515 400,442"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />
        </svg>
      );

    case "mediclear":
      return (
        <svg
          className={`w-full h-full ${className}`}
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="mc-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#657D80" />
              <stop offset="48%" stopColor="#485D60" />
              <stop offset="100%" stopColor="#233635" />
            </linearGradient>
          </defs>
          <rect width="400" height="600" fill="url(#mc-grad)" />
          <g fill="none" stroke="#FFFFFF">
            <circle cx="200" cy="215" r="76" strokeOpacity="0.42" strokeWidth="1.2" />
            <circle cx="200" cy="215" r="118" strokeOpacity="0.24" strokeWidth="1" />
            <circle cx="200" cy="215" r="162" strokeOpacity="0.14" strokeWidth="1" />
          </g>
          <g stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1">
            <line x1="200" y1="120" x2="200" y2="310" />
            <line x1="105" y1="215" x2="295" y2="215" />
          </g>
          <path
            d="M0,365 L98,365 L128,318 L162,404 L198,332 L228,382 L256,365 L400,365"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeOpacity="0.92"
          />
          <path
            d="M0,435 C120,382 225,482 400,418 L400,600 L0,600 Z"
            fill="#2A3E3B"
            fillOpacity="0.9"
          />
          <path
            d="M0,502 C135,455 265,548 400,486 L400,600 L0,600 Z"
            fill="#16262B"
          />
          <path
            d="M0,435 C120,382 225,482 400,418"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.46"
          />
        </svg>
      );

    case "any-percent":
      return (
        <svg
          className={`w-full h-full ${className}`}
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ap-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3E5755" />
              <stop offset="50%" stopColor="#2A3E3B" />
              <stop offset="100%" stopColor="#16262B" />
            </linearGradient>
          </defs>
          <rect width="400" height="600" fill="url(#ap-grad)" />
          <circle cx="200" cy="215" r="106" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.4" />
          <circle cx="200" cy="215" r="82" fill="none" stroke="#FFFFFF" strokeOpacity="0.62" strokeWidth="2" strokeDasharray="34 14" />
          <circle cx="200" cy="215" r="56" fill="none" stroke="#C8D6D6" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="200" y1="215" x2="200" y2="142" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="200" y1="215" x2="258" y2="194" stroke="#C8D6D6" strokeWidth="2" strokeLinecap="round" />
          <circle cx="200" cy="215" r="5" fill="#FFFFFF" />
          <g stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.5">
            {[360, 385, 410].map((y, idx) => (
              <line key={y} x1="48" y1={y} x2={idx === 0 ? 310 : idx === 1 ? 260 : 345} y2={y} />
            ))}
          </g>
          <path
            d="M0,458 C120,404 245,508 400,432 L400,600 L0,600 Z"
            fill="#264A45"
            fillOpacity="0.82"
          />
          <path
            d="M0,515 C135,472 250,558 400,492 L400,600 L0,600 Z"
            fill="#16262B"
          />
          <path
            d="M0,458 C120,404 245,508 400,432"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeOpacity="0.46"
          />
        </svg>
      );

    default:
      return <div className={`w-full h-full tech-grid ${className}`} />;
  }
}