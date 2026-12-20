import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import partnr_logo from "../assets/partnr_promo.png";
import watr_logo from "../assets/watrlogo.png";
import flairai_logo from "../assets/flairai_logo.png";
import finai_logo from "../assets/finai_logo.png";
import valentines_logo from "../assets/valentines_logo.png";

const WORK_ITEMS = [
  {
    id: "medikloud-intern",
    type: "experience",
    company: "Medikloud",
    role: "Software Developer Intern",
    duration: "Dec 2025 - Aug 2026",
    location: "AMTZ, Visakhapatnam",
    bullets: [
      "Built a healthcare SaaS from the ground up as a founding engineer, shipping production software to 3+ hospitals within 5 months.",
      "Owned the end-to-end delivery of 83+ features across 17+ modules, from requirements and product design to technical design, implementation, testing, reviews and deployment.",
      "Contributed to permission-based access control across 16+ roles and 320+ permissions, enforcing tenant isolation in a shared database multi-tenant architecture.",
      "Built reusable Redis caching abstractions with centralized versioning and invalidation across 26 backend services and 90+ API routes.",
      "Introduced backend unit and integration testing, helping build 281+ test suites with 3387+ automated tests.",
      "Scaled the engineering team by interviewing 15+ candidates, helped hire 7 engineers, and mentoring the new members.",
    ],
    link: null,
  },
  {
    id: "gotask",
    type: "project",
    title: "GoTask",
    tagline: "Task Queue",
    image: null,
    bullets: [
      "Built a Go task queue, best sustaining 160 tasks/sec with 16 workers over 60s with P99 latency under 500ms on CPU-bound SHA-256 workload with no backlog.",
      "Built interchangeable PostgreSQL and Redis storage engines behind one interface using atomic SQL transactions and Lua scripts.",
      "Cut idle queries 8x and removed 100ms task pickup delay by replacing fixed polling with instant event-driven worker wakeups and exponential-backoff fallback checks.",
      "Built a concurrent worker pool and crash recovery system with leases, heartbeats, fencing tokens, and bounded graceful shutdown that rejects new submissions, drains active work, and safely recovers unfinished tasks.",
      "Engineered non-blocking exponential-backoff retries with decorrelated-jitter and a dead-letter queue with manual replay.",
      "Separated submission and execution idempotency to safely handle client retries, conflicting payloads, and duplicate task deliveries.",
      "Added Prometheus observability and a load-testing tool running burst and rate-paced workloads to measure throughput and tail latency via server timestamps, backed by 111 unit and 43 integration and end-to-end tests.",
    ],
    stack: ["Go", "PostgreSQL", "Docker"],
    github: "https://github.com/HaseethVardhan/go-task-queue",
    live: null,
  },
  {
    id: "finai",
    type: "project",
    title: "FinAI",
    tagline: "AI Assistant",
    image: finai_logo,
    bullets: [
      "Built FinAI to enable multi-step financial analysis workflows using LangChain, LangGraph, and the Gemini API, backed by a Node.js + Express service, MongoDB, and a React front end.",
      "Implemented a retrieval-augmented generation pipeline with Gemini embeddings and Pinecone, delivering sub-100ms retrieval latency and a significant gain in contextual relevance.",
    ],
    stack: ["LangChain", "LangGraph", "Gemini", "Node.js", "MongoDB"],
    github: "https://github.com/HaseethVardhan/FinAI",
    live: "https://finaisite.onrender.com/",
  },
  {
    id: "partnr",
    type: "project",
    title: "Partnr",
    tagline: "Find New People",
    image: partnr_logo,
    bullets: [
      "Built and deployed a skills-based matching platform, used by 100+ users to connect based on shared interests and expertise.",
      "Implemented real-time messaging with WebSocket (Socket.IO), supporting replies, message synchronization, and live updates, while maintaining <200ms latency for 95% of interactions.",
      "Integrated GitHub and Google OAuth 2.0 authentication using Passport.js, enabling secure persistent sessions and protecting user data with HTTPS, JWTs, and encrypted tokens.",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "Passport.js"],
    github: "https://github.com/haseethvardhan/partnr",
    live: "https://partnr.onrender.com",
  },
  {
    id: "valentines-wrapped",
    type: "project",
    title: "Valentines Wrapped",
    tagline: "Digital Scrapbook Platform",
    image: valentines_logo,
    bullets: [
      "A full-stack digital scrapbook platform used by 300+ users, enabling creation and sharing of personalized Valentine stories.",
      "Engineered scalable media handling with Cloudflare R2 for image storage and optimized delivery, reducing load latency and improving overall performance.",
      "Developed a highly responsive frontend using React, Vite, Tailwind CSS, and Framer Motion, delivering smooth animation-driven user flows and modern storytelling UI.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Cloudflare R2"],
    github: "https://github.com/HaseethVardhan/valentineswrapped",
    live: "https://valentineswrapped.vercel.app",
  },
  {
    id: "smart-retail-checkout",
    type: "project",
    title: "Smart Retail Checkout System",
    tagline: "Automated Retail Checkout",
    image: null,
    bullets: [
      "Built an automated retail checkout prototype using QR-based self-checkout, reducing billing time by 70%, and developed a role-based admin dashboard for real-time sales, inventory, and user analytics, improving operational visibility by 40%.",
    ],
    stack: [],
    github: "https://github.com/HaseethVardhan/AutoRetailCheckoutSystem",
    live: null,
  },
  {
    id: "watr",
    type: "project",
    title: "Watr",
    tagline: "Water Delivery Platform",
    image: watr_logo,
    bullets: [
      "Built a subscription-based water delivery web platform connecting local suppliers and recurring household customers.",
    ],
    stack: [],
    github: "https://github.com/haseethvardhan/watr-delivery-app",
    live: null,
  },
  {
    id: "flairai-clone",
    type: "project",
    title: "FlairAI-Clone",
    tagline: "Frontend UI Study",
    image: flairai_logo,
    bullets: [
      "Built a purely frontend UI clone of the FlairAI website using React.",
    ],
    stack: ["React"],
    github: "https://github.com/HaseethVardhan/flairaiClone",
    live: "https://flairai-clone.vercel.app/",
  },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "experience", label: "Experience" },
  { id: "project", label: "Projects" },
];

