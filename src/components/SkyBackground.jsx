import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import skyCloudsBg from "../assets/sky-clouds-bg.jpg";
import { useTheme } from "../context/theme";

const STAR_TINTS = ["#f8fafc", "#e0f2fe", "#dbeafe", "#fef3c7"];

// Deterministic starfield distributed predominantly in the upper & mid sky
const STARS = Array.from({ length: 84 }, (_, i) => {
  const seed1 = ((i * 73 + 19) % 97) / 97;
  const seed2 = ((i * 41 + 37) % 89) / 89;
  const seed3 = ((i * 29 + 11) % 53) / 53;
  const size = i % 11 === 0 ? 2.5 : i % 4 === 0 ? 2 : i % 2 === 0 ? 1.5 : 1;
  const top = 3 + Math.pow(seed2, 1.15) * 76;
  const minOpacity = 0.16 + seed3 * 0.22;
  const maxOpacity = Math.min(0.95, 0.55 + seed3 * 0.42);

  return {
    id: i,
    left: `${(2 + seed1 * 96).toFixed(2)}%`,
    top: `${top.toFixed(2)}%`,
    size,
    color: STAR_TINTS[i % STAR_TINTS.length],
    duration: `${(3.4 + seed3 * 4.2).toFixed(2)}s`,
    delay: `${(seed1 * 4.5).toFixed(2)}s`,
    minOpacity: minOpacity.toFixed(2),
    maxOpacity: maxOpacity.toFixed(2),
    hasGlow: size >= 2,
  };
});

const SPARKLE_STARS = [
  { id: "sp1", left: "18%", top: "14%", size: 12, delay: "0.4s", duration: "4.6s" },
  { id: "sp2", left: "78%", top: "19%", size: 14, delay: "1.3s", duration: "5.2s" },
  { id: "sp3", left: "34%", top: "28%", size: 10, delay: "2.1s", duration: "4.1s" },
  { id: "sp4", left: "88%", top: "36%", size: 11, delay: "0.9s", duration: "5.8s" },
  { id: "sp5", left: "11%", top: "52%", size: 10, delay: "1.8s", duration: "4.9s" },
  { id: "sp6", left: "68%", top: "9%", size: 11, delay: "2.7s", duration: "4.4s" },
];

/**
 * Shared living sky backdrop that smoothly transitions between sunlit blue clouds
 * and a deep starry moonlit night sky through a subtle atmospheric twilight veil.
 */
