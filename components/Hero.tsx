"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, Github, Mail } from "lucide-react";
import { socials } from "@/lib/data";

const StackBlocks = dynamic(() => import("./StackBlocks"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] w-full items-center justify-center text-fog sm:h-[480px] lg:h-[560px]">
      <span className="section-label text-xs">assembling the stack…</span>
    </div>
  ),
});

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grid-glow" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#8A93A6 1px, transparent 1px), linear-gradient(90deg, #8A93A6 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-6 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="show">
            <motion.p variants={item} className="section-label mb-5 text-xs uppercase text-periwinkle">
              01 — Software Engineering Student · MERN Developer
            </motion.p>
            <motion.h1
              variants={item}
              className="font-display text-4xl font-semibold leading-[1.05] text-mist text-balance sm:text-5xl lg:text-6xl"
            >
              Building full-stack products with
              <span className="text-amber"> React</span>,
              <span className="text-jade"> Node</span>, and
              <span className="text-periwinkle"> MongoDB</span>.
            </motion.h1>
            <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-fog sm:text-lg">
              I&apos;m Kamran Hassan — a MERN stack developer who ships responsive,
              production-ready web apps end to end, from schema design to
              pixel-perfect interfaces. Seven shipped projects, one stack I know
              inside out.
            </motion.p>
            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
              >
                View my work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-mist transition-colors hover:border-amber hover:text-amber"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={`mailto:${socials.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-mist transition-colors hover:border-amber hover:text-amber"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <StackBlocks />
          </motion.div>
      </div>
    </section>
  );
}
