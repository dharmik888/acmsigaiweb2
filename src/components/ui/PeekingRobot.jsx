import { useState, useEffect } from "react";
import { FaRotate, FaLightbulb } from "react-icons/fa6";

const PROMPTS = [
  {
    tag: "ABOUT SIGAI",
    text: "TCET ACM SIGAI is TCET Mumbai's official AI & ML student chapter, established in January 2023.",
  },
  {
    tag: "RESEARCH & PAPERS",
    text: "We focus on deep learning architectures, peer-reviewed papers, and step-by-step technical breakdowns.",
  },
  {
    tag: "EVENTS & HACKATHONS",
    text: "From Kaggle-style competitions and build sprints to industrial visits, we learn by building.",
  },
  {
    tag: "2026 HIGHLIGHT",
    text: "AI Crime Lab (July 2026) took students inside real-world deepfake investigation techniques!",
  },
  {
    tag: "CAREER PREP",
    text: "TECHNOLOGIA 2.0 (Aug 2026) geared students up with focused placement preparation and guidance.",
  },
  {
    tag: "GLOBAL SEMINAR",
    text: "'From Data to Decisions: The AI Revolution' (Sept 2026) brought international AI talks to campus.",
  },
  {
    tag: "ZEPHYR 2026",
    text: "We brought AI workshops and technical challenges to TCET's annual Zephyr fest (Sept 29 – Oct 1).",
  },
  {
    tag: "WORKSHOP & TALK",
    text: "Oct 2026 featured our Hands-on AI Tools Competition and the 'Augmented, Not Replaced' seminar!",
  },
];