const METRIC_REGEX = /(sub-\d+ms|<\d+ms|P\d+(?:\/P\d+)*|\d+(?:[.,]\d+)?%?\+?)/g;

const renderBulletText = (text) =>
  text.split(METRIC_REGEX).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-slate-900 dark:text-white">
        {part}
      </strong>
    ) : (
      part
    )
  );

const WorkSection = () => {
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(WORK_ITEMS[0].id);

  const filteredItems =
    filter === "all"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.type === filter);

  useEffect(() => {
    if (!filteredItems.some((item) => item.id === selectedId)) {
      setSelectedId(filteredItems[0]?.id ?? "");
    }
  }, [filter, filteredItems, selectedId]);

  const activeIndex = Math.max(
    0,
    filteredItems.findIndex((item) => item.id === selectedId)
  );
  const selectedItem = filteredItems[activeIndex] || filteredItems[0];

  const experienceItems = filteredItems.filter((i) => i.type === "experience");
  const projectItems = filteredItems.filter((i) => i.type === "project");

  const renderDesktopRow = (item) => {
    const isActive = selectedItem?.id === item.id;
    const isExp = item.type === "experience";

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setSelectedId(item.id)}
        className="group relative w-full text-left px-3.5 py-2.5 rounded-xl transition-colors duration-150 flex items-center justify-between gap-3 cursor-pointer"
      >
        {isActive && (
          <motion.div
            layoutId="workActiveRow"
            transition={{ type: "spring", stiffness: 400, damping: 34 }}
            className="absolute inset-0 rounded-xl bg-white/90 dark:bg-zinc-900/95 ring-1 ring-slate-900/[0.06] dark:ring-zinc-700/80 shadow-[0_1px_4px_rgba(15,23,42,0.05)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
          />
        )}

        {/* Title & Subtitle */}
        <div className="relative z-10 min-w-0 flex-1">
          <div
            className={`font-jakarta text-[13.5px] truncate transition-colors duration-150 ${
              isActive
                ? "font-bold text-slate-950 dark:text-white"
                : "font-semibold text-slate-800 group-hover:text-slate-950 dark:text-zinc-300 dark:group-hover:text-white"
            }`}
          >
            {isExp ? item.company : item.title}
          </div>
          <p
            className={`font-jakarta text-[11.5px] font-medium truncate mt-0.5 transition-colors duration-150 ${
              isActive
                ? "text-slate-700 dark:text-zinc-300"
                : "text-slate-600 group-hover:text-slate-800 dark:text-zinc-400 dark:group-hover:text-zinc-200"
            }`}
          >
            {isExp ? item.role : item.tagline}
          </p>
          {isExp && (
            <p className="font-jakarta text-[11px] font-medium text-slate-600 dark:text-zinc-400 mt-0.5">
              {item.duration}
            </p>
          )}
        </div>

        {/* Subtle active chevron */}
        <svg
          className={`relative z-10 w-3.5 h-3.5 shrink-0 transition-all duration-150 ${
            isActive
              ? "opacity-70 text-slate-700 dark:text-zinc-200 translate-x-0"
              : "opacity-0 -translate-x-1 text-slate-400 dark:text-zinc-500 group-hover:opacity-40 group-hover:translate-x-0"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    );
  };

  return (
    <section
      id="work"
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 pt-20 pb-12 sm:pt-24 sm:pb-16 snap-start"
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* Section Header + Segmented Filter */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5"
        >
          <h2 className="text-slate-900 dark:text-zinc-100 dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] font-jakarta font-bold text-2xl sm:text-3xl tracking-tight transition-colors duration-500">
            Work
          </h2>

          {/* Segmented Filter */}
          <div className="inline-flex self-start sm:self-auto items-center p-1 rounded-full bg-white/65 dark:bg-zinc-950/80 backdrop-blur-md border border-white/90 dark:border-zinc-800/90 shadow-xs transition-colors duration-500">
            {FILTERS.map((tab) => {
              const isTabActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-full font-jakarta text-xs font-semibold transition-colors cursor-pointer ${
                    isTabActive
                      ? "text-white dark:text-zinc-950"
                      : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {isTabActive && (
                    <motion.span
                      layoutId="workFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-zinc-100 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Unified Frosted Glass Workbench */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl backdrop-blur-xl bg-white/75 dark:bg-zinc-950/82 border border-white/95 dark:border-zinc-800/90 shadow-[0_20px_56px_-14px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)] overflow-hidden transition-colors duration-500"
        >
          {/* Subtle inner rim */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/75 dark:ring-white/[0.06] z-20" />

          <div className="grid grid-cols-1 md:grid-cols-12 md:h-[480px]">
            {/* Mobile Horizontal Selector */}
            <div className="flex md:hidden items-center gap-2 overflow-x-auto no-scrollbar px-4 py-3 border-b border-slate-200/70 dark:border-zinc-800/90 bg-white/40 dark:bg-black/40">
              {filteredItems.map((item) => {
                const isActive = selectedItem?.id === item.id;
                const label =
                  item.type === "experience" ? item.company : item.title;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full font-jakarta text-xs font-semibold border transition-all cursor-pointer ${
                      isActive
                        ? "bg-slate-900 text-white border-slate-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100 shadow-xs"
                        : "bg-white/80 text-slate-700 border-slate-200/80 hover:bg-white dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Desktop Left Index */}
            <div className="hidden md:flex md:col-span-5 lg:col-span-4 flex-col h-full border-r border-slate-200/70 dark:border-zinc-800/90 bg-white/35 dark:bg-black/35 overflow-y-auto overscroll-y-contain work-scrollbar p-3 transition-colors duration-500">
              {filter === "all" ? (
                <div className="space-y-1">
                  {experienceItems.length > 0 && (
                    <>
                      <div className="px-3 pt-1.5 pb-1 font-jakarta text-[10.5px] font-bold tracking-[0.14em] uppercase text-slate-600 dark:text-zinc-400">
                        Experience
                      </div>
                      {experienceItems.map((item) => renderDesktopRow(item))}
                    </>
                  )}
                  {projectItems.length > 0 && (
                    <>
                      <div className="px-3 pt-3 pb-1 font-jakarta text-[10.5px] font-bold tracking-[0.14em] uppercase text-slate-600 dark:text-zinc-400">
                        Projects
                      </div>
                      {projectItems.map((item) => renderDesktopRow(item))}
                    </>
                  )}
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredItems.map((item) => renderDesktopRow(item))}
                </div>
              )}
            </div>

            {/* Right Detail Canvas */}
            <div className="md:col-span-7 lg:col-span-8 h-[410px] sm:h-[440px] md:h-full overflow-y-auto overscroll-y-contain work-scrollbar p-5 sm:p-7">
              <AnimatePresence mode="wait">
                {selectedItem && (
                  <motion.div
                    key={selectedItem.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col"
                  >
                    {selectedItem.type === "experience" ? (
                      <>
                        {/* Experience Header: Role first, then Company · Location · Duration */}
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="font-jakarta font-bold text-xl sm:text-2xl text-slate-900 dark:text-zinc-100 tracking-tight leading-snug">
                              {selectedItem.role}
                            </h3>
                            <p className="font-jakarta text-sm font-medium text-slate-600 dark:text-zinc-400 mt-1">
                              <span className="font-semibold text-slate-800 dark:text-zinc-200">
                                {selectedItem.company}
                              </span>
                              {selectedItem.location && (
                                <span> · {selectedItem.location}</span>
                              )}
                              <span> · {selectedItem.duration}</span>
                            </p>
                          </div>

                          {selectedItem.link && (
                            <a
                              href={selectedItem.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 font-jakarta text-xs font-semibold hover:border-slate-400 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:text-white transition"
                            >
                              Company
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M7 17L17 7M7 7h10v10"
                                />
                              </svg>
                            </a>
                          )}
                        </div>

                        {/* Readable Bullet Points */}
                        {selectedItem.bullets?.length > 0 && (
                          <ul className="mt-5 pt-4 border-t border-slate-200/70 dark:border-zinc-800/90 space-y-3">
                            {selectedItem.bullets.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 font-jakarta text-[14px] sm:text-[14.5px] text-slate-700 dark:text-zinc-300 leading-[1.65]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-zinc-500 mt-[10px] shrink-0" />
                                <span>{renderBulletText(bullet)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <>
                        {/* Project Image Banner (un-cropped, fits cleanly) */}
                        {selectedItem.image && (
                          <div className="w-full h-36 sm:h-44 rounded-2xl border border-slate-200/70 dark:border-zinc-800 bg-white/70 dark:bg-black/60 p-2 mb-4 flex items-center justify-center shrink-0 overflow-hidden">
                            <img
                              src={selectedItem.image}
                              alt={selectedItem.title}
                              className="max-h-full max-w-full object-contain rounded-xl"
                            />
                          </div>
                        )}

                        {/* Project Header & Action Links */}
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h3 className="font-jakarta font-bold text-xl sm:text-2xl text-slate-900 dark:text-zinc-100 tracking-tight leading-snug">
                              {selectedItem.title}
                            </h3>
                            {selectedItem.tagline && (
                              <p className="font-jakarta text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 mt-0.5">
                                {selectedItem.tagline}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            {selectedItem.live && (
                              <a
                                href={selectedItem.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 text-white font-jakarta text-xs font-semibold shadow-xs hover:bg-slate-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition"
                              >
                                Live
                                <svg
                                  className="w-3.5 h-3.5"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7 17L17 7M7 7h10v10"
                                  />
                                </svg>
                              </a>
                            )}
                            {selectedItem.github && (
                              <a
                                href={selectedItem.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 font-jakarta text-xs font-semibold shadow-2xs hover:border-slate-400 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:text-white transition"
                              >
                                GitHub
                                <svg
                                  className="w-3.5 h-3.5"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M7 17L17 7M7 7h10v10"
                                  />
                                </svg>
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Minimal Popping Tech Tags */}
                        {selectedItem.stack?.length > 0 && (
                          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                            {selectedItem.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-full bg-white text-slate-800 border border-slate-200/90 shadow-xs font-jakarta text-xs font-medium hover:-translate-y-0.5 hover:shadow-sm hover:border-slate-300 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800 dark:hover:border-zinc-600 transition-all duration-150 cursor-default"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Readable Bullet Points */}
                        {selectedItem.bullets?.length > 0 && (
                          <ul className="mt-4 pt-4 border-t border-slate-200/70 dark:border-zinc-800/90 space-y-3">
                            {selectedItem.bullets.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 font-jakarta text-[14px] sm:text-[14.5px] text-slate-700 dark:text-zinc-300 leading-[1.65]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-zinc-500 mt-[10px] shrink-0" />
                                <span>{renderBulletText(bullet)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkSection;
