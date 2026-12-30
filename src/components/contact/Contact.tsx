import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" className="px-5 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">Contact</p>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
            Start a conversation.
          </h2>
          <p className="mt-4 max-w-md text-slate-300">
            Senior full-stack and AI engineering from Berlin.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center gap-3 text-slate-200 hover:text-white"
              >
                <MailIcon className="h-5 w-5" />
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-3 text-slate-200 hover:text-white"
              >
                <GitHubIcon className="h-5 w-5" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-3 text-slate-200 hover:text-white"
              >
                <LinkedInIcon className="h-5 w-5" />
                LinkedIn
              </a>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
