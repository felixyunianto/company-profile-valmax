"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const menus = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 py-5 md:px-6">
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`
          mx-auto flex max-w-[1400px] items-center justify-between
          rounded-full border px-5 py-4 backdrop-blur-xl transition-all duration-300 md:px-7
          ${
            scrolled
              ? "border-white/10 bg-black/55 shadow-2xl shadow-black/30"
              : "border-white/10 bg-white/[0.035]"
          }
        `}
      >
        <a href="#" className="text-lg font-black tracking-[-0.04em] md:text-xl">
          Digitara<span className="text-violet-400">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-white/55 md:flex">
          {menus.map((menu) => (
            <a
              key={menu.href}
              href={menu.href}
              className="transition hover:text-white"
            >
              {menu.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-full bg-white px-5 py-2.5 text-xs font-black uppercase tracking-wider text-black transition hover:scale-105 md:px-6"
        >
          Let’s Talk
        </a>
      </motion.nav>
    </header>
  );
}