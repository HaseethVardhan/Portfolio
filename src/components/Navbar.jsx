import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const NAV_ITEMS = [
  {
    id: "home",
    targetId: "hero",
    label: "Home",
    icon: (
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6h-5v6H4a1 1 0 01-1-1v-9.5z"
        />
      </svg>
    ),
  },
  {
    id: "skills",
    targetId: "skills",
    label: "Skills",
    icon: (
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l8 4.5-8 4.5-8-4.5L12 3z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5"
        />
      </svg>
    ),
  },
  {
    id: "work",
    targetId: "work",
    label: "Work",
    icon: (
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <rect x="3" y="7" width="18" height="13" rx="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
      </svg>
    ),
  },
  {
    id: "blogs",
    targetId: "blogs",
    label: "Blogs",
    icon: (
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 4h9l5 5v11a1 1 0 01-1 1H6a1 1 0 01-1-1V5a1 1 0 011-1z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 4v5h5M9 13h6M9 17h4" />
      </svg>
    ),
  },
  {
    id: "contact",
    targetId: "contact",
    label: "Contact",
    icon: (
      <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7l8 6 8-6" />
      </svg>
    ),
  },
];

/**
 * Floating frosted-glass island navbar with Framer Motion spring pill indicator,
 * subtle scroll progress hairline, and adaptive mobile Dynamic-Island expansion.
 * Structured with a trailing utility slot for future extensions (e.g. theme toggle).
 */
const Navbar = ({ scrollContainerRef, activeOverride = null }) => {
  const [activeId, setActiveId] = useState(activeOverride || "home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const manualLockUntilRef = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();

  const currentActive = activeOverride || activeId;

  // Observe sections inside the Home scroll container for accurate scroll-spy
  useEffect(() => {
    if (activeOverride) return;
    const container = scrollContainerRef?.current;
    if (!container) return;

    const sectionMap = new Map(NAV_ITEMS.map((item) => [item.targetId, item.id]));
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.targetId)).filter(Boolean);
    if (elements.length === 0) return;

    const ratios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.intersectionRatio);
        });

        if (Date.now() < manualLockUntilRef.current) return;

        let bestTargetId = null;
        let bestRatio = 0;
        ratios.forEach((ratio, targetId) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestTargetId = targetId;
          }
        });

        if (bestTargetId && bestRatio >= 0.2) {
          const mapped = sectionMap.get(bestTargetId);
          if (mapped) setActiveId(mapped);
        }
      },
      {
        root: container,
        threshold: [0.15, 0.35, 0.55, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [scrollContainerRef, activeOverride]);

  // Track subtle scroll progress along the container (or window on subpages)
  useEffect(() => {
    const container = scrollContainerRef?.current;
    const target = container || window;

    const handleScroll = () => {
      if (container) {
        const max = container.scrollHeight - container.clientHeight;
        setScrollProgress(max > 0 ? Math.min(1, Math.max(0, container.scrollTop / max)) : 0);
      } else {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      }
    };

    handleScroll();
    target.addEventListener("scroll", handleScroll, { passive: true });
    return () => target.removeEventListener("scroll", handleScroll);
  }, [scrollContainerRef]);

  const handleSelect = (item) => {
    if (location.pathname !== "/") {
      navigate(`/#${item.targetId}`);
      return;
    }

    manualLockUntilRef.current = Date.now() + 750;
    setActiveId(item.id);

    const targetEl = document.getElementById(item.targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-3.5 sm:top-5 left-3.5 sm:left-1/2 sm:-translate-x-1/2 z-50 w-max max-w-[calc(100vw-5.25rem)] sm:max-w-[calc(100vw-9rem)]"
    >
      <nav
        aria-label="Primary navigation"
        className="relative flex items-center gap-1 sm:gap-1.5 p-1.5 rounded-full backdrop-blur-xl bg-white/75 dark:bg-zinc-950/80 border border-white/95 dark:border-zinc-800/90 ring-1 ring-inset ring-white/70 dark:ring-white/[0.06] shadow-[0_14px_38px_-10px_rgba(14,116,214,0.22)] dark:shadow-[0_16px_42px_-10px_rgba(0,0,0,0.85)] transition-colors duration-500 overflow-hidden"
      >
        {/* Navigation Links */}
        <ul className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = currentActive === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(item)}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-1.5 rounded-full font-jakarta text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer select-none ${
                    isActive
                      ? "text-white dark:text-zinc-950"
                      : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbarActivePill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-zinc-100 shadow-[0_6px_16px_-4px_rgba(15,23,42,0.45)] dark:shadow-[0_6px_18px_-4px_rgba(255,255,255,0.22)]"
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="sm:hidden">{item.icon}</span>
                    <span className="hidden sm:inline">{item.label}</span>

                    {/* Mobile Dynamic-Island active label */}
                    <AnimatePresence initial={false} mode="popLayout">
                      {isActive && (
                        <motion.span
                          key={item.id}
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="sm:hidden overflow-hidden whitespace-nowrap pr-0.5"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Subtle bottom scroll-progress hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-3 right-3 h-[1.5px] rounded-full overflow-hidden bg-sky-200/40 dark:bg-zinc-800/80"
        >
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-sky-500 to-cyan-400 dark:from-zinc-400 dark:via-zinc-200 dark:to-white transition-[width] duration-150 ease-out"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </nav>
    </motion.header>
  );
};

export default Navbar;
