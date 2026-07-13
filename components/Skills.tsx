import Reveal from "./Reveal";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="relative border-y border-line bg-surface/40 py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="section-label mb-4 text-xs uppercase text-periwinkle">03 — Skills</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl font-semibold text-mist sm:text-4xl">
            The toolbox behind every build.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal key={group.group} delay={0.06 * i}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-amber/50">
                <p className="section-label text-[11px] uppercase text-fog">{group.group}</p>
                <ul className="mt-4 space-y-2">
                  {group.items.map((s) => (
                    <li key={s} className="text-sm text-mist">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16 overflow-hidden border-t border-line py-6">
        <div className="flex w-max animate-marquee gap-10">
          {[...Array(2)].map((_, loop) => (
            <div key={loop} className="flex gap-10">
              {[
                "MongoDB",
                "Express.js",
                "React.js",
                "Node.js",
                "Next.js",
                "Tailwind CSS",
                "Supabase",
                "Firebase",
                "Python",
                "Java",
                "ASP.NET",
                "Git & GitHub",
              ].map((t) => (
                <span key={`${loop}-${t}`} className="font-display text-2xl text-line whitespace-nowrap">
                  {t} <span className="text-amber">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
