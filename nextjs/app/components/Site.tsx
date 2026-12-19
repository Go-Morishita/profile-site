import Image from "next/image";
import Link from "next/link";
import { getContent, links, type Lang } from "../content";
import { AwardIcon, CertIcon, CodeIcon, ContactWave, MailArt, Portrait, SkyBackdrop } from "./Art";
import { ContactForm } from "./ContactForm";
import { FadeIn } from "./FadeIn";
import { ThemeToggle } from "./ThemeToggle";

function SectionTitle({ n, children }: { n: string; children: string }) {
  return (
    <div className="sec-title">
      <span className="only-note hand sec-num">{n}</span>
      <h2>{children}</h2>
    </div>
  );
}

export function Site({ lang }: { lang: Lang }) {
  const c = getContent(lang);
  const t = c.ui;

  return (
    <div lang={lang} className="min-h-screen overflow-x-clip">
      <header className="hero px-6">
        <SkyBackdrop />
        <nav className="relative mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 py-5">
          <span className="head flex items-center gap-2.5 text-xl font-semibold">
            <svg width="34" height="24" viewBox="0 0 36 26" aria-hidden><path d="M9 25a8 8 0 0 1-1-15.9A10 10 0 0 1 27 8a8.5 8.5 0 0 1 0 17z" fill="#4FC3F7" /></svg>
            Go Morishita
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-semibold">
            <a href="#experience" className="nav-link hidden sm:inline">{t.navExperience}</a>
            <a href="#projects" className="nav-link hidden sm:inline">{t.navProjects}</a>
            <ThemeToggle labels={{ group: t.themeGroup, sky: t.themeSky, note: t.themeNote }} />
            <div role="group" aria-label={t.langGroup} className="seg">
              <Link href="/" hrefLang="ja" aria-current={lang === "ja" ? "true" : undefined}>日本語</Link>
              <Link href="/en/" hrefLang="en" aria-current={lang === "en" ? "true" : undefined}>EN</Link>
            </div>
            <a href="#contact" className="pill pill-primary">{t.navContact}</a>
          </div>
        </nav>

        <div className="relative mx-auto flex max-w-[1120px] flex-wrap items-center gap-10 pt-6 md:gap-14">
          <FadeIn className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
            <p className="role">{t.role}</p>
            <h1 className="head text-[40px] leading-[1.2] font-bold md:text-[52px]">
              {t.hello}
              <br />
              <span className="hl">{t.name}</span>
            </h1>
            {t.intro.map((p) => (
              <p key={p.slice(0, 16)} className="text-base leading-[1.9] text-[#24425E]">{p}</p>
            ))}
            <div className="flex flex-wrap gap-2.5">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="pill">{l.label} ↗</a>
              ))}
            </div>
          </FadeIn>
          <div className="flex flex-[1_1_340px] justify-center">
            <Portrait caption={t.caption} />
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1000px] flex-col gap-24 px-6 pb-28 pt-12">
        <section id="experience" className="flex scroll-mt-8 flex-col gap-7">
          <SectionTitle n="01">{t.experience}</SectionTitle>
          <ol className="timeline">
            {c.experience.map((x) => (
              <li key={`${x.org}-${x.role}`} className="tl-item">
                <div className="tl-logo">
                  <Image src={x.logo} alt={x.org} width={40} height={40} className="h-[66%] w-[66%] object-contain" />
                </div>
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
              <FadeIn key={e.title + e.period} className="card flex gap-4 p-5 md:p-6">
                <Image src="/agu-logo.png" alt="Aoyama Gakuin University" width={44} height={54} className="h-[54px] w-11 shrink-0 object-contain" />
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
                <h3 className="head text-lg font-semibold">{g.label}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="chip chip-solid">{s}</li>)}
                </ul>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>

      <section id="contact" className="contact scroll-mt-8 px-6">
        <ContactWave />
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
          <p>{t.disclaimer}</p>
          <p className="mt-1">© {new Date().getFullYear()} Go Morishita</p>
        </footer>
      </section>
    </div>
  );
}
