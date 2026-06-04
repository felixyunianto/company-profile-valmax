"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    no: "01",
    name: "Andra Pratama",
    role: "CEO, Aksara Studio",
    quote:
      "The website feels premium, fast, and clearly represents our company. The process was smooth from strategy to launch.",
  },
  {
    no: "02",
    name: "Maya Santoso",
    role: "Founder, Kopi Ruang",
    quote:
      "They helped us turn a simple idea into a clean and professional digital presence that our customers trust.",
  },
  {
    no: "03",
    name: "Rafi Nugraha",
    role: "Operations Lead",
    quote:
      "The dashboard improved how our team manages data. Clean interface, responsive layout, and easy to use.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-x-clip bg-[#05050a] px-6 py-32 md:py-56">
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
        <div className="absolute left-0 top-1/3 h-[600px] w-[600px] rounded-full bg-blue-500/15 blur-[160px]" />

        <div className="mb-24 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-violet-300">
              Testimonials
            </p>

            <h2 className="mt-8 text-[clamp(4rem,9vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.08em]">
              What Clients <br /> Say
            </h2>
          </div>

          <p className="max-w-md text-lg leading-8 text-white/50">
            Stories from people who trusted us to build their digital presence.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.no}
              initial={{
                opacity: 0,
                y: 90,
                scale: 0.94,
                filter: "blur(12px)",
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 0.9,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              viewport={{ once: false, amount: 0.2 }}
              className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.035] p-8"
            >
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-500/15 blur-[100px] transition duration-500 group-hover:bg-violet-500/30" />

              <div className="relative">
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-sm font-semibold text-violet-300">
                    {item.no}
                  </span>

                  <span className="text-7xl font-black leading-none text-white/[0.06]">
                    “
                  </span>
                </div>

                <p className="min-h-[220px] text-xl leading-9 text-white/75">
                  {item.quote}
                </p>

                <div className="mt-12 border-t border-white/10 pt-6">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="mt-2 text-sm text-white/40">{item.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}