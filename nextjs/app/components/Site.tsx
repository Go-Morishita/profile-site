import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getContent, links, type Lang } from "../content";
import { AwardIcon, CertIcon, CodeIcon, LogoCloud, MailArt, Pin, Portrait, ServerDoodle, Sparkle } from "./Art";
import { ContactForm } from "./ContactForm";
import { FadeIn } from "./FadeIn";

function SectionTitle({ n, children }: { n: string; children: string }) {
  return (
    <div className="sec-title">
      <span className="hand sec-num">{n}</span>
      <h2>{children}</h2>
    </div>
  );
}

export function Site({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = c.ui;

  return (
    <div lang={lang} className="min-h-screen overflow-x-clip">
      <header className="hero px-4 min-[360px]:px-6">
        <nav className="relative mx-auto flex max-w-[1120px] items-center justify-between gap-2 py-4 sm:gap-3 sm:py-5">
          <Link href={lang === "ja" ? "/" : "/en/"} className="logo">
            <LogoCloud />
            Go Morishita
          </Link>
          <div className="flex shrink-0 items-center gap-2 text-[15px] font-semibold sm:gap-5">
            <a href="#experience" className="nav-link hidden sm:inline">{t.navExperience}</a>
            <a href="#projects" className="nav-link hidden sm:inline">{t.navProjects}</a>
            <div role="group" aria-label={t.langGroup} className="seg">
              <Link href="/" hrefLang="ja" aria-current={lang === "ja" ? "true" : undefined}>日本語</Link>
              <Link href="/en/" hrefLang="en" aria-current={lang === "en" ? "true" : undefined}>EN</Link>
            </div>
            {/* スマホ幅では1行に収めるため封筒アイコンだけにする */}
            <a href="#contact" aria-label={t.navContact} className="pill pill-primary max-sm:w-11 max-sm:justify-center max-sm:px-0">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden className="sm:hidden">
                <rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              </svg>
              <span className="max-sm:hidden">{t.navContact}</span>
            </a>
          </div>
        </nav>

        <div className="relative mx-auto flex max-w-[1120px] flex-wrap items-center gap-10 pt-6 md:gap-14">
          <FadeIn className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
            <div className="mb-1 flex flex-col gap-2.5">
              {/* 打ち出しは X のプロフィールと揃え、日英どちらのページでも英語の手書きで出す */}
              <p className="hand flex items-center gap-2 text-[30px] leading-none font-bold whitespace-nowrap min-[360px]:text-[34px] sm:gap-3.5 sm:text-[48px] lg:text-[60px]">
                <ServerDoodle />
                <span className="marker">Infrastructure</span>
                <span className="inline-block rotate-[8deg] text-[#c2410c]">×</span>
                <span className="text-[var(--accent)]">AI</span>
                <Sparkle />
              </p>
              <p className="flex items-center gap-1.5 pl-9 text-sm font-bold text-[var(--muted)] sm:pl-[54px]">
                <Pin />
                {t.location}
              </p>
            </div>
            <h1 className="text-[40px] leading-[1.2] font-bold md:text-[48px]">
              {t.hello}
              <br />
              <span className="hl">{t.name}</span>
            </h1>
            {t.intro.map((p) => (
              <p key={p.slice(0, 16)} className="text-base leading-[1.9] text-[#24425E]">{p}</p>
            ))}
            <div className="flex gap-2 max-[359px]:gap-1.5 sm:flex-wrap sm:gap-2.5">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="pill gap-2 max-sm:flex-auto max-sm:justify-center max-sm:gap-1.5 max-sm:px-1 max-sm:text-[13px] max-[359px]:gap-1 max-[359px]:text-[12px]">
                  {l.mono ? (
                    <span aria-hidden className="mono-icon" style={{ "--icon": `url(${l.icon})` } as CSSProperties} />
                  ) : (
                    <Image src={l.icon} alt="" width={16} height={16} className="h-4 w-4" />
                  )}
                  {l.label}
                </a>
              ))}
            </div>
          </FadeIn>
          <div className="flex flex-[1_1_340px] justify-center">
            <Portrait />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1000px] flex-col gap-24 px-6 pb-28 pt-12">
        <section id="experience" className="flex scroll-mt-8 flex-col gap-7">
          <SectionTitle n="01">{t.experience}</SectionTitle>
          <ol className="timeline">
            {c.experience.map((x) => (
              <li key={`${x.org}-${x.role}`} className="tl-item" data-now={x.current || undefined}>
                <FadeIn className="card px-5 py-4 md:px-6">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[17px] font-semibold">{x.role}</h3>
                    <p className="date flex items-center gap-2">
                      {x.current && <span className="now">{t.now}</span>}
                      {x.period}
                    </p>
                  </div>
                  <p className="muted mt-1 text-sm">{x.org} · {x.type}</p>
                  <p className="mt-2 text-sm leading-[1.8] text-[#24425E]">{x.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {x.skills.map((s) => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </FadeIn>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="flex scroll-mt-8 flex-col gap-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <SectionTitle n="02">{t.projects}</SectionTitle>
            <a href={links[0].href} target="_blank" rel="noreferrer" className="text-[15px] font-semibold">{t.more} ↗</a>
          </div>
          <div className="grid gap-6 [grid-template-columns:repeat(auto-fill,minmax(280px,1fr))]">
            {c.projects.map((p, i) => (
              <FadeIn key={p.title} className="card flex flex-col overflow-hidden">
                <div className={`proj-art tone-${i % 3} flex h-32 items-center justify-center`}><CodeIcon /></div>
                <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                  <p className="date">{p.meta}</p>
                  <h3 className="mt-1 text-[17px] font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.8] text-[#24425E]">{p.summary}</p>
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="mt-3 text-sm font-semibold">{t.source} ↗</a>}
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-7">
          <SectionTitle n="03">{t.education}</SectionTitle>
          <div className="grid gap-5 md:grid-cols-2">
            {c.education.map((e) => (
              <FadeIn key={e.title + e.period} className="card p-5 md:p-6">
                <div className="min-w-0">
                  <p className="date">{e.period}</p>
                  <h3 className="mt-1 text-base font-semibold leading-normal">{e.title}</h3>
                  <p className="muted mt-0.5 text-sm">{e.degree}</p>
                  <p className="mt-2 text-sm leading-[1.8] text-[#24425E]">{e.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <div className="grid gap-x-8 gap-y-24 md:grid-cols-2">
          <section className="flex flex-col gap-6">
            <SectionTitle n="04">{t.awards}</SectionTitle>
            {c.awards.map((a) => (
              <FadeIn key={a.title} className="card flex gap-3.5 p-5">
                <AwardIcon />
                <div className="min-w-0">
                  <p className="date">{a.date}</p>
                  <h3 className="mt-1 text-base font-semibold leading-normal">{a.title}</h3>
                  <p className="muted mt-0.5 text-[13px]">{a.issuer}</p>
                  <p className="mt-1.5 text-sm leading-[1.7] text-[#24425E]">{a.detail}</p>
                </div>
              </FadeIn>
            ))}
          </section>
          <section className="flex flex-col gap-6">
            <SectionTitle n="05">{t.certifications}</SectionTitle>
            {c.certifications.map((x) => (
              <FadeIn key={x.title} className="card flex gap-3.5 p-5">
                <CertIcon />
                <div className="min-w-0">
                  <p className="date">{x.date}</p>
                  <h3 className="mt-1 text-base font-semibold leading-normal">{x.title}</h3>
                  <p className="muted mt-0.5 text-[13px]">{x.issuer}</p>
                  <a href={x.link} target="_blank" rel="noreferrer" className="mt-1.5 inline-block text-sm font-semibold">{t.verify} ↗</a>
                </div>
              </FadeIn>
            ))}
          </section>
        </div>

        <section className="flex flex-col gap-8">
          <SectionTitle n="06">{t.skills}</SectionTitle>
          <div className="grid gap-7 md:grid-cols-3">
            {c.skills.map((g, i) => (
              <FadeIn key={g.label} className={`skill tone-${i}`}>
                <h3 className="text-lg font-bold">{g.label}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="chip chip-solid">{s}</li>)}
                </ul>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>

      <section id="contact" className="contact scroll-mt-8 px-6">
        <div className="relative mx-auto flex max-w-[1000px] flex-wrap items-start gap-10">
          <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-3.5">
            <SectionTitle n="07">{t.contact}</SectionTitle>
            <p className="text-base leading-[1.8]">{t.contactLead}</p>
            <MailArt />
          </div>
          <div className="min-w-0 flex-[999_1_440px]">
            <ContactForm lang={lang} />
          </div>
        </div>
        <footer className="relative mx-auto mt-16 max-w-[1000px] border-t border-[#0B2545]/15 pt-5 text-xs leading-[1.7] text-[#24425E]">
          <p>© {new Date().getFullYear()} Go Morishita</p>
        </footer>
      </section>
    </div>
  );
}