export const PeekingRobot = () => {
  const [isVisibleViewport, setIsVisibleViewport] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(min-width: 768px)").matches
      : true,
  );
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [isPeeking, setIsPeeking] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsVisibleViewport(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Periodic peek logic (tablet/desktop only)
  useEffect(() => {
    if (!isVisibleViewport) return;
    let retractTimer;

    const triggerPeek = () => {
      if (!isHovered) {
        setCurrentPrompt(Math.floor(Math.random() * PROMPTS.length));
        setIsPeeking(true);

        retractTimer = setTimeout(() => {
          setIsPeeking(false);
        }, 6000);
      }
    };

    const initialTimer = setTimeout(triggerPeek, 2000);
    const interval = setInterval(triggerPeek, 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
      clearTimeout(retractTimer);
    };
  }, [isHovered, isVisibleViewport]);

  // Natural blinking loop (tablet/desktop only)
  useEffect(() => {
    if (!isVisibleViewport) return;
    let blinkTimeout;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => setIsBlinking(false), 150);
    }, 3500);

    return () => {
      clearInterval(blinkInterval);
      clearTimeout(blinkTimeout);
    };
  }, [isVisibleViewport]);

  if (!isVisibleViewport) {
    return null;
  }

  const promptData = PROMPTS[currentPrompt];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`hidden md:flex fixed bottom-0 left-6 sm:left-10 flex-col items-start z-50 select-none transition-transform duration-500 ease-in-out ${
        isPeeking || isHovered ? "translate-y-0" : "translate-y-full"
      }`}
    >
      {/* --- SPEECH BUBBLE --- */}
      <div
        className={`w-72 border-3 border-black bg-[#FDE047] bg-retroYellow p-4 rounded-2xl shadow-brutal-lg transition-all duration-300 absolute bottom-full mb-3 left-0 z-50 ${
          isHovered
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-90 pointer-events-none"
        }`}
      >
        <div className="flex justify-between items-center gap-2 mb-2 pb-1.5 border-b-2 border-black/20">
          <span className="font-black text-[9px] uppercase px-2 py-0.5 bg-black text-white rounded tracking-wider flex items-center gap-1">
            <FaLightbulb className="text-[#FDE047] text-retroYellow w-2.5 h-2.5" />
            {promptData.tag}
          </span>
          <span className="font-black text-[9px] uppercase text-black/60">
            SIGAI-BOT
          </span>
        </div>

        <p className="font-extrabold text-xs text-black leading-snug">
          "{promptData.text}"
        </p>

        <div className="mt-3 pt-2 border-t-2 border-black flex justify-end">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setCurrentPrompt((prev) => (prev + 1) % PROMPTS.length);
            }}
            className="flex items-center gap-1 text-[10px] font-black uppercase px-2.5 py-1 bg-white border-2 border-black rounded-xl shadow-brutal-sm btn-brutal-press hover:bg-[#F472B6] hover:bg-retroPink transition-colors"
          >
            <FaRotate className="w-2.5 h-2.5" /> Next Info
          </button>
        </div>

        <div className="absolute w-3.5 h-3.5 bg-[#FDE047] bg-retroYellow rotate-45 -bottom-2 left-8 border-r-3 border-b-3 border-black" />
      </div>
      {/* --- ROBOT CHARACTER --- */}
      <div className="cursor-pointer group relative flex items-center justify-center p-2">
        <div className="relative flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:-translate-y-1">
          {/* Spring Antenna (Wiggles & glows on hover) */}
          <div className="absolute -top-5 flex flex-col items-center z-10 origin-bottom transition-transform duration-300 group-hover:rotate-12 group-hover:-translate-y-0.5">
            <div className="w-3.5 h-3.5 bg-retroPink border-2 border-black rounded-full shadow-brutal-sm animate-pulse group-hover:animate-bounce group-hover:bg-retroLime transition-colors" />
            <div className="w-1 h-2.5 bg-black" />
          </div>

          {/* Left Ear Bolt */}
          <div className="w-2.5 h-4 bg-retroYellow border-2 border-black rounded-l-md -mr-0.5 transition-transform duration-300 group-hover:-translate-x-0.5" />

          {/* Face Container */}
          <div className="w-20 h-14 bg-retroOrange border-3 border-black rounded-2xl shadow-brutal flex flex-col items-center justify-center relative overflow-hidden px-2">
            {/* Visor / Eye Screen */}
            <div className="w-full h-8 bg-black rounded-xl border border-black/40 flex items-center justify-around px-2">
              {/* Left Eye */}
              <div
                className={`w-4 bg-white rounded-full border-2 border-black flex items-center justify-center transition-all duration-150 overflow-hidden ${
                  isBlinking ? "h-0.5 scale-x-110" : "h-4 group-hover:scale-125"
                }`}
              >
                {!isBlinking && (
                  <div className="w-2 h-2 bg-black rounded-full relative transition-transform duration-300 translate-x-0.5 -translate-y-0.5 group-hover:translate-x-0 group-hover:-translate-y-1 group-hover:scale-110">
                    {/* Specular eye shine */}
                    <div className="w-0.5 h-0.5 bg-white rounded-full absolute top-0.5 left-0.5" />
                  </div>
                )}
              </div>

              {/* Center Sensor Dot */}
              <div className="w-1 h-1 bg-retroPink rounded-full opacity-80 transition-all duration-300 group-hover:scale-150 group-hover:bg-retroLime" />

              {/* Right Eye */}
              <div
                className={`w-4 bg-white rounded-full border-2 border-black flex items-center justify-center transition-all duration-150 overflow-hidden ${
                  isBlinking ? "h-0.5 scale-x-110" : "h-4 group-hover:scale-125"
                }`}
              >
                {!isBlinking && (
                  <div className="w-2 h-2 bg-black rounded-full relative transition-transform duration-300 translate-x-0.5 -translate-y-0.5 group-hover:translate-x-0 group-hover:-translate-y-1 group-hover:scale-110">
                    {/* Specular eye shine */}
                    <div className="w-0.5 h-0.5 bg-white rounded-full absolute top-0.5 left-0.5" />
                  </div>
                )}
              </div>
            </div>

            {/* Mouth Grille (Animates into a happy equalizer on hover) */}
            <div className="flex items-end gap-1 mt-1 h-2">
              <div className="w-1 h-1.5 bg-black rounded-full transition-all duration-200 group-hover:h-2 group-hover:bg-retroYellow" />
              <div className="w-1 h-1.5 bg-black rounded-full transition-all duration-200 delay-75 group-hover:h-1 group-hover:bg-retroLime" />
              <div className="w-1 h-1.5 bg-black rounded-full transition-all duration-200 delay-150 group-hover:h-2 group-hover:bg-retroYellow" />
            </div>
          </div>

          {/* Right Ear Bolt */}
          <div className="w-2.5 h-4 bg-retroYellow border-2 border-black rounded-r-md -ml-0.5 transition-transform duration-300 group-hover:translate-x-0.5" />

          {/* Wire Claws (Wave up on hover) */}
          <div className="absolute -left-2 -bottom-1 z-20 flex flex-col items-end transition-transform duration-300 group-hover:-translate-y-2 group-hover:-translate-x-0.5 group-hover:-rotate-12">
            <div className="w-3 h-3 border-2 border-black bg-retroLime rounded-full" />
          </div>
          <div className="absolute -right-2 -bottom-1 z-20 flex flex-col items-start transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-0.5 group-hover:rotate-12">
            <div className="w-3 h-3 border-2 border-black bg-retroLime rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
