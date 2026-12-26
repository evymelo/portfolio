export const PROFILE = {
  name: "Evelyn Melo",
  role: "Software / AI Engineer",
  bio: "Olá! Sou uma pessoa apaixonada por criar experiências digitais com carinho e atenção aos detalhes. Gosto de transformar ideias em interfaces simples, bonitas e funcionais.",
  location: "Garanhuns, Pernambuco",
  education: "ADS - IFPE, Garanhuns",
  focus: "Software / AI Engineer",
};

export interface SkillGroup {
  category: string;
  items: { name: string; level: number }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Back-end",
    items: [
      { name: "Node.js", level: 90 },
      { name: "PHP", level: 85 },
      { name: "Java", level: 70 },
      { name: "Python", level: 75 },
    ],
  },
  {
    category: "Front-end",
    items: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 75 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    category: "Design",
    items: [
      { name: "Figma", level: 95 },
      { name: "UI / UX", level: 85 },
    ],
  },
  {
    category: "IA",
    items: [
      { name: "LLMs", level: 80 },
      { name: "RAG", level: 70 },
      { name: "MCP", level: 70 },
      { name: "Agentes de IA", level: 80 },
    ],
  },
];

export interface ExperienceProject {
  name: string;
  metric: string;
  metricLabel: string;
  summary: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  note?: string;
  projects: ExperienceProject[];
  stack: string[];
}

export const HIGHLIGHTS = [
  { value: "5M+", label: "registros por relatório, com RAM estável em ~50 MB" },
  { value: "98,6%", label: "menos latência em consultas SQL críticas" },
  { value: "~80%", label: "menos tempo na resolução de incidentes críticos" },
  { value: "+75%", label: "nos indicadores da plataforma de atendimento" },
];

export const EXPERIENCES: Experience[] = [
  {
    company: "Show Tecnologia",
    role: "Full Stack Software Engineer",
    period: "Mar 2025 — Presente",
    projects: [
      {
        name: "Relatório de Alertas Veiculares",
        metric: "5M+",
        metricLabel: "registros",
        summary:
          "Nova arquitetura de streaming em Node.js e TypeScript que acabou com os estouros de memória, com exportação em CSV Gzip ~85% menor e upload ao S3.",
      },
      {
        name: "Otimização de Consultas no Banco",
        metric: "90s → 1,3s",
        metricLabel: "em SQL críticas",
        summary:
          "Análise e otimização das consultas SQL mais pesadas da plataforma, com 98,6% menos latência e o fim dos gargalos em produção.",
      },
      {
        name: "Plataforma de Atendimento",
        metric: "+75%",
        metricLabel: "nos indicadores",
        summary:
          "Da reformulação UX/UI no Figma a otimizações de desempenho, com chatbots de triagem e encerramento automático de atendimentos.",
      },
      {
        name: "Sustentação",
        metric: "~80%",
        metricLabel: "menos tempo",
        summary:
          "Atuação orientada a SLA na resolução de incidentes críticos em produção, mantendo a plataforma estável e performática.",
      },
    ],
    stack: ["Node.js", "TypeScript", "Java", "Python", "PHP", "AWS", "LLMs", "RAG", "MCP"],
  },
  {
    company: "Connecta",
    role: "Front End Software Engineer",
    period: "Ago — Dez 2025",
    note: "Alocada pela Show Tecnologia",
    projects: [
      {
        name: "ConnectaPet",
        metric: "< 1h",
        metricLabel: "para achar um pet",
        summary:
          "Rastreamento em tempo real por coleiras inteligentes, com cercas virtuais desenhadas no Google Maps e alertas no celular.",
      },
      {
        name: "ConnectaInfo",
        metric: "1 CPF",
        metricLabel: "várias bases",
        summary:
          "Consulta de motoristas que cruza bases externas numa visão unificada para RH e transporte, com pagamentos integrados via Credify.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Maps API"],
  },
];

export interface Project {
  slug: string;
  title: string;
  tags: string[];
  description: string;
  link: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "bikcraft",
    title: "Bikcraft",
    tags: ["HTML/CSS", "JavaScript"],
    description: "Concluído.",
    link: "https://bikcraft-bicicletas-eletricas.vercel.app/",
  },
  {
    slug: "lune",
    title: "Lune",
    tags: ["UI Design", "Figma"],
    description: "Concluído.",
    link: "https://www.figma.com/design/UcQu23QxMeOFX2xY9Fb5ZW/Lune?node-id=0-1&t=7EEKeSforwsYEUMX-1",
  },
  {
    slug: "projeto-3",
    title: "Nome do Projeto 3",
    tags: ["Node.js", "React"],
    description: "Em andamento.",
    link: "#",
  },
];

export interface ContactLink {
  kind: "email" | "github" | "linkedin";
  label: string;
  href: string;
}

export const CONTACT_LINKS: ContactLink[] = [
  { kind: "email", label: "evyszf@gmail.com", href: "mailto:evyszf@gmail.com" },
  { kind: "github", label: "github.com/evymelo", href: "https://github.com/evymelo" },
  {
    kind: "linkedin",
    label: "linkedin.com/in/evelyn",
    href: "https://www.linkedin.com/in/evelyn-m-430880275/",
  },
];
