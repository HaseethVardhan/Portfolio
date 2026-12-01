import { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import SkyBackground from "../components/SkyBackground";
import Navbar from "../components/Navbar";
import { getBlogBySlug } from "../blogsdata/blogs";

// Code block component with syntax highlighting styling
const CodeBlock = ({ code, language }) => {
  return (
    <div className="relative my-6 rounded-2xl overflow-hidden border border-sky-200/80 dark:border-zinc-800 shadow-sm">
      {/* Language badge */}
      <div className="absolute top-0 right-0 px-3 py-1 bg-sky-500/20 dark:bg-zinc-800/90 text-sky-200 dark:text-zinc-300 text-xs font-mono rounded-bl-xl">
        {language}
      </div>
      <pre className="bg-slate-900 dark:bg-black/95 p-4 pt-8 overflow-x-auto">
        <code className="text-sm font-mono text-slate-100 dark:text-zinc-100 leading-relaxed whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
};

// Image component with caption
const BlogImage = ({ src, alt, caption }) => {
  return (
    <figure className="my-8">
      <div className="rounded-2xl overflow-hidden border border-sky-100 dark:border-zinc-800 shadow-xs">
        <img
          src={src}
          alt={alt}
          className="w-full h-auto object-cover"
          loading="lazy"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-slate-500 dark:text-zinc-400 font-jakarta text-sm italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

// Helper function to parse inline formatting (bold text with **)
const parseInlineFormatting = (text) => {
  if (!text || typeof text !== "string") return text;

  const parts = text.split(/(\*\*.*?\*\*|_.*?_)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const boldText = part.slice(2, -2);
      return (
        <strong key={index} className="font-semibold text-slate-900 dark:text-zinc-100">
          {boldText}
        </strong>
      );
    }
    if (part.startsWith("_") && part.endsWith("_")) {
      const italicText = part.slice(1, -1);
      return (
        <em key={index} className="italic text-inherit">
          {italicText}
        </em>
      );
    }
    return part;
  });
};

// Content renderer
const ContentRenderer = ({ content }) => {
  return content.map((block, index) => {
    switch (block.type) {
      case "heading": {
        const HeadingTag = `h${block.level}`;
        const headingClasses = {
          2: "text-2xl sm:text-3xl font-jakarta font-bold text-slate-900 dark:text-zinc-100 tracking-tight mt-10 mb-4",
          3: "text-xl sm:text-2xl font-jakarta font-bold text-slate-900 dark:text-zinc-100 tracking-tight mt-8 mb-3",
          4: "text-lg sm:text-xl font-jakarta font-semibold text-slate-900 dark:text-zinc-100 mt-6 mb-2",
        };
        return (
          <HeadingTag key={index} className={headingClasses[block.level]}>
            {block.text}
          </HeadingTag>
        );
      }

      case "text":
        return (
          <p
            key={index}
            className="text-slate-700 dark:text-zinc-300 font-jakarta font-normal text-base leading-relaxed mb-4"
          >
            {parseInlineFormatting(block.text)}
          </p>
        );

      case "image":
        return (
          <BlogImage
            key={index}
            src={block.src}
            alt={block.alt}
            caption={block.caption}
          />
        );

      case "code":
        return (
          <CodeBlock key={index} code={block.code} language={block.language} />
        );

      case "quote":
        return (
          <blockquote
            key={index}
            className="my-6 pl-5 py-3 pr-4 rounded-r-xl bg-sky-50/80 dark:bg-zinc-900/90 border-l-4 border-sky-400 dark:border-zinc-500 italic"
          >
            <p className="text-slate-700 dark:text-zinc-200 font-jakarta font-normal text-base leading-relaxed">
              &ldquo;{parseInlineFormatting(block.text)}&rdquo;
            </p>
            {block.author && (
              <footer className="mt-2 text-slate-500 dark:text-zinc-400 font-jakarta text-sm">
                — {block.author}
              </footer>
            )}
          </blockquote>
        );

      case "list":
        return (
          <ul key={index} className="my-4 pl-6 space-y-2">
            {block.items.map((item, i) => (
              <li
                key={i}
                className="text-slate-700 dark:text-zinc-300 font-jakarta font-normal text-base leading-relaxed list-disc"
              >
                {parseInlineFormatting(item)}
              </li>
            ))}
          </ul>
        );

      default:
        return null;
    }
  });
};

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const blog = getBlogBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);

    if (blog && blog.title) {
      fetch("https://blogs-backend-analytics.vercel.app/api/analytics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: String(blog.title) }),
      }).catch(() => {
        // Silently fail - analytics should not affect user experience
      });
    }
  }, [slug, blog]);

  if (!blog) {
    return (
      <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-4">
        <SkyBackground softWash />
        <div className="relative z-10 text-center p-8 rounded-3xl backdrop-blur-md bg-white/80 dark:bg-zinc-950/86 border border-white/95 dark:border-zinc-800/90 shadow-lg transition-colors duration-500">
          <h1 className="text-slate-900 dark:text-zinc-100 font-jakarta font-bold text-3xl mb-3">
            Blog Not Found
          </h1>
          <p className="text-slate-600 dark:text-zinc-300 font-jakarta mb-6">
            The blog you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            to="/#blogs"
            className="inline-block px-6 py-2.5 bg-slate-900 text-white rounded-full font-jakarta font-semibold text-sm hover:bg-slate-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-colors"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(blog.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="relative min-h-screen w-full">
      <SkyBackground softWash />
      <Navbar activeOverride="blogs" />

      {/* Main Content */}
      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-8">
        <article className="max-w-3xl mx-auto rounded-3xl p-6 sm:p-10 backdrop-blur-md bg-white/80 dark:bg-zinc-950/86 border border-white/95 dark:border-zinc-800/90 shadow-[0_16px_48px_-12px_rgba(14,116,214,0.15)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)] transition-colors duration-500">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => navigate("/#blogs")}
            className="inline-flex items-center gap-2 text-slate-600 dark:text-zinc-400 font-jakarta font-medium text-sm mb-8 hover:text-slate-900 dark:hover:text-zinc-100 transition-colors group cursor-pointer"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Blogs
          </motion.button>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-jakarta font-bold tracking-tight text-slate-900 dark:text-zinc-100 mb-6 leading-tight">
              {blog.title}
            </h1>

            {/* Thumbnail */}
            <div className="rounded-2xl overflow-hidden mb-6 border border-sky-100 dark:border-zinc-800 shadow-xs">
              <img
                src={blog.thumbnail}
                alt={blog.title}
                className="w-full h-64 sm:h-80 object-cover"
              />
            </div>

            {/* Date and Tags */}
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-slate-500 dark:text-zinc-400 font-jakarta text-sm font-medium">
                {formattedDate}
              </p>
              {blog.tags?.length > 0 && (
                <>
                  <span className="text-slate-300 dark:text-zinc-600" aria-hidden="true">
                    •
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs px-3 py-1 rounded-full bg-sky-100/90 text-sky-800 border border-sky-200/70 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800 font-jakarta font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.header>

          {/* Clear separator between heading section and blog content */}
          <hr className="my-8 sm:my-10 border-t-2 border-sky-200/90 dark:border-zinc-800" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ContentRenderer content={blog.content} />
          </motion.div>

          {/* Divider */}
          <div className="my-12 h-px bg-gradient-to-r from-transparent via-sky-200 dark:via-zinc-800 to-transparent" />

          {/* Back to blogs CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <Link
              to="/#blogs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-jakarta font-semibold text-sm hover:bg-slate-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-all duration-200 shadow-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to All Blogs
            </Link>
          </motion.div>
        </article>
      </main>

      {/* Footer */}
      <div className="relative z-10 py-8">
        <Footer />
      </div>
    </div>
  );
};

export default BlogDetail;
