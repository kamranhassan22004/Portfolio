import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28 lg:px-8">
      <Reveal>
        <p className="section-label mb-4 text-xs uppercase text-periwinkle">02 — About</p>
      </Reveal>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl font-semibold leading-tight text-mist sm:text-4xl">
            Focused on the MERN stack, comfortable across the whole web.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-fog">
            I build responsive, full-stack web applications using React.js,
            Next.js, JavaScript, Tailwind CSS, MongoDB, Supabase, and Firebase.
            Right now I&apos;m deep in MERN-based projects, while keeping a
            working range in Python, Java, ASP.NET, and SQL-driven apps —
            switching stacks when a project calls for it, but always coming
            back to React and Node as home base.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {[
          { k: "7", v: "Shipped projects" },
          { k: "4", v: "Core MERN technologies" },
          { k: "10+", v: "Tools & languages" },
        ].map((stat, i) => (
          <Reveal key={stat.v} delay={0.05 * i} className="bg-surface p-8">
            <p className="font-display text-3xl font-semibold text-amber">{stat.k}</p>
            <p className="mt-2 text-sm text-fog">{stat.v}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
