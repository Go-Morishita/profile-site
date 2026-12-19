import Image from "next/image";
import { ContactForm } from "./components/ContactForm";
import { FadeIn } from "./components/FadeIn";

export default function Home() {
  // すべて同じ形式（役割 / 組織 / 雇用形態 / 期間 / 勤務地 / 一文の概要 / スキル）で統一
  const timeline = [
    {
      role: "Infrastructure Engineer",
      org: "Rakuten",
      type: "Internship",
      period: "Aug 2026 – Present",
      location: "Tokyo, Japan",
      workstyle: "On-site",
      summary: "Data center architecture and Linux operations for large-scale services.",
      skills: ["Data Center Architecture", "Linux"],
      current: true,
      logo: "/logos/rakuten.png",
    },
    {
      role: "Community Researcher",
      org: "Matsuo-Iwasawa Lab, The University of Tokyo",
      type: "Apprenticeship",
      period: "Apr 2026 – Present",
      location: "Tokyo, Japan",
      workstyle: "Remote",
      summary: "Tool-use training of local LLM agents for supporting server operations.",
      skills: ["AI Agents", "AWS"],
      current: true,
      logo: "/logos/utokyo.png",
    },
    {
      role: "Product Manager",
      org: "Nauh, Inc.",
      type: "Internship",
      period: "Dec 2025 – Present",
      location: "Tokyo, Japan",
      workstyle: "Hybrid",
      summary: "Building an AI-powered SaaS with Retrieval-Augmented Generation on AWS.",
      skills: ["RAG", "AWS", "Next.js"],
      current: true,
      logo: "/logos/nauh.png",
    },
    {
      role: "Infrastructure Engineer",
      org: "VirtualTech Japan",
      type: "Internship",
      period: "Sep 2025 – Jun 2026",
      location: "Tokyo, Japan",
      workstyle: "Hybrid",
      summary: "Containerized delivery and authoring of Docker learning material with Next.js.",
      skills: ["Docker", "Kubernetes"],
      logo: "/logos/virtualtech.png",
    },
    {
      role: "Backend Engineer",
      org: "CyberAgent, Inc.",
      type: "Internship",
      period: "Feb 2026 – Mar 2026",
      location: "Tokyo, Japan",
      workstyle: "Hybrid",
      summary: "Go College 2026 — backend development with Go.",
      skills: ["Go"],
      logo: "/logos/cyberagent.png",
    },
    {
      role: "Software Engineer",
      org: "Comsquare, Inc.",
      type: "Internship",
      period: "Oct 2024 – Jan 2026",
      location: "Tokyo, Japan",
      workstyle: "Hybrid",
      summary: "Led infrastructure design, implementation, and operations for a renewed core service.",
      skills: ["AWS", "IaC", "Terraform"],
      logo: "/logos/comsquare.png",
    },
    {
      role: "Vice Representative",
      org: "ROLEE, Inc.",
      type: "Self-employed",
      period: "Jan 2025 – Jul 2025",
      location: "Tokyo, Japan",
      workstyle: "Remote",
      summary: "Led small delivery squads for web projects.",
      skills: ["Next.js", "Google Apps Script"],
      logo: "/logos/rolee.png",
    },
    {
      role: "Software Engineer",
      org: "Sky Inc.",
      type: "Internship",
      period: "Aug 2024 – Sep 2024",
      location: "Tokyo, Japan",
      workstyle: "On-site",
      summary: "Feature development for a web application with Next.js.",
      skills: ["Next.js"],
      logo: "/logos/sky.png",
    },
  ];

  const typeStyles: Record<string, string> = {
    Internship: "border-cyan-300/30 text-cyan-200",
    Apprenticeship: "border-indigo-300/30 text-indigo-200",
    "Self-employed": "border-emerald-300/30 text-emerald-200",
  };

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
      items: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD", "Linux", "Data Center"],
    },
  ];

  const links = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/go-morishita", handle: "go-morishita", iconPath: "/linkedin-icon.svg" },
    { label: "GitHub", href: "https://github.com/Go-Morishita", handle: "Go-Morishita", iconPath: "/github-icon.svg" },
    { label: "Zenn", href: "https://zenn.dev/go_morishita", handle: "go_morishita", iconPath: "/zenn-icon.svg" },
    { label: "CV", href: "https://www.notion.so/your-cv-link", handle: "Notion" },
  ];
  const defaultLinkIcon = "/file.svg";

  return (
    <main className="relative min-h-screen overflow-hidden bg-neutral-950 text-neutral-50">
      <div className="aurora-scene pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-neutral-950/30 via-neutral-950/50 to-neutral-950/80" />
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
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:-translate-y-0.5 hover:border-cyan-200"
            >
              Contact
              <span aria-hidden className="text-lg leading-none">↓</span>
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
                I&apos;m a full-stack engineer with cloud (infrastructure) at the core, specialized in building AI-powered SaaS products.<br />By combining LLMs with cloud-native architectures on AWS, I design and ship scalable services end-to-end — focusing on RAG, agentic workflows, and platforms that let small teams move fast.<br />Currently at Rakuten as an infrastructure engineer intern, working on data center architecture and Linux.<br />Looking ahead, I aspire to work globally and build products that make an impact across borders.
              </p>
            </div>
          </FadeIn>
          <FadeIn className="flex justify-center">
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
          <ol className="relative space-y-3">
            {timeline.map((item, index) => {
              const isLast = index === timeline.length - 1;
              return (
                <li key={`${item.org}-${item.role}`} className="group relative">
                  {/* カード間をつなぐ短いレール。アニメーションしない li 側に置く（表示崩れ防止） */}
                  {!isLast && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute left-[38px] -bottom-3 h-3 w-px bg-white/15 md:left-[44px]"
                    />
                  )}
                  <FadeIn
                    className="flex gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 transition-colors duration-200 hover:border-cyan-300/25 hover:bg-white/[0.07] md:gap-4 md:p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.3)] transition-colors duration-200 group-hover:border-cyan-300/40 md:h-12 md:w-12">
                      {item.logo ? (
                        <Image
                          src={item.logo}
                          alt={`${item.org} logo`}
                          width={48}
                          height={48}
                          className="h-full w-full object-contain p-1.5"
                        />
                      ) : (
                        <span className="text-xl font-black tracking-tight text-neutral-900">
                          {item.org.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-[15px] font-semibold tracking-tight text-neutral-50 md:text-base">
                          {item.role}
                        </h3>
                        <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] tabular-nums text-neutral-500">
                          {item.current && (
                            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.15)]" />
                          )}
                          {item.period}
                        </p>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-neutral-400">
                        <span className="text-neutral-200">{item.org}</span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] ${
                            typeStyles[item.type] ?? "border-white/15 text-neutral-300"
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="text-[13px] text-neutral-400">
                          {item.location} · {item.workstyle}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                        {item.summary}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-white/[0.06] px-2 py-1 text-[11px] text-neutral-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                </li>
              );
            })}
          </ol>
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
            {education.map((item) => (
              <FadeIn
                key={item.title}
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
            {honors.map((honor) => (
              <FadeIn
                key={honor.title}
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
            {skills.map((group) => (
              <FadeIn
                key={group.label}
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

        <section id="contact" className="scroll-mt-8 space-y-4">
          <FadeIn>
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Contact
              </p>
              <h2 className="text-2xl font-semibold text-neutral-50">Get in touch</h2>
            </div>
          </FadeIn>
          <FadeIn>
            <ContactForm />
          </FadeIn>
        </section>
      </div>
    </main>
  );
}
