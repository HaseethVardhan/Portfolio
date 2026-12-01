import { motion } from "framer-motion";
import { useTheme } from "../context/theme";

/**
 * Standalone top-right celestial sky-portal toggle.
 * Displays a miniature animated day/night sky medallion with zero text:
 * - Light mode: sunlit azure lens with a glowing sun, rays, and tiny cloud wisp.
 * - Dark mode: midnight indigo lens with a luminous crescent moon and twinkling stars.
 */
const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      initial={{ opacity: 0, y: -14, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.92 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-3.5 right-3.5 sm:top-5 sm:right-6 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full p-[2px] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 transition-shadow duration-700 ${
        isDark
          ? "bg-gradient-to-b from-zinc-300/45 via-zinc-500/25 to-zinc-800/70 shadow-[0_12px_30px_-6px_rgba(0,0,0,0.9),0_0_20px_-4px_rgba(244,244,245,0.2)]"
          : "bg-gradient-to-b from-white via-white/90 to-sky-200/80 shadow-[0_12px_30px_-8px_rgba(14,116,214,0.35)]"
      }`}
    >
      {/* Circular mini-sky viewport */}
      <span
        className="relative isolate flex items-center justify-center w-full h-full rounded-full overflow-hidden"
        style={{ clipPath: "circle(50% at 50% 50%)" }}
      >
        {/* Day sky backdrop */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: isDark ? 0 : 1,
            background:
              "radial-gradient(circle at 35% 30%, #7dd3fc 0%, #38bdf8 52%, #0284c7 100%)",
          }}
        />

        {/* Night sky backdrop */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            opacity: isDark ? 1 : 0,
            background:
              "radial-gradient(circle at 70% 25%, #181a22 0%, #090a0f 58%, #020204 100%)",
          }}
        />

        {/* Specular glass rim highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full z-30"
          style={{
            background:
              "radial-gradient(ellipse 65% 40% at 50% 14%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.08) 55%, transparent 75%)",
          }}
        />

        {/* Sun + Tiny Cloud (Day State) */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            y: isDark ? 26 : 0,
            x: isDark ? -8 : 0,
            scale: isDark ? 0.45 : 1,
            rotate: isDark ? 75 : 0,
            opacity: isDark ? 0 : 1,
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 36 36"
            className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_0_6px_rgba(253,224,71,0.85)]"
            fill="none"
          >
            <defs>
              <radialGradient id="toggleSunGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fef9c3" />
                <stop offset="55%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#f59e0b" />
              </radialGradient>
            </defs>
            {/* Sun rays */}
            <g stroke="#fef08a" strokeWidth="1.9" strokeLinecap="round">
              <line x1="18" y1="3.5" x2="18" y2="6.2" />
              <line x1="18" y1="29.8" x2="18" y2="32.5" />
              <line x1="3.5" y1="18" x2="6.2" y2="18" />
              <line x1="29.8" y1="18" x2="32.5" y2="18" />
              <line x1="7.7" y1="7.7" x2="9.7" y2="9.7" />
              <line x1="26.3" y1="26.3" x2="28.3" y2="28.3" />
              <line x1="28.3" y1="7.7" x2="26.3" y2="9.7" />
              <line x1="9.7" y1="26.3" x2="7.7" y2="28.3" />
            </g>
            {/* Sun disc */}
            <circle cx="18" cy="18" r="7.2" fill="url(#toggleSunGrad)" />
          </svg>
        </motion.span>

        {/* Subtle passing cloud wisp at bottom in day mode */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 40 16"
          initial={false}
          animate={{
            x: isDark ? 16 : 0,
            opacity: isDark ? 0 : 0.9,
          }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -bottom-1 -right-1 w-8 h-3.5 z-20"
        >
          <path
            d="M6 15h26a4.5 4.5 0 0 0 .6-8.96A6.5 6.5 0 0 0 20.4 4.2 5.2 5.2 0 0 0 11 7.2 4 4 0 0 0 6 15z"
            fill="rgba(255,255,255,0.9)"
          />
        </motion.svg>

        {/* Crescent Moon + Twinkling Stars (Night State) */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            y: isDark ? 0 : -26,
            x: isDark ? 0 : 8,
            scale: isDark ? 1 : 0.45,
            rotate: isDark ? 0 : -55,
            opacity: isDark ? 1 : 0,
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-10 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 36 36"
            className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_0_6px_rgba(186,230,253,0.6)]"
            fill="none"
          >
            <defs>
              <linearGradient id="toggleMoonGrad" x1="8" y1="8" x2="26" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="55%" stopColor="#e0f2fe" />
                <stop offset="100%" stopColor="#93c5fd" />
              </linearGradient>
            </defs>
            {/* 4-point sparkle stars */}
            <path
              d="M27.5 6.5l.65 1.85 1.85.65-1.85.65-.65 1.85-.65-1.85-1.85-.65 1.85-.65.65-1.85z"
              fill="#e0f2fe"
            />
            <circle cx="9.5" cy="9.5" r="1.05" fill="#bae6fd" opacity="0.9" />
            <circle cx="28.5" cy="24.5" r="0.95" fill="#f8fafc" opacity="0.85" />
            {/* Crescent moon */}
            <path
              d="M22.8 22.7a7.8 7.8 0 0 1-9.5-9.5 7.9 7.9 0 1 0 9.5 9.5z"
              fill="url(#toggleMoonGrad)"
            />
          </svg>
        </motion.span>
      </span>
    </motion.button>
  );
};

export default ThemeToggle;
