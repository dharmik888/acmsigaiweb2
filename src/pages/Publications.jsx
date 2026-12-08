import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react";

/* ──────────────────────────────────────────────
   Fallback Hook (replaces missing useBoundaryScrollNav)
   ────────────────────────────────────────────── */
const useBoundaryScrollNav = () => ({
  topPull: 0,
  bottomPull: 0,
});

/* ──────────────────────────────────────────────
   Tejas Magazine Archive — Complete Edition Data
   ────────────────────────────────────────────── */
const MAGAZINES = [
  {
    id: "vol-1",
    title: "Tejas Vol 1",
    editionTag: "INAUGURAL ISSUE",
    bookLink: "https://online.pubhtml5.com/hiwar/abef/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1728923642/TejasVol1.avif",
    },
    year: 2022,
    fallbackBg: "#0D47A1",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroCitrus",
  },
  {
    id: "vol-2",
    title: "Tejas Vol 2",
    editionTag: "NEURAL FRONTIERS",
    bookLink: "https://pubhtml5.com/hiwar/uqpn/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1728923716/TejasVol2.avif",
    },
    year: 2023,
    fallbackBg: "#1565C0",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroSky",
  },
  {
    id: "vol-3-1",
    title: "Tejas Vol 3.1",
    editionTag: "GENERATIVE SHIFT",
    bookLink: "https://pubhtml5.com/hiwar/vfrp/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1728923748/TejasVol3.1.avif",
    },
    year: 2023,
    fallbackBg: "#1976D2",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroLime",
  },
  {
    id: "vol-3-2",
    title: "Tejas Vol 3.2",
    editionTag: "MONOGRAPH EDITION",
    bookLink: "https://pubhtml5.com/hiwar/bcxj/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1729399795/TejasVol3.2.jpg",
    },
    year: 2024,
    fallbackBg: "#0D47A1",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroCitrus",
  },
  {
    id: "vol-4-1",
    title: "Tejas Vol 4.1",
    editionTag: "COGNITIVE SYSTEMS",
    bookLink: "https://online.pubhtml5.com/eqdgd/rjrs/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1729399795/TejasVol4.1.jpg",
    },
    year: 2024,
    fallbackBg: "#2196F3",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroSky",
  },
  {
    id: "vol-4-2",
    title: "Tejas Vol 4.2",
    editionTag: "QUANTUM & EDGE",
    bookLink: "https://online.pubhtml5.com/rylr/mdds/",
    image: {
      url: "https://res.cloudinary.com/df9us90ur/image/upload/v1748405489/TejasVolume42.jpg",
    },
    year: 2024,
    fallbackBg: "#1565C0",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroLime",
  },
  {
    id: "vol-5-1",
    title: "Tejas Vol 5.1",
    editionTag: "SYNTHESIS ISSUE",
    bookLink: "https://online.pubhtml5.com/fmpgh/fjuo/",
    image: {
      url: "https://i.ibb.co/mCWvTLqX/Tejas-5-1-Main.jpg",
    },
    year: 2025,
    fallbackBg: "#1976D2",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroCitrus",
  },
  {
    id: "vol-5-2",
    title: "Tejas Vol 5.2",
    editionTag: "LATEST ISSUE",
    bookLink: "https://online.pubhtml5.com/ammcl/bsop/",
    image: {
      url: "https://online.pubhtml5.com/ammcl/bsop/files/shot.jpg",
    },
    year: 2025,
    fallbackBg: "#0D47A1",
    fallbackInk: "#ffffff",
    cardBg: "bg-retroSky",
  },
];

/* ──────────────────────────────────────────────
   Scalloped Wavy Arch Divider (Blue Theme)
   ────────────────────────────────────────────── */
