
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, ExternalLink, ArrowRight } from "lucide-react";

const projects = [
  {
    title: "Multi-Agent AI Research System",
    desc: "Planning, reasoning, writing, and design agents orchestrated in a structured Python pipeline.",
    tags: ["Python", "LangGraph", "CrewAI"],
    link: "https://github.com/Rishit2911"
  },
  {
    title: "Technova (Xebia) CI/CD Automation",
    desc: "Dockerized deployment workflow with monitoring and automated email notifications.",
    tags: ["Docker", "CI/CD", "Python"],
    link: "https://github.com/Rishit2911"
  },
  {
    title: "Credit Card Fraud Detection",
    desc: "End-to-end ML pipeline with preprocessing, model evaluation, and API-based scoring.",
    tags: ["Scikit-learn", "XGBoost", "API"],
    link: "https://github.com/Rishit2911"
  },
  {
    title: "Xcursion.in Travel Website",
    desc: "Responsive travel platform focused on accessibility and clean user experience.",
    tags: ["HTML", "Bootstrap", "Responsive"],
    link: "https://github.com/Rishit2911"
  }
];

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 }
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-bg/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="font-semibold tracking-wide">Rishit Anand</div>
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      <section className="grid-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(122,162,255,0.22),transparent_35%),radial-gradient(circle_at_left,rgba(124,255,178,0.18),transparent_30%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fade}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
              Python • AI • Computer Vision • Robotics • Automation
            </div>
            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Building intelligent systems for the real world.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300 md:text-xl">
              I’m Rishit Anand — an aspiring Robotics & Automation Engineer focused on AI,
              computer vision, multi-agent systems, and production-grade workflow automation.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:rishit.anand007@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-bg shadow-glow transition hover:translate-y-[-1px]"
              >
                <Mail size={18} />
                Contact Me
              </a>
              <a
                href="https://github.com/Rishit2911"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
              <span>New Delhi / Gurugram / Noida</span>
              <span>Open to Remote • Hybrid • Onsite</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent">Selected Work</p>
            <h2 className="text-3xl font-bold md:text-4xl">Projects that combine AI, automation, and engineering.</h2>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fade}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="group rounded-3xl border border-white/10 bg-panel p-6 transition hover:border-accent/40 hover:bg-white/[0.03]"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                  Case Study
                </div>
                <ExternalLink size={18} className="text-slate-500 transition group-hover:text-accent" />
              </div>
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{p.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[1.2fr,0.8fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fade}
            className="rounded-3xl border border-white/10 bg-panel p-8"
          >
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">About</p>
            <h2 className="text-3xl font-bold">From cloud & DevOps to robotics and intelligent automation.</h2>
            <div className="mt-6 space-y-5 leading-8 text-slate-300">
              <p>
                I’m a Computer Science undergraduate at SRM University with a specialization in
                Cloud Engineering & DevOps Automation. My work focuses on Python, AI, computer vision,
                workflow automation, and multi-agent architectures.
              </p>
              <p>
                I enjoy turning repetitive or complex processes into reliable, production-oriented systems.
                My projects span CI/CD automation, machine learning pipelines, AI research workflows,
                and responsive web experiences.
              </p>
              <p>
                I’m currently looking for opportunities in robotics, automation, AI/ML, and backend engineering
                where I can contribute to real-world products and autonomous systems.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fade}
            className="rounded-3xl border border-white/10 bg-panel p-8"
          >
            <h3 className="text-xl font-semibold">Quick Facts</h3>
            <div className="mt-6 space-y-5">
              <div>
                <div className="text-sm text-slate-400">CGPA</div>
                <div className="mt-1 text-2xl font-bold">8.60 / 10</div>
              </div>
              <div>
                <div className="text-sm text-slate-400">Core Stack</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["Python", "Docker", "CI/CD", "Computer Vision", "SQL", "LangGraph", "React"].map((s) => (
                    <span key={s} className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-200 border border-white/10">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-sm text-slate-400">Interests</div>
                <div className="mt-2 text-slate-200">Robotics, autonomous systems, AI agents, backend engineering, industrial automation.</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fade}
          className="overflow-hidden rounded-3xl border border-white/10 bg-panel"
        >
          <div className="grid gap-0 md:grid-cols-[1.2fr,0.8fr]">
            <div className="p-8 md:p-10">
              <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Showreel</p>
              <h2 className="text-3xl font-bold">15–20 second AI / Robotics reel</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-300">
                Add a short reel later using Higgsfield or your own footage. This section is already
                wired into the portfolio layout and keeps the premium visual rhythm intact.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                <ArrowRight size={16} />
                Placeholder ready for future reel
              </div>
            </div>
            <div className="relative min-h-[260px] bg-[radial-gradient(circle_at_top_left,rgba(124,255,178,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(122,162,255,0.28),transparent_40%)]">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur">
                  <div className="ml-1 h-0 w-0 border-y-[12px] border-y-transparent border-l-[18px] border-l-white" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fade}
          className="rounded-3xl border border-white/10 bg-panel p-8 md:p-10"
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm uppercase tracking-[0.2em] text-accent">Contact</p>
              <h2 className="text-3xl font-bold md:text-4xl">Let’s build something intelligent.</h2>
              <p className="mt-4 leading-7 text-slate-300">
                Open to internships, freelance projects, research collaborations, and full-time
                opportunities in AI, robotics, automation, and backend engineering.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="mailto:rishit.anand007@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-bg"
              >
                <Mail size={18} />
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/rishit-anand-2a97b6275"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white hover:bg-white/10"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Rishit2911"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white hover:bg-white/10"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <div>© 2026 Rishit Anand. Built with React, Tailwind & Framer Motion.</div>
          <div className="flex items-center gap-4">
            <a href="mailto:rishit.anand007@gmail.com" className="hover:text-white">Email</a>
            <a href="https://github.com/Rishit2911" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://www.linkedin.com/in/rishit-anand-2a97b6275" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
