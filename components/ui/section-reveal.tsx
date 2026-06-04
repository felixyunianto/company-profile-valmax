// src/components/ui/section-reveal.tsx
"use client";

import { motion } from "framer-motion";

type SectionRevealProps = {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  className?: string;
  id?: string;
};

const directionMap = {
  left: {
    initial: { x: "-100%" },
    animate: { x: "100%" },
  },
  right: {
    initial: { x: "100%" },
    animate: { x: "-100%" },
  },
  up: {
    initial: { y: "-100%" },
    animate: { y: "100%" },
  },
  down: {
    initial: { y: "100%" },
    animate: { y: "-100%" },
  },
};

export default function SectionReveal({
  children,
  direction = "left",
  className = "",
  id,
}: SectionRevealProps) {
  const axis = directionMap[direction];

  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={axis.initial}
        whileInView={axis.animate}
        transition={{
          duration: 1.1,
          ease: [0.76, 0, 0.24, 1],
        }}
        viewport={{ once: false, amount: 0.25 }}
        className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-r from-[#05050a] via-violet-700 to-[#05050a]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.9,
          delay: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: false, amount: 0.25 }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
}