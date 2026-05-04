import Image from "next/image";
import { FadeIn } from "./components/FadeIn";

export default function Home() {
  const timeline = [
    {
      period: "Apr 2026 – Present",
      title: "Researcher · Matsuo-Iwasawa Lab, The University of Tokyo",
      detail: "Remote / Tokyo — LLMATCH project. Research on large language models and applied AI.",
    },
    {
      period: "Dec 2025 – Present",
      title: "Product Manager / Student Intern · Nauh, Inc.",
      detail: "Hybrid / Tokyo — Building AI-powered SaaS with Retrieval-Augmented Generation on AWS.",
    },
    {
      period: "Sep 2025 – Present",
      title: "Student Internship · VirtualTech Japan",
      detail: "Hybrid / Tokyo — Docker, Kubernetes. Containerized delivery with Next.js.",
    },
    {
      period: "Feb 2026 – Mar 2026",
      title: "Student Intern · CyberAgent, Inc.",
      detail: "Hybrid / Tokyo — Go College 2026. Backend development with Go.",
    },
    {
      period: "Oct 2024 – Jan 2026",
      title: "Student Internship · Comsquare",
      detail: "Hybrid / Tokyo — Led infrastructure design, implementation, and operations on AWS with IaC.",
    },
    {
      period: "Jan 2025 – Jul 2025",
      title: "Vice Representative · ROLEE (Self-employed)",
      detail: "Next.js and Google Apps Script; led small delivery squads.",
    },
    {
      period: "Mar 2024 – Oct 2024",
      title: "Project Leader · Logicode",
      detail: "Next.js projects; coordinated team delivery.",
    },
    {
      period: "Aug 2024 – Sep 2024",
      title: "Student Internship · SKY Inc.",
      detail: "On-site / Tokyo — Next.js feature delivery.",
    },
  ];

  const education = [
    {
      period: "Apr 2026 – Mar 2028",
      title: "Master of Technology, Computer Science — Aoyama Gakuin University",
      detail: "CG Lab (Aoyama Graphics Group). Focus on optimization and realistic rendering.",
      iconPath: "/agu-logo.png",
    },
    {
      period: "Apr 2022 – Mar 2026",
      title: "Bachelor of Technology, Computer Science — Aoyama Gakuin University",
      detail: "GPA 3.63/4.00. Swim Team (AGUST), CG Lab (Aoyama Graphics Group).",
      iconPath: "/agu-logo.png",
    },
  ];

  const honors = [
    {
      title: "情報テクノロジー学科 卒業研究発表優秀賞",
      issuer: "学校法人 青山学院 青山学院大学 理工学部 情報テクノロジー学科",
      issued: "Mar 2026",
      detail: "Awarded for outstanding bachelor's thesis presentation in the Department of Information Technology.",
    },
    {
      title: "理工学研究科 特別給付奨学金",
      issuer: "学校法人 青山学院 青山学院大学大学院 理工学研究科",
      issued: "Apr 2025",
      detail: "Full tuition exemption granted to top-performing students based on academic excellence.",
    },
  ];

  const certifications = [
    {
      title: "Agentic AI with LangChain and LangGraph",
      issuer: "IBM",
      tag: "IBM",
      issued: "Issued Apr 2026",
      credential: "Credential ID GI334PNT45GE",
      link: "https://www.coursera.org/account/accomplishments/verify/GI334PNT45GE",
    },
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      tag: "AWS",
      issued: "Issued Mar 2025 · Expires Mar 2028",
      credential: "Credential ID 4392ae80de6f418a81d5def9fec60df9",
      link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/4392ae80de6f418a81d5def9fec60df9",
    },
  ];

  const skills = [
    {
      label: "AI / LLM",
      items: ["LangChain", "LangGraph", "RAG", "Agentic AI"],
    },
    {
      label: "Application Development",
      items: ["Next.js", "TypeScript", "Python", "Go"],
    },
    {
      label: "Cloud & Infrastructure",
      items: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD"],
    },
  ];

  const links = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/go-morishita", handle: "go-morishita", iconPath: "/linkedin-icon.svg" },
    { label: "GitHub", href: "https://github.com/Go-Morishita", handle: "Go-Morishita", iconPath: "/github-icon.svg" },
    { label: "Zenn", href: "https://zenn.dev/go_morishita", handle: "go_morishita" },
    { label: "CV", href: "https://www.notion.so/your-cv-link", handle: "Notion" },
  ];
  const defaultLinkIcon = "/file.svg";

  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-neutral-50">
      <div className="beach-scene pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="wave-layer" />
        <div className="shore" />
      </div>
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-neutral-950/65 via-neutral-950/45 to-neutral-950/70" />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col gap-10 px-6 pb-16 pt-12 md:gap-12 md:pb-24 md:pt-16">
        <FadeIn>
          <header className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/10 bg-neutral-800/80 ring-2 ring-cyan-400/30">
                <Image
                  src="/profile.jpg"
                  alt="Go Morishita avatar"
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-50">Go Morishita</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                  full-stack engineer
                </p>
              </div>
            </div>
            <a
              href="mailto:go.morishita.dev@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:-translate-y-0.5 hover:border-cyan-200"
            >
              Contact
              <span aria-hidden className="text-lg leading-none">↗</span>
            </a>
          </header>
        </FadeIn>

        <section className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
          <FadeIn className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-[11px] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Tokyo / Remote
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Hello!! こんにちは!<br />I&apos;m Go Morishita.
              </h1>
              <p className="max-w-2xl text-lg text-neutral-300">
                I&apos;m a full-stack engineer with cloud (infrastructure) at the core, specialized in building AI-powered SaaS products.<br />By combining LLMs with cloud-native architectures on AWS, I design and ship scalable services end-to-end — focusing on RAG, agentic workflows, and platforms that let small teams move fast.<br />Looking ahead, I aspire to work globally and build products that make an impact across borders.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.08} className="flex justify-center">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/60 p-2">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-neutral-800">
                <Image
                  src="/profile.jpg"
                  alt="Go Morishita portrait"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                  priority
                />
              </div>
            </div>
          </FadeIn>
        </section>

        <section id="timeline" className="space-y-4">
          <FadeIn>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Timeline
              </p>
              <h2 className="text-2xl font-semibold text-neutral-50">Experience</h2>
            </div>
          </FadeIn>
          <div className="relative space-y-3">
            {timeline.map((item, index) => {
              const isFirst = index === 0;
              const isLast = index === timeline.length - 1;
              return (
                <FadeIn
                  key={item.title}
                  delay={index * 0.05}
                  className="relative grid gap-2 rounded-xl border border-white/5 bg-neutral-900/70 p-4 md:grid-cols-[185px_1fr] md:items-start"
                >
                  {!isLast && (
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute left-[22px] -bottom-3 w-0.5 bg-cyan-300/50 ${
                        isFirst ? "top-[26px]" : "top-0"
                      }`}
                    />
                  )}
                  {isLast && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute left-[22px] top-0 h-[26px] w-0.5 bg-cyan-300/50"
                    />
                  )}
                  <div className="flex items-center gap-2 text-sm text-neutral-400 md:justify-start">
                    <span className="relative flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-cyan-400/80 ring-4 ring-neutral-900/70">
                      <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
                    </span>
                    <span className="whitespace-nowrap pl-1">{item.period}</span>
                  </div>
                  <div className="md:pl-2">
                    <p className="text-base font-semibold text-neutral-50">
                      {item.title}
                    </p>
                    <p className="text-sm text-neutral-300">{item.detail}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        <section id="education" className="space-y-4">
          <FadeIn>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Education
              </p>
              <h2 className="text-2xl font-semibold text-neutral-50">Schools</h2>
            </div>
          </FadeIn>
          <div className="space-y-4">
            {education.map((item, index) => (
              <FadeIn
                key={item.title}
                delay={index * 0.05}
                className="rounded-xl border border-white/10 bg-neutral-900/70 p-4"
              >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-neutral-400">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-neutral-900">
                      {item.iconPath ? (
                        <Image
                          src={item.iconPath}
                          alt={`${item.title} logo`}
                          width={36}
                          height={36}
                          className="h-full w-full object-contain p-0.5"
                        />
                      ) : (
                        <div className="text-[10px] font-semibold uppercase text-neutral-200">
                          EDU
                        </div>
                      )}
                    </div>
                    <span>{item.period}</span>
                  </div>
                </div>
                <p className="mt-1 text-base font-semibold text-neutral-50">
                  {item.title}
                </p>
                <p className="text-sm text-neutral-300">{item.detail}</p>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="certifications" className="space-y-4">
          <FadeIn>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Certifications
              </p>
              <h2 className="text-2xl font-semibold text-neutral-50">Credentials</h2>
            </div>
          </FadeIn>
          <div className="space-y-3">
            {certifications.map((cert) => (
              <FadeIn key={cert.title} className="group">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col gap-1 rounded-xl border border-white/10 bg-neutral-900/70 px-4 py-3 transition hover:-translate-y-0.5 hover:border-cyan-300/50"
                >
                  <div className="flex items-center justify-between text-sm text-neutral-400">
                    <span>{cert.issuer}</span>
                    <span className="text-[12px] uppercase tracking-[0.16em] text-cyan-200">
                      {cert.tag}
                    </span>
                  </div>
                  <p className="text-base font-semibold text-neutral-50">
                    {cert.title}
                  </p>
                  <p className="text-sm text-neutral-300">{cert.issued}</p>
                  <p className="text-xs text-neutral-400">{cert.credential}</p>
                </a>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="honors" className="space-y-4">
          <FadeIn>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Honors &amp; Awards
              </p>
              <h2 className="text-2xl font-semibold text-neutral-50">Recognition</h2>
            </div>
          </FadeIn>
          <div className="space-y-3">
            {honors.map((honor, index) => (
              <FadeIn
                key={honor.title}
                delay={index * 0.05}
                className="rounded-xl border border-white/10 bg-neutral-900/70 px-4 py-3"
              >
                <div className="flex items-center justify-between text-sm text-neutral-400">
                  <span>{honor.issuer}</span>
                  <span className="text-[12px] uppercase tracking-[0.16em] text-cyan-200">
                    {honor.issued}
                  </span>
                </div>
                <p className="mt-1 text-base font-semibold text-neutral-50">
                  {honor.title}
                </p>
                <p className="text-sm text-neutral-300">{honor.detail}</p>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="skills" className="space-y-4">
          <FadeIn>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Skills
              </p>
              <h2 className="text-2xl font-semibold text-neutral-50">What I use</h2>
            </div>
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((group, index) => (
              <FadeIn
                key={group.label}
                delay={index * 0.05}
                className="rounded-xl border border-white/10 bg-neutral-900/70 p-4"
              >
                <p className="text-sm font-semibold text-neutral-100">
                  {group.label}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-neutral-300">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <section id="links" className="space-y-4">
          <FadeIn>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Links
              </p>
              <h2 className="text-2xl font-semibold text-neutral-50">Social Media</h2>
            </div>
          </FadeIn>
          <div className="grid gap-3 md:grid-cols-2">
            {links.map((link) => (
              <FadeIn key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-neutral-900/70 px-4 py-3 text-sm font-medium text-neutral-100 transition hover:-translate-y-0.5 hover:border-cyan-300/50"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-neutral-900 text-xs uppercase tracking-wide">
                      <Image
                        src={link.iconPath ?? defaultLinkIcon}
                        alt={`${link.label} logo`}
                        width={16}
                        height={16}
                        className="h-4 w-4"
                      />
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <span className="flex items-center gap-2 text-neutral-400">
                    {link.handle}
                    <span aria-hidden>↗</span>
                  </span>
                </a>
              </FadeIn>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