function ScallopedArchDivider() {
  const scallops = Array.from({ length: 28 }, (_, i) => {
    const startX = i * 50;
    const midX = startX + 25;
    const endX = startX + 50;
    return `Q ${midX},2 ${endX},22`;
  }).join(" ");

  return (
    <div
      className="relative w-full max-w-6xl mx-auto overflow-hidden select-none py-1"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1400 32"
        className="w-full h-5 sm:h-7 block text-black/45"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d={`M 0,22 ${scallops}`}
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="25"
          cy="4"
          r="2.8"
          fill="#2196F3"
          stroke="#000"
          strokeWidth="1"
        />
        <circle
          cx="700"
          cy="4"
          r="3"
          fill="#90CAF9"
          stroke="#000"
          strokeWidth="1"
        />
        <circle
          cx="1375"
          cy="4"
          r="2.8"
          fill="#0D47A1"
          stroke="#000"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Individual Magazine Cover Card in the Curved Arc
   ────────────────────────────────────────────── */
function ArcMagazineCard({ mag, isActive, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`${mag.title} (${mag.year}) - ${
        isActive ? "Click to open reader" : "Click to focus"
      }`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer select-none outline-none ${
        isActive
          ? "border-3 border-black shadow-brutal-lg ring-3 ring-retroOrange"
          : "border-3 border-black/80 hover:border-black shadow-brutal"
      }`}
      style={{
        width: "clamp(115px, 15vw, 175px)",
        aspectRatio: "3 / 4.15",
        backgroundColor: mag.fallbackBg,
      }}
    >
      {!imgError ? (
        <img
          src={mag.image.url}
          alt={`${mag.title} cover`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className="w-full h-full p-4 flex flex-col justify-between text-left"
          style={{ backgroundColor: mag.fallbackBg, color: mag.fallbackInk }}
        >
          <div className="font-mono text-[9px] font-bold uppercase tracking-widest opacity-80">
            TCET SIGAI
          </div>
          <div>
            <p className="font-mono text-[8px] uppercase tracking-wider opacity-75 mb-1">
              {mag.editionTag}
            </p>
            <div className="font-sans font-black text-base sm:text-lg leading-tight uppercase">
              {mag.title}
            </div>
          </div>
          <div className="font-mono text-[9px] uppercase tracking-widest opacity-75">
            {mag.year}
          </div>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      {isActive && (
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10 pointer-events-none">
          <span className="bg-retroOrange text-white font-mono text-[9px] font-black uppercase px-2 py-0.5 rounded border-2 border-black shadow-brutal-sm">
            ACTIVE
          </span>
          <span className="bg-retroWhite text-retroBlack font-mono text-[9px] font-bold px-2 py-0.5 rounded border-2 border-black shadow-brutal-sm">
            {mag.year}
          </span>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-retroNavy/95 via-retroNavy/70 to-transparent p-2.5 pt-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="font-mono text-[9.5px] font-bold uppercase text-white tracking-wider truncate max-w-[80%]">
          {mag.title}
        </span>
        <ArrowUpRight className="w-3.5 h-3.5 text-retroSky shrink-0" />
      </div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   Main Publications Page — Tejas Digital Section
   ────────────────────────────────────────────── */
export default function Publications() {
  const [activeIndex, setActiveIndex] = useState(MAGAZINES.length - 1);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );
  const activeMag = MAGAZINES[activeIndex] || MAGAZINES[0];

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useBoundaryScrollNav({
    prevTo: "/blogs",
    prevState: { fromNext: true, transitionDir: "up" },
    nextTo: "/team",
    nextState: { transitionDir: "down" },
  });

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : MAGAZINES.length - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev < MAGAZINES.length - 1 ? prev + 1 : 0));
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "Enter" && !e.target.closest("button, a")) {
        window.open(activeMag.bookLink, "_blank", "noopener,noreferrer");
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeMag.bookLink, handleNext, handlePrev]);

  const getCardTransform = (idx) => {
    const total = MAGAZINES.length;
    let diff = (idx - activeIndex) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
    const maxDiff = isMobile ? 2 : 3;

    const isVisible = Math.abs(diff) <= maxDiff;
    if (!isVisible) {
      return {
        x: diff * 200,
        y: 220,
        rotate: diff * 40,
        scale: 0.5,
        zIndex: 0,
        opacity: 0,
        pointerEvents: "none",
      };
    }

    const stepX = isMobile ? 78 : isTablet ? 105 : 132;
    const x = diff * stepX;
    // Center card rises up, outer cards dip down into a true arc
    const y = diff === 0 ? -24 : Math.pow(Math.abs(diff), 2) * (isMobile ? 14 : 18) + 6;
    const rotate = diff * (isMobile ? 11 : 14);
    const scale = diff === 0 ? 1.08 : Math.max(0.76, 1 - Math.abs(diff) * 0.08);
    const zIndex = 30 - Math.abs(diff) * 5;
    const opacity = diff === 0 ? 1 : Math.max(0.72, 1 - Math.abs(diff) * 0.09);

    return {
      x,
      y,
      rotate,
      scale,
      zIndex,
      opacity,
      pointerEvents: "auto",
    };
  };

  return (
    <div className="min-h-screen bg-paper-grid text-retroBlack selection:bg-retroOrange selection:text-white flex flex-col justify-between overflow-x-hidden relative">
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-14 flex flex-col items-center">
        {/* Curved Arc Showcase */}
        <div className="relative w-full max-w-5xl h-[270px] sm:h-[330px] md:h-[370px] flex items-center justify-center overflow-visible select-none my-1 sm:my-2">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-retroSky/70 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative w-full h-full flex items-center justify-center">
            {MAGAZINES.map((mag, idx) => {
              const diff = (idx - activeIndex) % MAGAZINES.length;
              const normalizedDiff =
                diff > MAGAZINES.length / 2
                  ? diff - MAGAZINES.length
                  : diff < -MAGAZINES.length / 2
                    ? diff + MAGAZINES.length
                    : diff;
              const isActive = normalizedDiff === 0;
              const transform = getCardTransform(idx);

              return (
                <motion.div
                  key={mag.id}
                  animate={transform}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 28,
                    mass: 0.6,
                  }}
                  className="absolute origin-bottom will-change-transform"
                  style={{ zIndex: transform.zIndex }}
                >
                  <ArcMagazineCard
                    mag={mag}
                    isActive={isActive}
                    onClick={() => {
                      if (isActive) {
                        window.open(
                          mag.bookLink,
                          "_blank",
                          "noopener,noreferrer",
                        );
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Display Title */}
        <div className="text-center mt-4 mb-2 sm:mt-6 sm:mb-3 select-none max-w-4xl mx-auto">
          <h1 className="font-black uppercase text-retroBlack tracking-[-0.03em] leading-[0.9] text-4xl sm:text-6xl md:text-7xl lg:text-[84px]">
            TEJAS
          </h1>

          <p className="mt-2 font-mono text-xs sm:text-sm font-bold text-retroBlack/70 uppercase tracking-[0.14em]">
            Click any magazine in the arc to focus · Click active card to launch
            reader
          </p>
        </div>

        {/* Bottom Control & Active Edition Bar */}
        <div
          className={`w-full max-w-4xl mx-auto my-3 sm:my-5 p-4 sm:p-5 ${
            activeMag.cardBg || "bg-retroCitrus"
          } border-3 border-black rounded-2xl shadow-brutal-lg flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-300`}
        >
          <button
            type="button"
            onClick={handlePrev}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 font-mono text-xs font-black uppercase tracking-[0.16em] text-retroBlack bg-retroWhite hover:bg-retroSky px-3.5 py-2 rounded-xl border-3 border-black shadow-brutal-sm btn-brutal-press cursor-pointer"
            aria-label="Previous edition"
          >
            <ChevronLeft className="w-4 h-4 text-retroNavy" />
            <span>PREV</span>
          </button>

          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center sm:text-left">
            <div>
              <div className="font-sans font-black text-lg sm:text-xl text-retroBlack uppercase tracking-tight">
                {activeMag.title}
              </div>
            </div>

            <a
              href={activeMag.bookLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-retroOrange hover:bg-retroNavy text-white font-mono text-xs font-black uppercase tracking-[0.14em] px-5 py-2.5 rounded-xl border-3 border-black shadow-brutal btn-brutal-press cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>LAUNCH FLIPBOOK</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 font-mono text-xs font-black uppercase tracking-[0.16em] text-retroBlack bg-retroWhite hover:bg-retroSky px-3.5 py-2 rounded-xl border-3 border-black shadow-brutal-sm btn-brutal-press cursor-pointer"
            aria-label="Next edition"
          >
            <span>NEXT</span>
            <ChevronRight className="w-4 h-4 text-retroNavy" />
          </button>
        </div>
      </main>
    </div>
  );
}
