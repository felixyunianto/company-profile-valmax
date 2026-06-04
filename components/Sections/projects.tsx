"use client";

import { motion } from "framer-motion";

const projects = [
  {
    no: "01",
    title: "Company Profile",
    category: "Corporate Website",
    desc: "A premium company profile website designed to build trust and present the brand professionally.",
  },
  {
    no: "02",
    title: "Business Dashboard",
    category: "Web Application",
    desc: "A modern dashboard system to help teams monitor data, manage operations, and make faster decisions.",
  },
  {
    no: "03",
    title: "E-Commerce Website",
    category: "Online Store",
    desc: "A conversion-focused online store with clean product display and smooth shopping experience.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-x-clip bg-[#05050a] px-6 py-32 md:py-56"
    >
      <motion.div
        initial={{ opacity: 0, x: -120 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: false, amount: 0.08 }}
        className="container-custom relative"
      >
        <div className="absolute left-0 top-1/4 h-[600px] w-[600px] rounded-full bg-blue-500/15 blur-[160px]" />

        <div className="relative mb-24 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-violet-300">
              Featured Projects
            </p>

            <h2 className="mt-8 text-[clamp(4rem,9vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.08em]">
              Selected <br /> Work
            </h2>
          </div>

          <p className="max-w-md text-lg leading-8 text-white/50">
            A collection of digital products crafted to help brands look more
            credible, modern, and ready to grow.
          </p>
        </div>

        <div className="relative space-y-10">
          {projects.map((project, index) => (
            <motion.article
              key={project.no}
              initial={{
                opacity: 0,
                y: 120,
                scale: 0.94,
                filter: "blur(14px)",
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: false, amount: 0.2 }}
              className="group sticky top-24 grid min-h-[620px] overflow-hidden rounded-[3rem] border border-white/10 bg-[#0b0b16] shadow-2xl shadow-black/30 lg:grid-cols-[0.8fr_1.2fr]"
              style={{
                top: `${96 + index * 24}px`,
              }}
            >
              <div className="relative flex flex-col justify-between p-8 md:p-12">
                <span className="pointer-events-none absolute -left-3 top-4 text-[10rem] font-black leading-none tracking-[-0.1em] text-white/[0.035] md:text-[15rem]">
                  {project.no}
                </span>

                <div className="relative flex items-center justify-between">
                  <span className="text-sm font-semibold text-violet-300">
                    {project.no}
                  </span>
                  <span className="text-xs uppercase tracking-[0.35em] text-white/30">
                    {project.category}
                  </span>
                </div>

                <div className="relative">
                  <h3 className="max-w-xl text-[clamp(3.5rem,7vw,7rem)] font-black uppercase leading-[0.82] tracking-[-0.08em]">
                    {project.title}
                  </h3>

                  <p className="mt-8 max-w-lg text-base leading-8 text-white/50">
                    {project.desc}
                  </p>

                  <button className="mt-10 rounded-full border border-white/15 px-6 py-3 text-xs font-black uppercase tracking-wider text-white/70 transition hover:bg-white hover:text-black">
                    View Project
                  </button>
                </div>
              </div>

              <div className="relative min-h-[420px] overflow-hidden border-t border-white/10 bg-gradient-to-br from-violet-600/30 via-blue-500/10 to-white/[0.03] p-8 lg:border-l lg:border-t-0">
                <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-500/25 blur-[120px]" />

                <motion.div
                  initial={{ opacity: 0, scale: 1.12, rotate: -6 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
                  whileHover={{ rotate: 0, scale: 1.04 }}
                  transition={{
                    duration: 1,
                    delay: 0.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: false }}
                  className="relative flex h-full items-center justify-center"
                >
                  <div className="relative w-full max-w-[680px] rounded-[2rem] border border-white/10 bg-black/45 p-4 shadow-2xl shadow-black/40">
                    <div className="mb-4 flex gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-400" />
                      <span className="h-3 w-3 rounded-full bg-yellow-400" />
                      <span className="h-3 w-3 rounded-full bg-green-400" />
                    </div>

                    <div className="rounded-[1.5rem] bg-white/[0.06] p-5">
                      <div className="mb-5 h-5 w-40 rounded-full bg-white/20" />

                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="h-44 rounded-2xl bg-violet-500/25 md:col-span-2" />
                        <div className="h-44 rounded-2xl bg-white/10" />
                      </div>

                      <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div className="h-24 rounded-2xl bg-white/10" />
                        <div className="h-24 rounded-2xl bg-white/10" />
                        <div className="h-24 rounded-2xl bg-blue-500/20" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}