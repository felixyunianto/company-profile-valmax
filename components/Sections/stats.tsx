"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "50+", label: "Happy Clients" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function Stats() {
  return (
    <section className="px-6 pb-20">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="container-custom glass-card grid grid-cols-2 gap-4 rounded-[2rem] p-5 md:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div
            variants={fadeUp}
            key={stat.label}
            className="rounded-3xl p-6"
          >
            <h3 className="text-4xl font-bold md:text-5xl">{stat.value}</h3>
            <p className="mt-3 text-sm text-white/50">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}