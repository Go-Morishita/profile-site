// サイトの文言と経歴データ。日本語と英語をここで対にして持ち、getContent(lang) で片方に解決する
export type Lang = "ja" | "en";
type T = string | Record<Lang, string>;
type YM = [number, number];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const INTERN = { ja: "インターン", en: "Internship" };

const experience: { role: string; org: T; type: T; from: YM; to?: YM; summary: T; skills: string[]; logo: string }[] = [
  {
    role: "Infrastructure Engineer", org: { ja: "楽天グループ株式会社", en: "Rakuten Group, Inc." }, type: INTERN, from: [2026, 8],
    summary: { ja: "大規模サービスを支えるデータセンターのアーキテクチャ設計と Linux 運用。", en: "Data center architecture and Linux operations for large-scale services." },
    skills: ["Data Center Architecture", "Linux"], logo: "/logos/rakuten.png",
  },
  {
    role: "Community Researcher", org: { ja: "東京大学 松尾・岩澤研究室", en: "Matsuo-Iwasawa Lab, The University of Tokyo" },
    type: { ja: "アプレンティスシップ", en: "Apprenticeship" }, from: [2026, 4],
    summary: { ja: "サーバー運用を支援するローカル LLM エージェントの Tool-use 学習。", en: "Tool-use training of local LLM agents for supporting server operations." },
    skills: ["AI Agents", "AWS"], logo: "/logos/utokyo.png",
  },
  {
    role: "Product Manager", org: "Nauh, Inc.", type: INTERN, from: [2025, 12],
    summary: { ja: "AWS 上で RAG を活用した AI SaaS の開発。", en: "Building an AI-powered SaaS with Retrieval-Augmented Generation on AWS." },
    skills: ["RAG", "AWS", "Next.js"], logo: "/logos/nauh.png",
  },
  {
    role: "Infrastructure Engineer", org: "VirtualTech Japan", type: INTERN, from: [2025, 9], to: [2026, 6],
    summary: { ja: "Docker 学習教材のコンテナ配信と、Next.js による教材制作。", en: "Containerized delivery and authoring of Docker learning material with Next.js." },
    skills: ["Docker", "Kubernetes"], logo: "/logos/virtualtech.png",
  },
  {
    role: "Backend Engineer", org: { ja: "株式会社サイバーエージェント", en: "CyberAgent, Inc." }, type: INTERN, from: [2026, 2], to: [2026, 3],
    summary: { ja: "Go College 2026 — Go によるバックエンド開発。", en: "Go College 2026 — backend development with Go." },
    skills: ["Go"], logo: "/logos/cyberagent.png",
  },
  {
    role: "Software Engineer", org: { ja: "株式会社コムスクエア", en: "Comsquare, Inc." }, type: INTERN, from: [2024, 10], to: [2026, 1],
    summary: { ja: "基幹サービス刷新で、インフラの設計・構築・運用をリード。", en: "Led infrastructure design, implementation, and operations for a renewed core service." },
    skills: ["AWS", "IaC", "Terraform"], logo: "/logos/comsquare.png",
  },
  {
    role: "Vice Representative", org: "ROLEE, Inc.", type: { ja: "個人事業", en: "Self-employed" }, from: [2025, 1], to: [2025, 7],
    summary: { ja: "Web 案件の小規模デリバリーチームを統括。", en: "Led small delivery squads for web projects." },
    skills: ["Next.js", "Google Apps Script"], logo: "/logos/rolee.png",
  },
  {
    role: "Software Engineer", org: { ja: "Sky株式会社", en: "Sky Inc." }, type: INTERN, from: [2024, 8], to: [2024, 9],
    summary: { ja: "Next.js による Web アプリケーションの機能開発。", en: "Feature development for a web application with Next.js." },
    skills: ["Next.js"], logo: "/logos/sky.png",
  },
];

