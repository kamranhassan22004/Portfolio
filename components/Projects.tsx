import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="work" className="relative mx-auto max-w-6xl px-6 py-28 lg:px-8">
      <Reveal>
        <p className="section-label mb-4 text-xs uppercase text-periwinkle">04 — Selected Work</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="max-w-2xl font-display text-3xl font-semibold text-mist sm:text-4xl">
          Seven products, shipped and live.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={0.05 * i} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
