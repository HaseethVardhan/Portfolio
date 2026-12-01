import { motion } from "framer-motion";
import haseethCartoon from "../assets/haseeth-cartoon.png";

const PROFILE_LINKS = [
  {
    name: "Resume",
    href: "https://drive.google.com/file/d/1SVotlezZHxmMDdNDGHKsi0wJE61kzXZw/view?usp=drive_link",
    primary: true,
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/haseethvardhankaduru",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/haseethvardhan",
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/haseethvardhan01/",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/haseethvardhan",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    ),
  },
];

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 pt-20 pb-10 sm:pt-24 sm:pb-12 snap-start"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[460px] sm:max-w-[500px] rounded-[32px] overflow-hidden border-2 border-white/80 dark:border-zinc-800/90 bg-gradient-to-b from-sky-300/30 via-white/20 to-white/60 dark:from-zinc-900/40 dark:via-zinc-950/60 dark:to-zinc-950/88 backdrop-blur-xl shadow-[0_28px_70px_-12px_rgba(14,90,175,0.28)] dark:shadow-[0_28px_70px_-12px_rgba(0,0,0,0.9)] transition-colors duration-500"
      >
        {/* Subtle inner sky highlight rim */}
        <div className="pointer-events-none absolute inset-0 rounded-[30px] ring-1 ring-inset ring-white/70 dark:ring-white/[0.06] z-30" />

        {/* Upper Cartoon Portrait Stage */}
        <div className="relative h-[300px] sm:h-[340px] w-full overflow-hidden">
          {/* Soft atmospheric halo behind character (day) */}
          <div
            className="absolute inset-x-0 bottom-0 h-56 pointer-events-none transition-opacity duration-700 opacity-100 dark:opacity-0"
            style={{
              background:
                "radial-gradient(circle at 62% 55%, rgba(255,255,255,0.65) 0%, rgba(186,230,253,0.25) 45%, transparent 72%)",
            }}
          />

          {/* Soft moonlit rim halo behind character (night) */}
          <div
            className="absolute inset-x-0 bottom-0 h-56 pointer-events-none transition-opacity duration-700 opacity-0 dark:opacity-100"
            style={{
              background:
                "radial-gradient(circle at 62% 55%, rgba(244,244,245,0.2) 0%, rgba(161,161,170,0.08) 45%, transparent 72%)",
            }}
          />

          {/* Top subtle badge */}
          <div className="absolute top-5 left-5 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/65 dark:bg-zinc-950/80 backdrop-blur-md border border-white/80 dark:border-zinc-800 shadow-xs transition-colors duration-500">
            <span className="w-2 h-2 rounded-full bg-sky-500 dark:bg-emerald-400 animate-pulse" />
            <span className="font-jakarta text-xs font-semibold text-slate-800 dark:text-zinc-100 tracking-tight">
              Open for Opportunities
            </span>
          </div>

          {/* Cartoon Silhouette (no background) */}
          <motion.img
            src={haseethCartoon}
            alt="Haseeth Vardhan cartoon illustration"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
            className="absolute bottom-[-16px] right-2 sm:right-6 h-[290px] sm:h-[330px] w-auto object-contain select-none pointer-events-none drop-shadow-[0_12px_24px_rgba(15,23,42,0.16)] dark:drop-shadow-[0_12px_28px_rgba(0,0,0,0.8)] z-10"
          />
        </div>

        {/* Frosted Glass Info & Links Panel (inspired by reference card) */}
        <div className="relative z-20 px-6 pt-6 pb-6 sm:px-7 sm:pb-7 bg-gradient-to-t from-white/95 via-white/86 to-white/65 dark:from-zinc-950/96 dark:via-zinc-950/90 dark:to-zinc-950/78 backdrop-blur-xl border-t border-white/80 dark:border-zinc-800/90 transition-colors duration-500">
          {/* Name + Verified Badge */}
          <div className="flex items-center gap-2">
            <h1 className="font-jakarta font-bold text-2xl sm:text-[28px] tracking-tight text-slate-900 dark:text-zinc-100 leading-tight">
              Kaduru Haseeth Vardhan
            </h1>
            <svg
              aria-label="Verified"
              className="w-5 h-5 sm:w-6 sm:h-6 text-sky-500 dark:text-sky-400 shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.39 1.67 2.88-.32 1.06 2.7 2.47 1.54-.21 2.9 1.41 2.54-1.76 2.32.21 2.9-2.47 1.54-1.06 2.7-2.88-.32L12 22l-2.39-1.67-2.88.32-1.06-2.7-2.47-1.54.21-2.9L2 12.03l1.76-2.32-.21-2.9 2.47-1.54 1.06-2.7 2.88.32L12 2zm-1.15 12.66l4.75-4.75-1.18-1.18-3.57 3.57-1.68-1.68-1.18 1.18 2.86 2.86z" />
            </svg>
          </div>

          {/* Bio Copy */}
          <p className="mt-2 font-jakarta font-normal text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-relaxed">
            Fullstack Developer &amp; CS undergrad crafting fast, clean and scalable web apps.
          </p>

          {/* Education */}
          <div className="mt-4 px-3.5 py-2.5 rounded-2xl bg-white/80 dark:bg-zinc-900/80 border border-slate-200/90 dark:border-zinc-800 shadow-xs font-jakarta transition-colors duration-500">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-xs sm:text-[13px] font-semibold text-slate-900 dark:text-zinc-100 leading-snug">
                Vignan&apos;s Institute of Information Technology
              </p>
              <span className="shrink-0 text-[11.5px] sm:text-xs font-medium text-slate-500 dark:text-zinc-400 tabular-nums">
                2023 - 2027
              </span>
            </div>
            <p className="mt-0.5 text-[11.5px] sm:text-xs font-medium text-slate-600 dark:text-zinc-300">
              B.Tech CSE
            </p>
          </div>

          {/* Profile Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {PROFILE_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  item.primary
                    ? "inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-jakarta text-xs sm:text-sm font-semibold bg-slate-900 text-white shadow-md shadow-slate-900/15 hover:bg-sky-600 dark:bg-zinc-100 dark:text-zinc-950 dark:shadow-black/40 dark:hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
                    : "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-jakarta text-xs sm:text-sm font-medium bg-white/90 text-slate-800 border border-sky-200/80 shadow-xs hover:bg-white hover:border-sky-400 hover:text-sky-700 dark:bg-zinc-900/90 dark:text-zinc-200 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:hover:border-zinc-600 dark:hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Subtle scroll prompt */}
      <motion.a
        href="#skills"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-6 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/55 dark:bg-zinc-950/75 backdrop-blur-md border border-white/75 dark:border-zinc-800 text-slate-700 dark:text-zinc-200 font-jakarta text-xs font-medium shadow-xs hover:bg-white/80 dark:hover:bg-zinc-900 transition-colors"
      >
        <span>Explore</span>
        <svg className="w-3.5 h-3.5 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </motion.a>
    </section>
  );
};

export default HeroSection;