// 追加するときはここに足す。link は任意
const projects: { title: T; meta: T; summary: T; link?: string }[] = [
  {
    title: { ja: "機材予約管理システム", en: "Equipment Reservation System" },
    meta: { ja: "2024 · プロジェクトマネージャー", en: "2024 · Project Manager" },
    summary: {
      ja: "PM として 3 人のチームを 7 ヶ月率い、青山学院大学放送研究部に機材の予約管理システムを導入。",
      en: "Led a team of three as PM for seven months and delivered an equipment reservation system to the AGU Broadcasting Club.",
    },
  },
  {
    title: "gomorishita.com",
    meta: "2026 · Next.js · Cloudflare Workers",
    summary: {
      ja: "このサイト。Next.js の静的書き出しを Cloudflare Workers で配信し、問い合わせフォームは Turnstile と Email Service で実装。",
      en: "This site. A Next.js static export served on Cloudflare Workers, with a contact form built on Turnstile and Email Service.",
    },
    link: "https://github.com/Go-Morishita/profile-site",
  },
];

const education: { title: T; degree: T; from: YM; to: YM; detail: T }[] = [
  {
    title: { ja: "青山学院大学大学院 理工学研究科 理工学専攻 知能情報コース", en: "Aoyama Gakuin University, Graduate School of Science and Engineering" },
    degree: { ja: "修士(工学)取得予定", en: "Master of Engineering (expected)" }, from: [2026, 4], to: [2028, 3],
    detail: { ja: "CG 研究室(Aoyama Graphics Group)で最適化とリアリスティックレンダリングを研究。", en: "CG Lab (Aoyama Graphics Group). Focus on optimization and realistic rendering." },
  },
  {
    title: { ja: "青山学院大学 理工学部 情報テクノロジー学科", en: "Aoyama Gakuin University, College of Science and Engineering" },
    degree: { ja: "学士(工学)", en: "Bachelor of Engineering, Integrated Information Technology" }, from: [2022, 4], to: [2026, 3],
    detail: { ja: "GPA 3.63/4.00。体育会水泳部(AGUST)、CG 研究室(Aoyama Graphics Group)。", en: "GPA 3.63/4.00. Swim Team (AGUST), CG Lab (Aoyama Graphics Group)." },
  },
];

const awards: { title: T; issuer: T; date: YM; detail: T }[] = [
  {
    title: { ja: "情報テクノロジー学科 卒業研究発表優秀賞", en: "Outstanding Graduation Research Presentation Award" }, date: [2026, 3],
    issuer: { ja: "青山学院大学 理工学部 情報テクノロジー学科", en: "Dept. of Integrated Information Technology, Aoyama Gakuin University" },
    detail: { ja: "卒業研究の発表で優秀賞を受賞。", en: "Awarded for an outstanding bachelor's thesis presentation." },
  },
  {
    title: { ja: "理工学研究科 特別給付奨学金", en: "Special Scholarship, Graduate School of Science and Engineering" }, date: [2025, 4],
    issuer: { ja: "青山学院大学大学院 理工学研究科", en: "Graduate School of Science and Engineering, Aoyama Gakuin University" },
    detail: { ja: "成績優秀者として授業料を全額免除。", en: "Full tuition exemption granted to top-performing students." },
  },
];

const certifications: { title: string; issuer: string; date: YM; expires?: YM; link: string }[] = [
  {
    title: "Agentic AI with LangChain and LangGraph", issuer: "IBM", date: [2026, 4],
    link: "https://www.coursera.org/account/accomplishments/verify/GI334PNT45GE",
  },
  {
    title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: [2025, 3], expires: [2028, 3],
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/4392ae80de6f418a81d5def9fec60df9",
  },
];

