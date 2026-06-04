"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

const capabilities = [
  {
    no: "01",
    title: "Brand Intelligence",
    desc: "We shape your brand direction, messaging, and digital identity so your business feels clear, premium, and trustworthy.",
    tags: ["Brand Strategy", "Positioning", "Visual Direction"],
  },
  {
    no: "02",
    title: "Product Elevation",
    desc: "We design websites and digital products that look modern, feel smooth, and help users understand your business faster.",
    tags: ["UI/UX Design", "Website Design", "Landing Page"],
  },
  {
    no: "03",
    title: "Commerce Excellence",
    desc: "We build online experiences that support sales, lead generation, and customer conversion.",
    tags: ["Company Profile", "E-Commerce", "Conversion"],
  },
  {
    no: "04",
    title: "System Development",
    desc: "We develop custom web applications, dashboards, and internal systems to support business operations.",
    tags: ["Web App", "Dashboard", "Admin Panel"],
  },
  {
    no: "05",
    title: "Digital Growth",
    desc: "We help brands improve their digital presence through better structure, performance, and scalable technology.",
    tags: ["Performance", "SEO Basic", "Deployment"],
  },
];

export default function Services() {
  const ref = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const activeIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, capabilities.length - 1],
  );
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const sceneX = useTransform(scrollYProgress, [0, 0.12], ["100%", "0%"]);

  const visualRotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const visualY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const active = useMemo(() => capabilities[0], []);

  return (
    <section
      ref={ref}
      id="services"
      className="relative h-[520vh] overflow-x-clip bg-[#05050a]"
    >
      <motion.div
        style={{ x: sceneX }}
        className="sticky top-0 h-screen overflow-hidden bg-gradient-to-b from-[#05050a] to-[#0b0b16]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(124,58,237,.28),transparent_38%)]" />
        <div className="absolute left-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_20%_60%,rgba(59,130,246,.12),transparent_40%)]" />

        <motion.div
          initial={{ x: "-100%" }}
          whileInView={{ x: "100%" }}
          transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: false, amount: 0.2 }}
          className="pointer-events-none absolute inset-0 z-40 bg-gradient-to-r from-[#05050a] via-violet-700 to-[#05050a]"
        />

        <div className="container-custom relative z-10 grid h-full items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: false, amount: 0.2 }}
            className="relative"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-violet-300">
              Our Capabilities
            </p>

            <div className="relative mt-10">
              <motion.span
                style={{ opacity: 0.07 }}
                className="pointer-events-none absolute -left-4 -top-20 text-[14rem] font-black leading-none tracking-[-0.1em] text-white md:text-[18rem]"
              >
                01
              </motion.span>

              <CapabilityContent progress={activeIndex} />
            </div>

            <div className="mt-12 max-w-md">
              <div className="mb-5 flex items-center justify-between text-sm text-white/40">
                <span>01</span>
                <span>05</span>
              </div>

              <div className="h-px w-full bg-white/15">
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-px bg-white"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: visualY, rotate: visualRotate }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square rounded-[4rem] border border-white/10 bg-white/[0.035] p-8 shadow-2xl shadow-violet-950/40">
              <motion.div
                animate={{ y: [0, -24, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full rounded-[3.2rem] bg-gradient-to-br from-violet-600/40 via-blue-500/15 to-white/[0.04] p-8"
              >
                <div className="grid h-full grid-cols-8 grid-rows-8 gap-4">
                  <div className="col-span-5 row-span-3 rounded-[2rem] bg-black/35 p-6">
                    <div className="mb-5 h-3 w-28 rounded-full bg-white/25" />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-24 rounded-2xl bg-violet-400/25" />
                      <div className="h-24 rounded-2xl bg-white/10" />
                      <div className="h-24 rounded-2xl bg-blue-400/20" />
                    </div>
                  </div>

                  <div className="col-span-3 row-span-3 rounded-[2rem] bg-white/10" />
                  <div className="col-span-3 row-span-3 rounded-[2rem] bg-white/10" />
                  <div className="col-span-5 row-span-3 rounded-[2rem] bg-black/30 p-6">
                    <div className="grid h-full grid-cols-4 items-end gap-3">
                      <div className="h-1/2 rounded-xl bg-violet-400/35" />
                      <div className="h-3/4 rounded-xl bg-blue-400/25" />
                      <div className="h-full rounded-xl bg-white/20" />
                      <div className="h-2/3 rounded-xl bg-violet-300/25" />
                    </div>
                  </div>

                  <div className="col-span-8 row-span-2 rounded-[2rem] bg-white/10 p-5">
                    <div className="mb-4 flex gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-400" />
                      <span className="h-3 w-3 rounded-full bg-yellow-400" />
                      <span className="h-3 w-3 rounded-full bg-green-400" />
                    </div>
                    <div className="h-12 rounded-2xl bg-black/30" />
                  </div>
                </div>
              </motion.div>

              <div className="absolute -left-10 top-16 rounded-3xl border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-white/35">
                  Impact
                </p>
                <h3 className="mt-3 text-4xl font-black">+128%</h3>
              </div>

              <div className="absolute -right-8 bottom-20 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.35em] text-white/35">
                  Growth
                </p>
                <h3 className="mt-3 text-4xl font-black">5X</h3>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function CapabilityContent({
  progress,
}: {
  progress: ReturnType<typeof useTransform<number, number>>;
}) {
  return (
    <div className="relative min-h-[520px]">
      {capabilities.map((item, itemIndex) => {
        const start = itemIndex - 0.65;
        const fadeInEnd = itemIndex - 0.2;
        const holdStart = itemIndex - 0.15;
        const holdEnd = itemIndex + 0.15;
        const fadeOutStart = itemIndex + 0.2;
        const end = itemIndex + 0.65;

        const opacity = useTransform(
          progress,
          [start, fadeInEnd, holdStart, holdEnd, fadeOutStart, end],
          [0, 1, 1, 1, 1, 0],
        );

        const y = useTransform(
          progress,
          [start, fadeInEnd, holdStart, holdEnd, fadeOutStart, end],
          [80, 0, 0, 0, 0, -80],
        );

        const blur = useTransform(
          progress,
          [start, fadeInEnd, holdStart, holdEnd, fadeOutStart, end],
          [
            "blur(12px)",
            "blur(0px)",
            "blur(0px)",
            "blur(0px)",
            "blur(0px)",
            "blur(12px)",
          ],
        );

        return (
          <motion.div
            key={item.no}
            style={{ opacity, y, filter: blur }}
            className="absolute left-0 top-0"
          >
            <p className="mb-8 text-sm font-semibold text-violet-300">
              {item.no} / 05
            </p>

            <h2 className="max-w-5xl text-[clamp(4rem,9vw,9rem)] font-black uppercase leading-[0.78] tracking-[-0.09em]">
              {item.title}
            </h2>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/55 md:text-lg">
              {item.desc}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-wider text-white/55"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
