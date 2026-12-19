import Image from "next/image";

// 装飾のイラスト。両テーマ分を描いておき、表示は CSS(.only-sky / .only-note)で切り替える
const CLOUD = "M45 85a34 34 0 0 1-4-67.8A44 44 0 0 1 128 16a36 36 0 0 1 22 69z";

export function SkyBackdrop() {
  return (
    <div aria-hidden className="only-sky pointer-events-none absolute inset-0">
      <svg viewBox="0 0 200 90" className="drift absolute left-[44%] top-[110px] w-[100px] max-md:hidden opacity-85 [animation-delay:-7s] [animation-duration:22s]"><path d={CLOUD} fill="#fff" /></svg>
      <svg viewBox="0 0 140 140" className="absolute right-[4%] top-[84px] w-24 max-md:hidden">
        <g className="spin" style={{ transformOrigin: "70px 70px" }}>
          <path d="M70 4v18M70 118v18M4 70h18M118 70h18M23 23l13 13M104 104l13 13M23 117l13-13M104 36l13-13" stroke="#FFD166" strokeWidth="7" strokeLinecap="round" />
        </g>
        <circle cx="70" cy="70" r="34" fill="#FFD166" />
      </svg>
      <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-[130px] w-full">
        <path d="M0 90c160-60 340-70 520-30s360 50 560 0 280-50 360-30v120H0z" fill="#A9E2F9" />
        <path d="M0 120c220-40 420-50 700-20s520 30 740-10v60H0z" fill="#F4FBFF" />
      </svg>
    </div>
  );
}

export function Portrait({ caption }: { caption: string }) {
  return (
    <>
      <div className="only-sky relative aspect-[1/0.9] w-full max-w-[400px]">
        <svg viewBox="0 0 400 360" aria-hidden className="absolute inset-0 h-full w-full">
          <path d="M205 18c70-5 142 33 164 102 22 70-8 155-77 192-70 37-174 28-225-25C14 234 18 141 60 84 93 38 142 22 205 18z" fill="#B3E5FC" />
        </svg>
        <svg viewBox="0 0 300 300" aria-hidden className="spin absolute left-[15%] top-[15%] h-[70%] w-[70%]">
          <circle cx="150" cy="150" r="140" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="4 12" strokeLinecap="round" />
          <circle cx="150" cy="10" r="9" fill="#FF9E80" />
          <circle cx="290" cy="150" r="7" fill="#7FD8BE" />
        </svg>
        <Image src="/profile.jpg" alt="Go Morishita" width={400} height={400} priority
          className="absolute left-[26%] top-[24%] aspect-square w-[48%] rounded-full border-8 border-white object-cover" />
        <svg viewBox="0 0 140 100" aria-hidden className="float absolute left-[-2%] top-[6%] w-[30%]">
          <path d="M34 86a24 24 0 0 1-3-47.8A32 32 0 0 1 92 30a26 26 0 0 1 14 56z" fill="#fff" stroke="#0B2545" strokeWidth="3" />
          <rect x="50" y="48" width="40" height="30" rx="5" fill="#0B2545" />
          <rect x="56" y="54" width="28" height="6" rx="2" fill="#4FC3F7" />
          <rect x="56" y="65" width="28" height="6" rx="2" fill="#4FC3F7" />
        </svg>
        <svg viewBox="0 0 130 100" aria-hidden className="float absolute right-[-2%] top-[34%] w-[28%] [animation-delay:-2s]">
          <path d="M14 8h102a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10H50l-22 20V72H14A10 10 0 0 1 4 62V18A10 10 0 0 1 14 8z" fill="#fff" stroke="#0B2545" strokeWidth="3" />
          <circle cx="44" cy="40" r="7" fill="#4FC3F7" /><circle cx="66" cy="40" r="7" fill="#FFD166" /><circle cx="88" cy="40" r="7" fill="#FF9E80" />
        </svg>
        <svg viewBox="0 0 400 360" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full">
          <path className="tw" d="M318 296l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#FFD166" />
          <path className="tw [animation-delay:-1.2s]" d="M96 290l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff" />
        </svg>
      </div>

      <div className="only-note relative w-full max-w-[320px] px-2.5 py-5">
        <div className="relative rotate-[2.5deg] bg-white px-3.5 pb-14 pt-3.5 shadow-[0_10px_24px_rgba(11,37,69,.14)]">
          <span aria-hidden className="absolute left-[36%] top-[-13px] h-[26px] w-[92px] -rotate-[4deg] bg-[#4FC3F7]/55" />
          <Image src="/profile.jpg" alt="Go Morishita" width={320} height={320} className="block aspect-square w-full object-cover" />
          <p className="absolute inset-x-0 bottom-3.5 text-center text-[17px] font-bold">{caption}</p>
        </div>
        <svg viewBox="0 0 120 80" aria-hidden className="bob absolute right-[-30px] top-[-16px] w-[104px]">
          <path d="M30 66a20 20 0 0 1-2-39.8A26 26 0 0 1 79 22a21 21 0 0 1 9 44z" fill="#B3E5FC" transform="translate(6 5)" />
          <path d="M30 66a20 20 0 0 1-2-39.8A26 26 0 0 1 79 22a21 21 0 0 1 9 44z" fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 200 120" aria-hidden className="absolute bottom-[-30px] left-[-130px] hidden w-40 lg:block">
          <path className="draw" d="M10 30 C 40 110, 120 110, 170 60" fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" />
          <path className="draw" d="M150 52 L172 58 L166 80" fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
}

export function MailArt() {
  return (
    <>
      <svg viewBox="0 0 200 110" aria-hidden className="only-sky float w-[180px]">
        <path d="M8 96c36-8 56-36 94-42" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
        <path d="M110 46l84-34-28 80-20-28z" fill="#fff" stroke="#0B2545" strokeWidth="3" strokeLinejoin="round" />
        <path d="M146 64l48-52" stroke="#0B2545" strokeWidth="3" />
      </svg>
      <svg viewBox="0 0 140 100" aria-hidden className="only-note bob w-[140px]">
        <rect x="20" y="24" width="104" height="66" rx="6" fill="#B3E5FC" transform="translate(5 5)" />
        <rect x="20" y="24" width="104" height="66" rx="6" fill="none" stroke="#0B2545" strokeWidth="2.5" />
        <path d="M22 28l50 36 50-36" fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M8 40h8M4 56h12M10 72h6" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </>
  );
}

export function ContactWave() {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden className="only-sky absolute left-0 top-0 h-[90px] w-full">
      <path d="M0 0h1440v30c-240 50-480 50-760 15S220 20 0 60z" fill="#F4FBFF" />
    </svg>
  );
}

