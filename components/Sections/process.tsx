"use client";

import { motion } from "framer-motion";

const steps = [
  {
    no: "01",
    title: "Discover",
    desc: "We understand your business, goals, audience, competitors, and project direction before building anything.",
  },
  {
    no: "02",
    title: "Strategy",
    desc: "We define the website structure, content flow, visual direction, and technical approach.",
  },
  {
    no: "03",
    title: "Design",
    desc: "We create a premium interface with strong typography, clean layout, and clear user experience.",
  },
  {
    no: "04",
    title: "Develop",
    desc: "We turn the design into a responsive, fast, and scalable website using modern technology.",
  },
  {
    no: "05",
    title: "Launch",
    desc: "We test, optimize, deploy, and make sure everything is ready before your website goes live.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-x-clip border-y border-white/10 bg-[#05050a] px-6 py-32 md:py-56"
    >
      <motion.div
        initial={{ opacity: 0, x: 120 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: false, amount: 0.08 }}
        className="container-custom relative"
      >
        <div className="absolute right-0 top-1/3 h-[600px] w-[600px] rounded-full bg-violet-600/15 blur-[160px]" />

        <div className="mb-24 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-violet-300">
              Our Process
            </p>

            <h2 className="mt-8 text-[clamp(4rem,9vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.08em]">
              How We <br /> Work
            </h2>
          </div>

          <p className="max-w-md text-lg leading-8 text-white/50">
            A clear and structured process to keep every project efficient,
            focused, and aligned with business goals.
          </p>
        </div>

        <div className="border-t border-white/10">
          {steps.map((step, index) => (
            <motion.div
              key={step.no}
              initial={{
                opacity: 0,
                y: 70,
                filter: "blur(10px)",
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: false, amount: 0.25 }}
              className="group relative grid gap-8 overflow-hidden border-b border-white/10 py-10 md:grid-cols-[0.25fr_0.8fr_1fr]"
            >
              <div className="absolute inset-0 -translate-x-full bg-white/[0.035] transition duration-700 group-hover:translate-x-0" />

              <span className="relative text-sm font-semibold text-violet-300">
                {step.no}
              </span>

              <h3 className="relative text-[clamp(2.8rem,5.5vw,6rem)] font-black uppercase leading-[0.82] tracking-[-0.08em] transition duration-500 group-hover:text-violet-300">
                {step.title}
              </h3>

              <p className="relative max-w-xl text-base leading-8 text-white/50">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}