"use client";

import {
  CONTACT_LINKS,
  EXPERIENCES,
  HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/lib/portfolio-data";
import Constellation from "./Constellation";
import Petals from "./Petals";
import Reveal from "./Reveal";
import { Sakura } from "./Sakura";

const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

const SWATCHES = [
  { name: "Back-end", hex: "E8E4E7", note: "Node, PHP, Java, Python" },
  { name: "Front-end", hex: "D3C7CB", note: "interfaces com carinho" },
  { name: "Design", hex: "BBABAE", note: "Figma & UI/UX" },
  { name: "IA", hex: "9A8A89", note: "LLMs, RAG & agentes" },
  { name: "Detalhes", hex: "5C534A", note: "o que me move", dark: true },
];

const CONTACT_LABEL = { email: "E-mail", github: "GitHub", linkedin: "LinkedIn" } as const;

const enter = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Portfolio({ ready }: { ready: boolean }) {
  const year = new Date().getFullYear();

  return (
    <div className={`pg-page ${ready ? "is-ready" : ""}`}>
      <div className="pg-glow" aria-hidden />
      <Petals />

      <header className="pg-nav">
        <a href="#inicio" className="pg-nav__brand font-serif">
          <Sakura className="h-6 w-6" />
          Evelyn
        </a>
        <nav aria-label="Seções">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href} className={item.href === "#contato" ? "" : "hidden md:block"}>
                <a href={item.href} className="pg-nav__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="inicio" className="pg-section pg-hero">
          <div className="pg-hero__text">
            <p className="pg-eyebrow pg-enter" style={enter(0)}>
              Portfólio
            </p>
            <h1 className="pg-hero__title font-serif">
              <span className="pg-enter" style={enter(1)}>
                Evelyn
              </span>
              <span className="pg-enter italic" style={enter(2)}>
                Melo<span className="pg-hero__dot">.</span>
              </span>
            </h1>
            <p className="pg-hero__role pg-enter" style={enter(3)}>
              {PROFILE.role} · {PROFILE.location}
            </p>
            <p className="pg-hero__bio pg-enter" style={enter(4)}>
              {PROFILE.bio}
            </p>
            <div className="pg-hero__cta pg-enter" style={enter(5)}>
              <a href="#experiencia" className="pg-btn pg-btn--solid">
                Ver experiência
              </a>
              <a href="#contato" className="pg-btn pg-btn--ghost">
                Fale comigo
              </a>
            </div>
          </div>

          <ul className="pg-swatches" aria-label="Minhas áreas">
            {SWATCHES.map((s, i) => (
              <li
                key={s.name}
                className={`pg-swatch pg-enter ${s.dark ? "is-dark" : ""}`}
                style={{ background: `#${s.hex}`, ...enter(i + 3) }}
              >
                <p className="pg-swatch__name font-serif">{s.name}</p>
                <div className="pg-swatch__meta">
                  <span>
                    <small>HEX</small>
                    {s.hex}
                  </span>
                  <span>
                    <small>SOBRE</small>
                    {s.note}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <a href="#sobre" className="pg-scroll pg-enter" style={enter(8)}>
            <span>role</span>
            <i aria-hidden />
          </a>
        </section>

        <section id="sobre" className="pg-section">
          <Reveal>
            <p className="pg-eyebrow">01 — Sobre mim</p>
            <h2 className="pg-h2 font-serif">
              Transformo ideias em <em>interfaces</em> simples, bonitas e funcionais.
            </h2>
          </Reveal>
          <div className="mt-12">
            <Constellation />
          </div>
        </section>

        <section id="habilidades" className="pg-section">
          <Reveal>
            <p className="pg-eyebrow">02 — Habilidades</p>
            <h2 className="pg-h2 font-serif">
              Minha <em>paleta</em> de ferramentas.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {SKILL_GROUPS.map((group, gi) => (
              <Reveal key={group.category} delay={gi * 100} as="article" className="pg-card">
                <h3 className="pg-card__title font-serif">{group.category}</h3>
                <ul className="mt-4 space-y-4">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="font-semibold">{item.name}</span>
                        <span className="pg-meter__value">{item.level}%</span>
                      </div>
                      <div className="pg-meter" aria-hidden>
                        <span style={{ "--level": item.level / 100 } as React.CSSProperties} />
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experiencia" className="pg-section">
          <Reveal>
            <p className="pg-eyebrow">03 — Experiência</p>
            <h2 className="pg-h2 font-serif">
              Resultados que <em>contam</em> a história.
            </h2>
          </Reveal>

          <ul className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.value} as="li" delay={i * 90} className="pg-stat">
                <span className="pg-stat__value font-serif">{h.value}</span>
                <span className="pg-stat__label">{h.label}</span>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 space-y-16">
            {EXPERIENCES.map((exp) => (
              <article key={exp.company} className="pg-job">
                <Reveal className="pg-job__head">
                  <p className="pg-job__period">{exp.period}</p>
                  <h3 className="pg-job__company font-serif">{exp.company}</h3>
                  <p className="pg-job__role">{exp.role}</p>
                  {exp.note && <p className="pg-job__note">{exp.note}</p>}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <li key={tech} className="pg-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <ul className="pg-job__projects">
                  {exp.projects.map((project, i) => (
                    <Reveal key={project.name} as="li" delay={i * 90} className="pg-card pg-impact">
                      <div className="pg-impact__metric">
                        <span className="font-serif">{project.metric}</span>
                        <small>{project.metricLabel}</small>
                      </div>
                      <div>
                        <h4 className="pg-impact__name font-serif">{project.name}</h4>
                        <p className="pg-impact__summary">{project.summary}</p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projetos" className="pg-section">
          <Reveal>
            <p className="pg-eyebrow">04 — Projetos</p>
            <h2 className="pg-h2 font-serif">
              Coisas que <em>floresceram</em> por aqui.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {PROJECTS.map((project, i) => {
              const soon = project.link === "#";
              const inner = (
                <>
                  <span className="pg-project__num font-serif">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="pg-card__title font-serif">{project.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className="pg-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <p className="pg-project__desc">{project.description}</p>
                  <span className="pg-project__link">{soon ? "Em breve" : "Ver projeto →"}</span>
                </>
              );
              return (
                <Reveal key={project.slug} as="li" delay={i * 120}>
                  {soon ? (
                    <div className="pg-card pg-project is-soon">{inner}</div>
                  ) : (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="pg-card pg-project">
                      {inner}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </ol>
        </section>

        <section id="contato" className="pg-section pg-contact">
          <Reveal>
            <p className="pg-eyebrow">05 — Contato</p>
            <h2 className="pg-contact__title font-serif">
              Vamos criar algo <em>bonito</em> juntos?
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-3 sm:grid-cols-3">
            {CONTACT_LINKS.map((link, i) => (
              <Reveal key={link.kind} as="li" delay={i * 100}>
                <a
                  href={link.href}
                  {...(link.kind === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="pg-contact__link"
                >
                  <small>{CONTACT_LABEL[link.kind]}</small>
                  <span>{link.label}</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </section>
      </main>

      <footer className="pg-footer">
        <Sakura className="h-5 w-5 opacity-80" />
        <span>
          Feito com carinho por {PROFILE.name} · {year}
        </span>
      </footer>
    </div>
  );
}
