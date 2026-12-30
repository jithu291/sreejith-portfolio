import { Reveal } from "@/components/Reveal";
import {
  certifications,
  education,
  experiences,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-bold tracking-tight text-white">
            Sreejith<span className="text-emerald-400">.</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#experience" className="transition hover:text-emerald-400">
              Experience
            </a>
            <a href="#projects" className="transition hover:text-emerald-400">
              Projects
            </a>
            <a href="#skills" className="transition hover:text-emerald-400">
              Skills
            </a>
            <a href="#education" className="transition hover:text-emerald-400">
              Education
            </a>
            <a href="#contact" className="transition hover:text-emerald-400">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.cvPath}
              download
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Download CV
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero Section */}
        <section className="py-16 md:py-24">
          <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
            <Reveal delayMs={0}>
              <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {profile.location} • {profile.availability}
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {profile.name}
                </h1>
                <p className="text-xl font-semibold text-emerald-400 sm:text-2xl">
                  {profile.role}
                </p>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {profile.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#contact"
                  className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                >
                  Contact Me
                </a>
                <a
                  href={profile.cvPath}
                  download
                  className="rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  Download Resume (PDF)
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  GitHub ↗
                </a>
              </div>
              </div>
            </Reveal>

            {/* Profile Photo */}
            <Reveal delayMs={120} className="mx-auto md:mx-0">
              <div className="relative h-72 w-56 overflow-hidden rounded-2xl border-2 border-emerald-500/40 bg-slate-900 shadow-2xl shadow-emerald-500/10 sm:h-80 sm:w-64">
                <img
                  src={profile.photoPath}
                  alt={`${profile.name} - ${profile.role}`}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </Reveal>
          </div>

          {/* Key Highlights Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {profile.highlights.map((item, index) => (
              <Reveal key={item.label} delayMs={180 + index * 70}>
                <div
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <div className="text-2xl font-bold text-white sm:text-3xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                    {item.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="border-t border-slate-800/80 py-16">
          <div className="mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Professional Experience
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              3+ years of full-stack engineering across enterprise SaaS, microservices, and cloud-native platforms.
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Reveal key={`${exp.company}-${exp.period}`} delayMs={index * 80}>
                <article
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700 sm:p-8"
                >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {exp.title}
                    </h3>
                    <p className="text-sm font-medium text-emerald-400">
                      {exp.company} • {exp.location}
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="border-t border-slate-800/80 py-16">
          <div className="mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Featured Projects
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Production-grade platforms architected and delivered with measurable business impact.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.name} delayMs={index * 100} className="h-full">
                <article
                  className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-emerald-500/40 sm:p-8"
                >
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-emerald-400">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-300">
                    {project.impact}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800 pt-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-700/80 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="border-t border-slate-800/80 py-16">
          <div className="mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Technical Skills & Competencies
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Core technologies, cloud services, and architectural patterns used in production.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Reveal key={group.category} delayMs={index * 60}>
                <div
                  className="h-full rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
                >
                <h3 className="text-base font-semibold text-white">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Certifications & Education */}
        <section id="education" className="border-t border-slate-800/80 py-16">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Certifications
              </h2>
              <div className="mt-6 space-y-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-slate-800 bg-slate-900/50 p-5"
                  >
                    <h3 className="font-semibold text-white">{cert.title}</h3>
                    <p className="mt-1 text-sm text-emerald-400">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Education
              </h2>
              <div className="mt-6 space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-slate-800 bg-slate-900/50 p-5"
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                      <h3 className="font-semibold text-white">{edu.degree}</h3>
                      <span className="text-xs font-medium text-slate-400">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-emerald-400">
                      {edu.institution} • {edu.location}
                    </p>
                    {edu.details && (
                      <p className="mt-1 text-xs text-slate-400">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="border-t border-slate-800/80 py-16">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-900/40 p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Open to Software Engineering Roles in the UAE
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Currently based in {profile.location} and available on a{" "}
                  <span className="font-semibold text-emerald-400">
                    {profile.availability}
                  </span>
                  . Feel free to reach out directly via phone, email, or LinkedIn.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-950/70 text-slate-300 transition hover:border-emerald-500/60 hover:text-emerald-400"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-950/70 text-slate-300 transition hover:border-emerald-500/60 hover:text-emerald-400"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="rounded-xl border border-slate-700 bg-slate-950/60 p-4 transition hover:border-emerald-500/50"
                >
                  <div className="text-xs font-medium text-slate-400">
                    Phone (UAE)
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {profile.phone}
                  </div>
                </a>

                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-xl border border-slate-700 bg-slate-950/60 p-4 transition hover:border-emerald-500/50"
                >
                  <div className="text-xs font-medium text-slate-400">
                    Email
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {profile.email}
                  </div>
                </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-6">
          © {new Date().getFullYear()} {profile.name} • {profile.location}
        </div>
      </footer>
    </div>
  );
}
