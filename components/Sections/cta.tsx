"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05050a] px-6 py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(124,58,237,.38),transparent_38%)]" />
      <div className="absolute bottom-0 left-1/2 h-[750px] w-[750px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[180px]" />

      <motion.div
        initial={{ opacity: 0, y: 140, scale: 0.9, filter: "blur(16px)" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: false, amount: 0.22 }}
        className="container-custom relative z-10 text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.45em] text-violet-300">
          Start Your Project
        </p>

        <h2 className="mx-auto mt-8 max-w-6xl text-[clamp(4rem,11vw,11rem)] font-black uppercase leading-[0.78] tracking-[-0.09em]">
          Let’s Build Something Great
        </h2>

        <p className="mx-auto mt-10 max-w-2xl text-lg leading-8 text-white/55">
          Have a project in mind? Let’s create a modern digital experience that
          helps your business look premium and grow faster.
        </p>

        <div className="mt-12 flex justify-center">
          <motion.a
            href="mailto:hello@digitara.com"
            whileHover={{ scale: 1.12, rotate: 3 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-white text-sm font-black uppercase tracking-wider text-black transition md:h-28 md:w-28"
          >
            Start
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-10 left-0 flex whitespace-nowrap text-[6rem] font-black uppercase leading-none tracking-[-0.08em] text-white/[0.045] md:text-[10rem]"
      >
        <span className="pr-10">Contact Us — Let’s Talk — Build With Us —</span>
        <span className="pr-10">Contact Us — Let’s Talk — Build With Us —</span>
      </motion.div>
    </section>
  );
}