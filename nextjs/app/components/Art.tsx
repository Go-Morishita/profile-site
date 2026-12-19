import Image from "next/image";

// 手描き風のイラスト。線は紺、塗りは少しずらした水色で「描いて塗った」感じを出す
const CLOUD = "M30 66a20 20 0 0 1-2-39.8A26 26 0 0 1 79 22a21 21 0 0 1 9 44z";

export function LogoCloud() {
  return (
    <svg viewBox="0 0 120 80" aria-hidden className="h-[30px] w-[45px] -rotate-6">
      <path d={CLOUD} fill="#B3E5FC" transform="translate(7 6)" />
      <path d={CLOUD} fill="none" stroke="#0B2545" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M40 50q8 6 16 0" fill="none" stroke="#0B2545" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Portrait({ caption }: { caption: string }) {
  return (
    <div className="relative w-full max-w-[320px] px-2.5 py-5">
      <div className="relative rotate-[2.5deg] bg-white px-3.5 pb-14 pt-3.5 shadow-[0_10px_24px_rgba(11,37,69,.14)]">
        <span aria-hidden className="absolute left-[36%] top-[-13px] h-[26px] w-[92px] -rotate-[4deg] bg-[#4FC3F7]/55" />
        <Image src="/profile.jpg" alt="Go Morishita" width={320} height={320} priority className="block aspect-square w-full object-cover" />
        <p className="absolute inset-x-0 bottom-3.5 text-center text-[17px] font-bold">{caption}</p>
      </div>
      <svg viewBox="0 0 120 80" aria-hidden className="bob absolute right-[-30px] top-[-16px] w-[104px]">
        <path d={CLOUD} fill="#B3E5FC" transform="translate(6 5)" />
        <path d={CLOUD} fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 200 120" aria-hidden className="absolute bottom-[-30px] left-[-130px] hidden w-40 lg:block">
        <path className="draw" d="M10 30 C 40 110, 120 110, 170 60" fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" />
        <path className="draw" d="M150 52 L172 58 L166 80" fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function MailArt() {
  return (
    <svg viewBox="0 0 140 100" aria-hidden className="bob w-[140px]">
      <rect x="20" y="24" width="104" height="66" rx="6" fill="#B3E5FC" transform="translate(5 5)" />
      <rect x="20" y="24" width="104" height="66" rx="6" fill="none" stroke="#0B2545" strokeWidth="2.5" />
      <path d="M22 28l50 36 50-36" fill="none" stroke="#0B2545" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M8 40h8M4 56h12M10 72h6" stroke="#0B2545" strokeWidth="2.5" strokeLinecap="round" />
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
