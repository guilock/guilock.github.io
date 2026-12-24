"use client";

import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Github,
  Mail,
  Network,
  ShieldAlert,
} from "lucide-react";
import {
  METRICS,
  SITE_META,
  TIMELINE,
  WHAT_I_DO,
} from "@/data/portfolio";
import Navbar from "./Navbar";
import NetworkGraphCanvas from "./NetworkGraphCanvas";
import SkillsRadar from "./SkillsRadar";
import ProjectsSection from "./ProjectsSection";
import BadgesSection from "./BadgesSection";

const WHAT_I_DO_ICONS: Record<string, React.ReactNode> = {
  redes: <Network className="h-5 w-5" />,
  noc: <Activity className="h-5 w-5" />,
  soc: <ShieldAlert className="h-5 w-5" />,
  logs: <FileText className="h-5 w-5" />,
};

const WHAT_I_DO_DETAILS: Record<
  string,
  {
    tools: string[];
    detail: string;
    targetSection: string;
    targetLabel: string;
    radarId: string;
  }
> = {
  redes: {
    tools: ["TCP/IP", "ARP", "DHCP", "Packet Tracer", "Ping"],
    detail:
      "Diagnóstico por camadas, endereçamento IP/subnetting e labs 04–07 publicados no GitHub.",
    targetSection: "#skills",
    targetLabel: "Ver no Mapa de Skills",
    radarId: "redes",
  },
  noc: {
    tools: ["Postman", "Excel", "Power BI", "SLAs", "Chamados"],
    detail:
      "Acompanhamento de integrações via API, leitura de indicadores operacionais e tratativa ponta a ponta.",
    targetSection: "#skills",
    targetLabel: "Ver prática operacional",
    radarId: "operacao",
  },
  soc: {
    tools: ["Phishing", "SPF/DKIM/DMARC", "MITRE ATT&CK", "TryHackMe SOC"],
    detail:
      "Triagem de alertas de nível 1, análise passiva de cabeçalhos/DNS e 5 badges no simulador SOC.",
    targetSection: "#projetos",
    targetLabel: "Ver caso POKELAB",
    radarId: "soc",
  },
  logs: {
    tools: ["Logs de sistema", "Sigma", "Wazuh", "Correlação"],
    detail:
      "Investigação de causa raiz em erros de integração no trabalho e estudo de detecção com Sigma/Wazuh.",
    targetSection: "#skills",
    targetLabel: "Ver SIEM & Detecção",
    radarId: "siem",
  },
};

