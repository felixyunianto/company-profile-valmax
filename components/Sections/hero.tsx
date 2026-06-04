"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const titleLines = ["We Create", "Digital", "Experiences"];

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const visualY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28"
    >
      <div className="absolute inset-0 bg-[#05050A]" />
      <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-violet-700/30 blur-[150px]" />
      <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[140px]" />

      <motion.div
        style={{ opacity }}
        className="container-custom relative z-10 grid min-h-[calc(100vh-112px)] grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_.95fr]"
      >
        <motion.div style={{ y: titleY }}>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 text-xs font-semibold uppercase tracking-[0.45em] text-violet-300"
          >
            Digital Agency / Company Profile
          </motion.p>

          <h1 className="max-w-5xl text-[clamp(4.5rem,10vw,10.5rem)] font-black uppercase leading-[0.82] tracking-[-0.08em]">
            {titleLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.9,
                    delay: index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-10 flex max-w-2xl flex-col gap-7 md:flex-row md:items-end"
          >
            <p className="text-base leading-7 text-white/55 md:text-lg">
              We help brands transform ideas into websites, applications, and
              digital products that look premium and perform beautifully.
            </p>

            <a
              href="#services"
              className="shrink-0 rounded-full bg-white px-7 py-4 text-sm font-bold uppercase tracking-wider text-black transition hover:scale-105"
            >
              Explore
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] rounded-[3.5rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-violet-950/50">
            <div className="absolute -left-12 top-16 z-20 rounded-3xl border border-white/10 bg-black/50 p-5 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                Growth
              </p>
              <h3 className="mt-3 text-4xl font-black">+128%</h3>
            </div>

            <div className="absolute -right-8 bottom-20 z-20 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">
                Projects
              </p>
              <h3 className="mt-3 text-4xl font-black">100+</h3>
            </div>

            <motion.div
              animate={{ y: [0, -22, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-full rounded-[3rem] bg-gradient-to-br from-violet-600/60 via-blue-500/20 to-white/5 p-7"
            >
              <div className="grid h-full grid-cols-6 grid-rows-6 gap-4">
                <div className="col-span-4 row-span-2 rounded-[2rem] bg-black/35 p-5">
                  <div className="mb-4 h-3 w-24 rounded-full bg-white/30" />
                  <div className="h-20 rounded-2xl bg-violet-400/25" />
                </div>

                <div className="col-span-2 row-span-2 rounded-[2rem] bg-white/10" />

                <div className="col-span-3 row-span-2 rounded-[2rem] bg-white/10 p-5">
                  <div className="mb-4 h-3 w-16 rounded-full bg-white/30" />
                  <div className="space-y-3">
                    <div className="h-3 rounded-full bg-white/20" />
                    <div className="h-3 rounded-full bg-white/20" />
                    <div className="h-3 w-2/3 rounded-full bg-white/20" />
                  </div>
                </div>

                <div className="col-span-3 row-span-2 rounded-[2rem] bg-black/30 p-5">
                  <div className="grid h-full grid-cols-3 items-end gap-3">
                    <div className="h-1/2 rounded-xl bg-violet-400/40" />
                    <div className="h-3/4 rounded-xl bg-blue-400/35" />
                    <div className="h-full rounded-xl bg-white/25" />
                  </div>
                </div>

                <div className="col-span-6 row-span-2 rounded-[2rem] bg-black/35 p-5">
                  <div className="mb-5 flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    <div className="h-20 rounded-2xl bg-white/10" />
                    <div className="h-20 rounded-2xl bg-white/10" />
                    <div className="h-20 rounded-2xl bg-violet-500/25" />
                    <div className="h-20 rounded-2xl bg-white/10" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 text-xs uppercase tracking-[0.35em] text-white/35 md:block"
      >
        Scroll to explore
      </motion.div>
    </section>
  );
}