export const AwardIcon = () => (
  <svg width="40" height="48" viewBox="0 0 40 48" aria-hidden className="shrink-0">
    <path d="M12 28l-4 18 12-6 12 6-4-18" fill="#FF9E80" stroke="#0B2545" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="20" cy="18" r="14" fill="#FFD166" stroke="#0B2545" strokeWidth="2.2" />
    <path d="M20 10l2.4 5 5.4.6-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.6z" fill="#fff" stroke="#0B2545" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

export const CertIcon = () => (
  <svg width="40" height="44" viewBox="0 0 40 44" aria-hidden className="shrink-0">
    <rect x="4" y="4" width="32" height="26" rx="3" fill="#D8F4EB" stroke="#0B2545" strokeWidth="2.2" />
    <path d="M10 12h20M10 19h12" stroke="#0B2545" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="28" cy="32" r="7" fill="#4FC3F7" stroke="#0B2545" strokeWidth="2.2" />
    <path d="M24 38l-1 5 5-2 5 2-1-5" fill="none" stroke="#0B2545" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const CodeIcon = () => (
  <svg viewBox="0 0 120 90" aria-hidden className="h-16 w-auto">
    <rect x="10" y="8" width="100" height="72" rx="10" fill="#fff" stroke="#0B2545" strokeWidth="3" />
    <path d="M10 26h100" stroke="#0B2545" strokeWidth="3" />
    <circle cx="22" cy="17" r="3" fill="#FF9E80" /><circle cx="32" cy="17" r="3" fill="#4FC3F7" /><circle cx="42" cy="17" r="3" fill="#FFD166" />
    <path d="M42 42l-10 9 10 9M78 42l10 9-10 9M64 38l-8 26" fill="none" stroke="#0B2545" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
