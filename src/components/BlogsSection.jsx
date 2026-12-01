import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BlogCard from "./BlogCard";
import { getBlogPreviews } from "../blogsdata/blogs";

const SORT_OPTIONS = [
  { id: "latest", label: "Latest" },
  { id: "oldest", label: "Oldest" },
];

const BlogsSection = () => {
  const allBlogs = useMemo(() => getBlogPreviews(), []);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");
  const [sortOrder, setSortOrder] = useState("latest");
  const resultsRef = useRef(null);

  // Extract unique tags with post counts, sorted by frequency then name
  const tagItems = useMemo(() => {
    const counts = new Map();
    allBlogs.forEach((blog) => {
      blog.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, [allBlogs]);

  const filteredBlogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = allBlogs.filter((blog) => {
      const matchesTag =
        selectedTag === "All" || blog.tags.includes(selectedTag);
      if (!matchesTag) return false;
      if (!query) return true;

      return (
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.tags.some((t) => t.toLowerCase().includes(query))
      );
    });

    return filtered.sort((a, b) => {
      const diff = new Date(b.date) - new Date(a.date);
      return sortOrder === "latest" ? diff : -diff;
    });
  }, [allBlogs, searchQuery, selectedTag, sortOrder]);

  const scrollResultsToTop = () => {
    resultsRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTagSelect = (tag) => {
    setSelectedTag((prev) => (prev === tag && tag !== "All" ? "All" : tag));
    scrollResultsToTop();
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    scrollResultsToTop();
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
    scrollResultsToTop();
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedTag("All");
    scrollResultsToTop();
  };

  const hasActiveFilter = searchQuery.trim() !== "" || selectedTag !== "All";

  return (
    <section
      id="blogs"
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 pt-20 pb-10 sm:pt-24 sm:pb-14 snap-start"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Section Header + Sort Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5"
        >
          <h2 className="text-slate-900 dark:text-zinc-100 dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] font-jakarta font-bold text-2xl sm:text-3xl tracking-tight transition-colors duration-500">
            Blogs
          </h2>

          {/* Segmented Sort Control */}
          <div className="inline-flex self-start sm:self-auto items-center p-1 rounded-full bg-white/70 dark:bg-zinc-950/80 backdrop-blur-md border border-white/90 dark:border-zinc-800/90 shadow-xs transition-colors duration-500">
            {SORT_OPTIONS.map((option) => {
              const isActive = sortOrder === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSortChange(option.id)}
                  className={`relative px-3.5 py-1.5 rounded-full font-jakarta text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-white dark:text-zinc-950"
                      : "text-slate-700 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="blogsSortPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-zinc-100 shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Unified Frosted Glass Container */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl backdrop-blur-xl bg-white/78 dark:bg-zinc-950/82 border border-white/95 dark:border-zinc-800/90 shadow-[0_20px_56px_-14px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)] overflow-hidden transition-colors duration-500"
        >
          {/* Subtle inner rim */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/75 dark:ring-white/[0.06] z-20" />

          <div className="grid grid-cols-1 md:grid-cols-12 md:h-[530px] lg:h-[560px]">
            {/* Left Sidebar: Search & Tags Filter */}
            <aside className="md:col-span-4 lg:col-span-3 flex flex-col md:h-full border-b md:border-b-0 md:border-r border-slate-200/75 dark:border-zinc-800/90 bg-white/45 dark:bg-black/35 p-4 sm:p-5 transition-colors duration-500">
              {/* Search Box */}
              <div className="relative">
                <svg
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 dark:text-zinc-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-slate-200/90 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder:text-slate-500 dark:placeholder:text-zinc-400 font-jakarta text-[13.5px] focus:outline-none focus:border-slate-500 dark:focus:border-zinc-500 focus:ring-2 focus:ring-slate-900/10 dark:focus:ring-white/10 transition"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      scrollResultsToTop();
                    }}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800 transition cursor-pointer"
                  >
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
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                )}
              </div>

              {/* Tags Header */}
              <div className="mt-4 mb-2 flex items-center justify-between px-1">
                <span className="font-jakarta text-[10.5px] font-bold tracking-[0.14em] uppercase text-slate-600 dark:text-zinc-400">
                  Tags
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="font-jakarta text-xs font-semibold text-slate-700 hover:text-slate-950 dark:text-zinc-300 dark:hover:text-white underline underline-offset-2 transition cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Mobile Horizontal Tag Strip */}
              <div className="flex md:hidden items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => handleTagSelect("All")}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-jakarta text-xs font-semibold border transition cursor-pointer ${
                    selectedTag === "All"
                      ? "bg-slate-900 text-white border-slate-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100"
                      : "bg-white/90 text-slate-700 border-slate-200/90 hover:bg-white dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span>All</span>
                  <span
                    className={`text-[10.5px] px-1.5 py-0.2 rounded-full ${
                      selectedTag === "All"
                        ? "bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                        : "bg-slate-200/70 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {allBlogs.length}
                  </span>
                </button>
                {tagItems.map((tag) => {
                  const isActive = selectedTag === tag.name;
                  return (
                    <button
                      key={tag.name}
                      type="button"
                      onClick={() => handleTagSelect(tag.name)}
                      className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-jakarta text-xs font-semibold border transition cursor-pointer ${
                        isActive
                          ? "bg-slate-900 text-white border-slate-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100"
                          : "bg-white/90 text-slate-700 border-slate-200/90 hover:bg-white dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800"
                      }`}
                    >
                      <span>{tag.name}</span>
                      <span
                        className={`text-[10.5px] px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                            : "bg-slate-200/70 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        {tag.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Vertical Tag Selector */}
              <div className="hidden md:flex flex-col gap-1 flex-1 overflow-y-auto overscroll-y-contain blogs-scrollbar pr-0.5">
                <button
                  type="button"
                  onClick={() => handleTagSelect("All")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-jakarta text-[13px] transition-all cursor-pointer ${
                    selectedTag === "All"
                      ? "bg-slate-900 text-white font-semibold shadow-xs dark:bg-zinc-100 dark:text-zinc-950"
                      : "text-slate-700 font-medium hover:bg-white/85 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <span className="truncate">All Articles</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                      selectedTag === "All"
                        ? "bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                        : "bg-slate-200/75 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {allBlogs.length}
                  </span>
                </button>

                {tagItems.map((tag) => {
                  const isActive = selectedTag === tag.name;
                  return (
                    <button
                      key={tag.name}
                      type="button"
                      onClick={() => handleTagSelect(tag.name)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl font-jakarta text-[13px] transition-all cursor-pointer ${
                        isActive
                          ? "bg-slate-900 text-white font-semibold shadow-xs dark:bg-zinc-100 dark:text-zinc-950"
                          : "text-slate-700 font-medium hover:bg-white/85 hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      <span className="truncate">{tag.name}</span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                          isActive
                            ? "bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                            : "bg-slate-200/75 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        {tag.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Results Canvas */}
            <div
              ref={resultsRef}
              className="md:col-span-8 lg:col-span-9 h-[370px] sm:h-[420px] md:h-full overflow-y-auto overscroll-y-contain blogs-scrollbar p-4 sm:p-5"
            >
              {filteredBlogs.length > 0 ? (
                <div className="flex flex-col gap-3.5">
                  <AnimatePresence mode="popLayout">
                    {filteredBlogs.map((blog) => (
                      <BlogCard
                        key={blog.id}
                        blog={blog}
                        activeTag={selectedTag}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 mb-3">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <p className="font-jakarta font-bold text-base text-slate-900 dark:text-zinc-100">
                    No matching articles
                  </p>
                  <p className="font-jakarta text-sm text-slate-600 dark:text-zinc-400 mt-1 max-w-xs">
                    Try adjusting your search or clearing the selected tag filter.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-4 px-4 py-2 rounded-full bg-slate-900 text-white font-jakarta text-xs font-semibold hover:bg-slate-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition cursor-pointer"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BlogsSection;
