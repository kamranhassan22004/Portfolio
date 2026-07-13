import Reveal from "./Reveal";
import { Github, Mail, Phone } from "lucide-react";
import { socials } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-line py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="section-label mb-4 text-xs uppercase text-periwinkle">05 — Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-mist text-balance sm:text-4xl lg:text-5xl">
            Got a MERN project in mind? Let&apos;s build it.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`mailto:${socials.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
            >
              <Mail className="h-4 w-4" />
              {socials.email}
            </a>
            <a
              href={`tel:${socials.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-mist hover:border-amber hover:text-amber"
            >
              <Phone className="h-4 w-4" />
              {socials.phone}
            </a>
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-mist hover:border-amber hover:text-amber"
            >
              <Github className="h-4 w-4" />
              kamranhassan22004
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
