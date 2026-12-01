import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const formatBlogDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

const BlogCard = ({ blog, activeTag = "All" }) => {
  const { slug, title, excerpt, date, tags, thumbnail, readTime } = blog;
  const formattedDate = formatBlogDate(date);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="group w-full"
    >
      <Link
        to={`/blogs/${slug}`}
        className="flex flex-col sm:flex-row items-stretch gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-white/90 border border-slate-200/85 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.06)] hover:bg-white hover:border-slate-300 hover:shadow-[0_14px_34px_-10px_rgba(15,23,42,0.14)] dark:bg-zinc-900/85 dark:border-zinc-800 dark:shadow-[0_4px_18px_-4px_rgba(0,0,0,0.65)] dark:hover:bg-zinc-900 dark:hover:border-zinc-600 dark:hover:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.9)] transition-all duration-200 text-left"
      >
        {/* Uncropped Framed Thumbnail */}
        <div className="w-full sm:w-48 md:w-52 h-44 sm:h-auto sm:min-h-[164px] shrink-0 rounded-xl bg-white border border-slate-200/80 dark:bg-black/60 dark:border-zinc-800 p-2 flex items-center justify-center overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="w-full h-full max-h-40 object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          {/* Row 1: Title & Full Description */}
          <div>
            <h3 className="text-slate-900 dark:text-zinc-100 font-jakarta font-bold text-lg sm:text-[19px] leading-snug tracking-tight group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
              {title}
            </h3>

            <p className="mt-1.5 text-slate-700 dark:text-zinc-300 font-jakarta font-normal text-sm leading-relaxed">
              {excerpt}
            </p>

            {/* Tags Row (isolated from action bar so many tags never crowd the CTA) */}
            {tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags.map((tag) => {
                  const isSelected = activeTag === tag;
                  return (
                    <span
                      key={tag}
                      className={`text-[11.5px] px-2.5 py-0.5 rounded-full font-jakarta font-medium border transition-colors ${
                        isSelected
                          ? "bg-slate-900 text-white border-slate-900 dark:bg-zinc-100 dark:text-zinc-950 dark:border-zinc-100"
                          : "bg-slate-100 text-slate-700 border-slate-200/80 dark:bg-zinc-950/80 dark:text-zinc-300 dark:border-zinc-800"
                      }`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Bar: Date & Read Time on left, Prominent Read CTA on right */}
          <div className="mt-4 pt-3 border-t border-slate-200/75 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-jakarta font-medium text-slate-600 dark:text-zinc-400">
              <time dateTime={date}>{formattedDate}</time>
              {readTime && (
                <>
                  <span aria-hidden="true" className="text-slate-400 dark:text-zinc-600">
                    &middot;
                  </span>
                  <span>{readTime} min read</span>
                </>
              )}
            </div>

            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 text-white font-jakarta text-xs font-semibold shadow-sm group-hover:bg-slate-800 dark:bg-zinc-100 dark:text-zinc-950 dark:group-hover:bg-white group-hover:shadow-md group-hover:-translate-y-0.5 transition-all duration-200 shrink-0">
              Read Article
              <svg
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default BlogCard;