export default function PortfolioApp() {
  const [pokelabOpen, setPokelabOpen] = useState(false);
  const [activeFront, setActiveFront] = useState<string | null>(null);
  const [selectedRadarDomain, setSelectedRadarDomain] = useState<
    string | undefined
  >(undefined);

  const openPokelab = () => {
    setPokelabOpen(true);
  };

  const handleFrontNavigate = (radarId: string, targetSection: string) => {
    setSelectedRadarDomain(radarId);
    const el = document.querySelector(targetSection);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="topo" className="min-h-screen">
        <Navbar />

        <main>
          {/* 1. HERO */}
          <section className="relative overflow-hidden border-b border-[var(--border)] pt-28 pb-20 sm:pt-36 sm:pb-24">
            <NetworkGraphCanvas />
            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="max-w-3xl"
              >
                <div className="font-mono-tech mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-strong)]">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Redes · NOC · SOC · Disponível para oportunidades
                </div>

                <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
                  {SITE_META.name}
                </h1>

                <p className="font-display headline-gradient mt-3 text-xl font-semibold sm:text-2xl">
                  {SITE_META.headline}
                </p>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                  {SITE_META.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projetos"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:brightness-110"
                  >
                    Ver projetos
                    <ArrowDownRight className="h-4 w-4" />
                  </a>

                  <a
                    href={SITE_META.cvUrl}
                    download="curriculo-guilherme.pdf"
                    className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text)]"
                  >
                    <Download className="h-4 w-4 text-[var(--accent-strong)]" />
                    Baixar CV
                  </a>
                </div>
              </motion.div>

              {/* Faixa de métricas verificadas */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="mt-14 grid grid-cols-2 gap-3.5 sm:grid-cols-4"
              >
                {METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="glass-panel rounded-2xl p-4 sm:p-5"
                  >
                    <p className="font-display text-2xl font-bold text-[var(--accent-strong)] sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[var(--text-muted)] sm:text-sm">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 2. O QUE EU FAÇO */}
          <section id="atuacao" className="scroll-mt-24 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="mb-10">
                <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Frentes técnicas · passe o mouse ou clique
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  O que eu faço
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {WHAT_I_DO.map((card, idx) => {
                  const extra = WHAT_I_DO_DETAILS[card.id];
                  const isExpanded = activeFront === card.id;
                  return (
                    <motion.div
                      key={card.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.28, delay: idx * 0.05 }}
                      onMouseEnter={() => setActiveFront(card.id)}
                      onMouseLeave={() =>
                        setActiveFront((prev) => (prev === card.id ? null : prev))
                      }
                      onClick={() =>
                        setActiveFront((prev) => (prev === card.id ? null : card.id))
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveFront((prev) =>
                            prev === card.id ? null : card.id
                          );
                        }
                      }}
                      aria-expanded={isExpanded}
                      className="glass-panel group cursor-pointer rounded-2xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)]"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent-strong)] transition-transform duration-200 group-hover:scale-105">
                        {WHAT_I_DO_ICONS[card.id]}
                      </span>
                      <h3 className="font-display mt-4 text-lg font-semibold">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                        {card.description}
                      </p>

                      <AnimatePresence initial={false}>
                        {isExpanded && extra && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 border-t border-[var(--border)] pt-3.5">
                              <div className="flex flex-wrap gap-1.5">
                                {extra.tools.map((t) => (
                                  <span
                                    key={t}
                                    className="font-mono-tech rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[10.5px] text-[var(--accent-strong)]"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                                {extra.detail}
                              </p>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleFrontNavigate(
                                    extra.radarId,
                                    extra.targetSection
                                  );
                                }}
                                className="font-mono-tech mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-strong)] hover:underline"
                              >
                                {extra.targetLabel}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. GRÁFICO RADAR DE SKILLS */}
          <SkillsRadar
            onOpenPokelab={openPokelab}
            selectedDomainId={selectedRadarDomain}
          />

          {/* 4. PROJETOS E CASOS */}
          <ProjectsSection
            pokelabOpen={pokelabOpen}
            onOpenPokelab={openPokelab}
            onClosePokelab={() => setPokelabOpen(false)}
          />

          {/* 5. BADGES E CERTIFICAÇÕES */}
          <BadgesSection />

          {/* 6. TRAJETÓRIA */}
          <section id="trajetoria" className="scroll-mt-24 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="mb-10">
                <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Linha do tempo
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                  Trajetória
                </h2>
              </div>

              <div className="relative space-y-5 pl-6 before:absolute before:bottom-3 before:left-2 before:top-3 before:w-[2px] before:bg-[var(--border-strong)]">
                {TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    className="glass-panel relative rounded-2xl p-5 sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-[var(--accent-strong)]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold text-[var(--accent-strong)]">
                        {item.period}
                      </span>
                      <span className="font-mono-tech rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                        {item.status}
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. ESTUDOS (QUARTZ) */}
          <section id="estudos" className="scroll-mt-24 py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <motion.a
                href={SITE_META.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                className="glass-panel group flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                    <BookOpen className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                      Blog de estudos · guilock.github.io/estudos
                    </p>
                    <h2 className="font-display mt-1 text-2xl font-bold">
                      Notas, resumos e roteiros de estudo
                    </h2>
                    <p className="mt-1.5 max-w-xl text-sm text-[var(--text-muted)]">
                      Anotações públicas sobre Cisco Networking Basics, TryHackMe,
                      Sigma e Wazuh, e disciplinas da graduação em Segurança da
                      Informação.
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-transform group-hover:translate-x-0.5 sm:self-center">
                  Abrir blog de estudos
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </motion.a>
            </div>
          </section>

          {/* 8. CONTATO */}
          <section id="contato" className="scroll-mt-24 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <div className="glass-panel rounded-2xl p-6 sm:p-10">
                <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                  Contato direto
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight">
                  Vamos conversar
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
                  Aberto a oportunidades em Redes, NOC e SOC Júnior. Acesso direto aos
                  repositórios, e-mail profissional e currículo em PDF.
                </p>

                <div className="mt-6 flex flex-wrap gap-3.5">
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                  >
                    <Mail className="h-4 w-4" />
                    {SITE_META.email}
                  </a>

                  <a
                    href={SITE_META.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text)]"
                  >
                    <Github className="h-4 w-4 text-[var(--accent-strong)]" />
                    github.com/Guilock
                  </a>

                  <a
                    href={SITE_META.cvUrl}
                    download="curriculo-guilherme.pdf"
                    className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[var(--text)]"
                  >
                    <Download className="h-4 w-4 text-[var(--accent-strong)]" />
                    Baixar CV (PDF)
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-[var(--border)] py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[var(--text-subtle)] sm:flex-row sm:px-6">
            <p>
              © {new Date().getFullYear()} {SITE_META.name}.
            </p>
            <p className="font-mono-tech">
              Redes · NOC · SOC · Publicado via GitHub Pages
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
