"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-40, 40], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-40, 40], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-amber/50"
    >
      <div>
        <div className="flex items-start justify-between">
          <span className="section-label text-xs text-fog">{project.index}</span>
          <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} source on GitHub`}
              className="rounded-full border border-line p-2 text-fog hover:border-amber hover:text-amber"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="rounded-full border border-line p-2 text-fog hover:border-amber hover:text-amber"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-mist">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-fog">{project.description}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-line px-3 py-1 text-[11px] text-fog"
          >
            {s}
          </span>
        ))}
      </div>

      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-amber"
      >
        View live
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </motion.div>
  );
}
