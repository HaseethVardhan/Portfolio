import { motion } from "framer-motion";
import tailwindLogo from "../assets/tailwindcss-mark.d52e9897.svg";

const SKILL_CATEGORIES = [
  {
    id: "01",
    title: "Frontend",
    skills: [
      {
        name: "HTML5",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      },
      {
        name: "CSS3",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      },
      {
        name: "TypeScript",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      },
      {
        name: "React",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Tailwind CSS",
        src: tailwindLogo,
      },
    ],
  },
  {
    id: "02",
    title: "Backend & Data",
    skills: [
      {
        name: "Go",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg",
      },
      {
        name: "Java",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      },
      {
        name: "Node.js",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      },
      {
        name: "Express",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      },
      {
        name: "NestJS",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg",
      },
      {
        name: "PostgreSQL",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MongoDB",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      },
      {
        name: "Redis",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
      },
    ],
  },
  {
    id: "03",
    title: "Tools & Cloud",
    skills: [
      {
        name: "Git",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      },
      {
        name: "Linux",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
      },
      {
        name: "Docker",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      },
      {
        name: "AWS",
        src: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
      },
      {
        name: "Vercel",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
      },
      {
        name: "Render",
        src: "https://cdn.simpleicons.org/render/0f172a",
      },
      {
        name: "Figma",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      },
      {
        name: "VS Code",
        src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.08,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-8 md:px-16 pt-20 pb-16 sm:pt-24 snap-start"
    >
      <div className="w-full max-w-4xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center mb-8"
        >
          <h2 className="text-slate-900 dark:text-zinc-100 dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] font-jakarta font-bold text-2xl sm:text-3xl tracking-tight transition-colors duration-500">
            Skills &amp; Stack
          </h2>
        </motion.div>

        {/* Unified Frosted Glass Matrix */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative rounded-3xl backdrop-blur-xl bg-white/72 dark:bg-zinc-950/82 border border-white/90 dark:border-zinc-800/90 shadow-[0_20px_56px_-14px_rgba(14,116,214,0.16)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.9)] overflow-hidden transition-colors duration-500"
        >
          {/* Subtle inner rim */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/70 dark:ring-white/[0.06]" />

          <div className="divide-y divide-sky-200/60 dark:divide-zinc-800/90">
            {SKILL_CATEGORIES.map((category) => (
              <motion.div
                key={category.id}
                variants={rowVariants}
                className="group/row flex flex-col md:flex-row md:items-center gap-4 md:gap-8 px-5 py-5 sm:px-8 sm:py-6 transition-colors duration-300 hover:bg-white/45 dark:hover:bg-zinc-900/45"
              >
                {/* Left Editorial Category Label */}
                <div className="md:w-44 shrink-0 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-jakarta text-[11px] font-bold tracking-widest text-sky-600/80 dark:text-zinc-400 uppercase">
                      {category.id}
                    </span>
                    <h3 className="font-jakarta font-bold text-base sm:text-[17px] text-slate-900 dark:text-zinc-100 tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                  <span className="md:hidden font-jakarta text-[11px] font-semibold text-sky-700/75 bg-sky-100/70 dark:text-zinc-300 dark:bg-zinc-900 dark:border dark:border-zinc-800 px-2 py-0.5 rounded-full">
                    {category.skills.length}
                  </span>
                </div>

                {/* Right Skill Pills */}
                <div className="flex-1 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/item inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/88 dark:bg-zinc-900/90 border border-sky-100/90 dark:border-zinc-800 shadow-[0_2px_10px_-4px_rgba(14,116,214,0.12)] dark:shadow-[0_2px_10px_-4px_rgba(0,0,0,0.65)] hover:bg-white dark:hover:bg-zinc-800/95 hover:border-sky-300/90 dark:hover:border-zinc-600 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-6px_rgba(14,165,233,0.28)] dark:hover:shadow-[0_8px_20px_-6px_rgba(255,255,255,0.08)] transition-all duration-200 cursor-default"
                    >
                      <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-sky-50/80 dark:bg-zinc-100 border border-sky-100/80 dark:border-white/20 p-1 shrink-0 transition-transform duration-200 group-hover/item:scale-110">
                        <img
                          src={skill.src}
                          alt={skill.name}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </span>
                      <span className="font-jakarta font-medium text-xs sm:text-[13.5px] text-slate-800 dark:text-zinc-200 whitespace-nowrap">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