const skills: { label: T; items: string[] }[] = [
  { label: "AI / LLM", items: ["LangChain", "LangGraph", "RAG", "Agentic AI"] },
  { label: { ja: "アプリ開発", en: "Application Development" }, items: ["Next.js", "TypeScript", "Python", "Go"] },
  { label: { ja: "クラウド・インフラ", en: "Cloud & Infrastructure" }, items: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD", "Linux", "Data Center"] },
];

// mono: 単色のアイコンは文字色で塗る(CSS の mask)。LinkedIn と Zenn はブランド色のまま表示する
export const links = [
  { label: "GitHub", href: "https://github.com/Go-Morishita", icon: "/github-icon.svg", mono: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/go-morishita", icon: "/linkedin-icon.svg" },
  { label: "Zenn", href: "https://zenn.dev/go_morishita", icon: "/zenn-icon.svg" },
  { label: "CV", href: "https://www.notion.so/your-cv-link", icon: "/file.svg", mono: true },
];

const ui = {
  ja: {
    navExperience: "経歴", navProjects: "プロジェクト", navContact: "お問い合わせ",
    langGroup: "言語",
    role: "フルスタックエンジニア · 東京 / リモート",
    hello: "こんにちは!", name: "森下 剛です。",
    intro: [
      "クラウド(インフラ)を軸に、AI を活用した SaaS づくりを得意とするフルスタックエンジニアです。AWS 上のクラウドネイティブな設計と LLM を組み合わせ、RAG やエージェント型ワークフロー、小さなチームが速く動ける基盤を一貫して設計・開発しています。",
      "現在は楽天でインフラエンジニアのインターンとして、データセンターのアーキテクチャと Linux に携わっています。将来は国境を越えてインパクトのあるプロダクトをつくりたいと考えています。",
    ],
    caption: "これが僕です :)",
    experience: "経歴", projects: "プロジェクト", education: "学歴", awards: "受賞", certifications: "資格", skills: "スキル",
    contact: "お問い合わせ", contactLead: "お仕事のご相談やご質問など、お気軽にどうぞ。メールでお返事します。",
    now: "現在", verify: "認証を確認", more: "そのほかは GitHub へ", source: "ソースコード",
    disclaimer: "記載の社名・大学名・ロゴは各社・各大学の商標または登録商標です。提携や推薦の関係を示すものではありません。",
  },
  en: {
    navExperience: "Experience", navProjects: "Projects", navContact: "Contact",
    langGroup: "Language",
    role: "Full-stack engineer · Tokyo / Remote",
    hello: "Hello!!", name: "I'm Go Morishita.",
    intro: [
      "I'm a full-stack engineer with cloud (infrastructure) at the core, specialized in building AI-powered SaaS products. By combining LLMs with cloud-native architectures on AWS, I design and ship scalable services end-to-end — focusing on RAG, agentic workflows, and platforms that let small teams move fast.",
      "Currently at Rakuten as an infrastructure engineer intern, working on data center architecture and Linux. Looking ahead, I aspire to work globally and build products that make an impact across borders.",
    ],
    caption: "that's me :)",
    experience: "Experience", projects: "Projects", education: "Education", awards: "Awards", certifications: "Certifications", skills: "Skills",
    contact: "Get in touch", contactLead: "Questions, ideas, or opportunities — feel free to reach out. I'll reply by email.",
    now: "Now", verify: "Verify", more: "More on GitHub", source: "Source",
    disclaimer: "Company and university names and logos are trademarks of their respective owners. Their use does not imply affiliation or endorsement.",
  },
};

export function getContent(lang: Lang) {
  const ja = lang === "ja";
  const pick = (t: T) => (typeof t === "string" ? t : t[lang]);
  const ym = (d?: YM) => (!d ? (ja ? "現在" : "Present") : ja ? `${d[0]}年${d[1]}月` : `${MONTHS[d[1] - 1]} ${d[0]}`);
  return {
    ui: ui[lang],
    experience: experience.map((x) => ({
      ...x, org: pick(x.org), type: pick(x.type), summary: pick(x.summary), current: !x.to, period: `${ym(x.from)} – ${ym(x.to)}`,
    })),
    projects: projects.map((x) => ({ ...x, title: pick(x.title), meta: pick(x.meta), summary: pick(x.summary) })),
    education: education.map((x) => ({
      title: pick(x.title), degree: pick(x.degree), detail: pick(x.detail), period: `${ym(x.from)} – ${ym(x.to)}`,
    })),
    awards: awards.map((x) => ({ title: pick(x.title), issuer: pick(x.issuer), detail: pick(x.detail), date: ym(x.date) })),
    certifications: certifications.map((x) => ({
      ...x, date: x.expires ? (ja ? `${ym(x.date)}(${ym(x.expires)}まで有効)` : `${ym(x.date)} · Expires ${ym(x.expires)}`) : ym(x.date),
    })),
    skills: skills.map((x) => ({ label: pick(x.label), items: x.items })),
  };
}