const SkyBackground = ({ softWash = false }) => {
  const { isDark } = useTheme();
  const isFirstRender = useRef(true);
  const [transitionCount, setTransitionCount] = useState(0);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setTransitionCount((c) => c + 1);
  }, [isDark]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      {/* ==================== DAY SKY LAYER ==================== */}
      <div
        className="absolute inset-0 transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ opacity: isDark ? 0 : 1 }}
      >
        {/* Base sky gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #3b96ec 0%, #76bdf8 34%, #cbe7ff 72%, #eef7ff 100%)",
          }}
        />

        {/* Painted clouds & sunlit sky image */}
        <img
          src={skyCloudsBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />

        {/* Soft luminous horizon & readability wash */}
        <div
          className="absolute inset-0"
          style={{
            background: softWash
              ? "linear-gradient(180deg, rgba(238,247,255,0.58) 0%, rgba(226,242,255,0.72) 55%, rgba(244,250,255,0.85) 100%)"
              : "linear-gradient(180deg, rgba(56,148,238,0.12) 0%, rgba(218,238,255,0.22) 55%, rgba(242,249,255,0.55) 100%)",
          }}
        />

        {/* Soft drifting CSS cloud puffs for extra depth */}
        <div className="animate-cloud-slow absolute -top-20 -left-24 w-[440px] h-[220px] rounded-full bg-white/35 blur-3xl" />
        <div className="animate-cloud-reverse absolute top-1/3 -right-28 w-[520px] h-[260px] rounded-full bg-white/40 blur-3xl" />
        <div className="animate-cloud-slow absolute -bottom-24 left-1/4 w-[600px] h-[240px] rounded-full bg-white/60 blur-3xl" />
      </div>

      {/* ==================== NIGHT SKY LAYER ==================== */}
      <div
        className="absolute inset-0 transition-opacity duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ opacity: isDark ? 1 : 0 }}
      >
        {/* Deep obsidian-black night sky gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: softWash
              ? "linear-gradient(180deg, #010103 0%, #040508 42%, #080a10 78%, #0c0f17 100%)"
              : "linear-gradient(180deg, #000000 0%, #030407 38%, #07090f 74%, #0d1018 100%)",
          }}
        />

        {/* Subtle moonlit nocturnal cloud silhouettes */}
        <img
          src={skyCloudsBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.11] mix-blend-screen"
          style={{
            filter: "brightness(0.2) contrast(1.35) saturate(0.15)",
          }}
        />

        {/* Drifting night cloud mist */}
        <div className="animate-cloud-slow absolute -top-16 -left-24 w-[460px] h-[220px] rounded-full bg-white/[0.025] blur-3xl" />
        <div className="animate-cloud-reverse absolute top-1/3 -right-28 w-[520px] h-[260px] rounded-full bg-zinc-200/[0.03] blur-3xl" />
        <div className="animate-cloud-slow absolute -bottom-24 left-1/4 w-[640px] h-[250px] rounded-full bg-zinc-300/[0.035] blur-3xl" />

        {/* Starfield */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            softWash ? "opacity-55" : "opacity-100"
          }`}
        >
          {STARS.map((star) => (
            <span
              key={star.id}
              className="animate-star-twinkle absolute rounded-full"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: star.color,
                boxShadow: star.hasGlow
                  ? `0 0 ${star.size * 3.5}px ${star.color}`
                  : "none",
                "--twinkle-duration": star.duration,
                "--twinkle-delay": star.delay,
                "--star-min-opacity": star.minOpacity,
                "--star-max-opacity": star.maxOpacity,
              }}
            />
          ))}

          {/* 4-point celestial sparkle stars */}
          {SPARKLE_STARS.map((sparkle) => (
            <svg
              key={sparkle.id}
              viewBox="0 0 24 24"
              className="animate-star-twinkle absolute"
              style={{
                left: sparkle.left,
                top: sparkle.top,
                width: `${sparkle.size}px`,
                height: `${sparkle.size}px`,
                "--twinkle-duration": sparkle.duration,
                "--twinkle-delay": sparkle.delay,
                "--star-min-opacity": "0.28",
                "--star-max-opacity": "0.92",
              }}
              fill="none"
            >
              <path
                d="M12 2l1.6 7.4L21 11l-7.4 1.6L12 20l-1.6-7.4L3 11l7.4-1.6L12 2z"
                fill="#e0f2fe"
              />
            </svg>
          ))}
        </div>

        {/* Soft horizon readability veil for dark mode */}
        <div
          className="absolute inset-0"
          style={{
            background: softWash
              ? "linear-gradient(180deg, rgba(2,2,4,0.34) 0%, rgba(5,6,10,0.48) 60%, rgba(9,11,16,0.65) 100%)"
              : "linear-gradient(180deg, rgba(0,0,0,0.16) 0%, rgba(4,5,9,0.22) 65%, rgba(10,12,18,0.45) 100%)",
          }}
        />
      </div>

      {/* ==================== LUMINOUS RISING MOON ==================== */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          y: isDark ? 0 : 54,
          scale: isDark ? 1 : 0.76,
          opacity: isDark ? (softWash ? 0.55 : 1) : 0,
        }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-16 left-5 sm:top-20 sm:left-12 md:left-[10%] w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center"
      >
        {/* Outer atmospheric moonlight halo */}
        <div
          className="animate-moon-halo absolute -inset-12 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(244,244,245,0.22) 0%, rgba(212,212,216,0.08) 42%, transparent 72%)",
          }}
        />

        {/* Detailed moon SVG */}
        <svg
          viewBox="0 0 100 100"
          className="relative w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_0_24px_rgba(186,230,253,0.45)]"
        >
          <defs>
            <radialGradient id="skyMoonSurface" cx="35%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#f1f5f9" />
              <stop offset="82%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </radialGradient>
            <mask id="skyMoonCrescentMask">
              <rect width="100" height="100" fill="black" />
              <circle cx="50" cy="50" r="36" fill="white" />
              <circle cx="67" cy="40" r="29" fill="black" />
            </mask>
          </defs>

          {/* Subtle dark side (earthshine) so it feels like a real celestial sphere */}
          <circle cx="50" cy="50" r="35.5" fill="rgba(148,163,184,0.14)" />

          {/* Illuminated crescent face with subtle lunar craters */}
          <g mask="url(#skyMoonCrescentMask)">
            <circle cx="50" cy="50" r="36" fill="url(#skyMoonSurface)" />
            <circle cx="34" cy="42" r="5.5" fill="rgba(148,163,184,0.26)" />
            <circle cx="27" cy="58" r="3.4" fill="rgba(148,163,184,0.22)" />
            <circle cx="43" cy="68" r="4.8" fill="rgba(148,163,184,0.2)" />
            <circle cx="40" cy="28" r="2.6" fill="rgba(148,163,184,0.2)" />
          </g>
        </svg>
      </motion.div>

      {/* ==================== TWILIGHT ATMOSPHERIC BRIDGE ==================== */}
      {transitionCount > 0 && (
        <motion.div
          key={transitionCount}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.52, 0] }}
          transition={{ duration: 1.25, times: [0, 0.42, 1], ease: "easeInOut" }}
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.2) 0%, rgba(79,70,229,0.24) 50%, rgba(236,72,153,0.16) 80%, rgba(251,146,60,0.14) 100%)",
          }}
        />
      )}

      {/* Fine stippled grain texture */}
      <div
        className={`sky-grain-overlay absolute inset-0 transition-opacity duration-1000 ${
          isDark ? "opacity-[0.06] mix-blend-soft-light" : "opacity-[0.09] mix-blend-overlay"
        }`}
      />
    </div>
  );
};

export default SkyBackground;
