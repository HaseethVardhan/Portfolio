import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import SkyBackground from "../components/SkyBackground";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import SkillsSection from "../components/SkillsSection";
import WorkSection from "../components/WorkSection";
import BlogsSection from "../components/BlogsSection";

const Home = () => {
  const scrollContainerRef = useRef(null);
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }, [hash]);

  return (
    <div
      ref={scrollContainerRef}
      className="relative h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth"
    >
      <SkyBackground />
      <Navbar scrollContainerRef={scrollContainerRef} />

      <div className="relative z-10">
        {/* Hero Section */}
        <HeroSection />

        {/* Skills Section */}
        <SkillsSection />

        {/* Work Section */}
        <WorkSection />

        {/* Recent Blogs Section */}
        <BlogsSection />

        {/* Contact Section */}
        <section
          id="contact"
          className="min-h-screen w-full snap-start flex flex-col items-center justify-center px-4 sm:px-8 pt-20 pb-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full max-w-3xl mx-auto p-7 sm:p-10 backdrop-blur-md bg-white/75 dark:bg-zinc-950/82 border border-white/95 dark:border-zinc-800/90 rounded-3xl shadow-[0_16px_48px_-12px_rgba(14,116,214,0.16)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)] text-center transition-colors duration-500"
          >
            <h2 className="text-slate-900 dark:text-zinc-100 font-jakarta font-bold text-2xl sm:text-3xl tracking-tight mb-4">
              Let&apos;s Connect
            </h2>
            <p className="font-jakarta font-normal text-sm sm:text-base mb-7 leading-relaxed text-slate-600 dark:text-zinc-300 max-w-xl mx-auto">
              I&apos;m always open to discussing new opportunities, collaborations, or
              simply chatting about tech. Feel free to reach out via any of the
              platforms below!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                href="https://linkedin.com/in/haseethvardhankaduru"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 border border-sky-200 text-slate-800 shadow-xs hover:bg-white hover:border-sky-400 dark:bg-zinc-900/90 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:border-zinc-600 dark:hover:text-white transition-all"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg"
                  alt="LinkedIn"
                  className="w-5 h-5"
                />
                <span className="font-jakarta font-medium text-sm">LinkedIn</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                href="https://x.com/haseethvardhan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 border border-sky-200 text-slate-800 shadow-xs hover:bg-white hover:border-sky-400 dark:bg-zinc-900/90 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:border-zinc-600 dark:hover:text-white transition-all"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/53/X_logo_2023_original.svg"
                  alt="X"
                  className="w-4 h-4 dark:invert"
                />
                <span className="font-jakarta font-medium text-sm">X / Twitter</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                href="https://mail.google.com/mail/?view=cm&fs=1&to=haseethvardhan01@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-slate-900 text-white shadow-md hover:bg-sky-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white transition-all"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 4h16v16H4z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                <span className="font-jakarta font-medium text-sm">Email</span>
              </motion.a>
            </div>
          </motion.div>
          <div className="w-full py-6">
            <Footer />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
