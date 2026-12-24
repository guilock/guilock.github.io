"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  FileSearch,
  Network,
  ShieldAlert,
  X,
} from "lucide-react";
import {
  CASE_STUDIES,
  POKELAB_REPORT,
  type CaseStudy,
} from "@/data/portfolio";

interface ProjectsSectionProps {
  pokelabOpen: boolean;
  onOpenPokelab: () => void;
  onClosePokelab: () => void;
}

const FILTERS: Array<"Todos" | "Segurança" | "Redes"> = [
  "Todos",
  "Segurança",
  "Redes",
];

export default function ProjectsSection({
  pokelabOpen,
  onOpenPokelab,
  onClosePokelab,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<
    "Todos" | "Segurança" | "Redes"
  >("Todos");
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (!pokelabOpen && !selectedCase) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClosePokelab();
        setSelectedCase(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pokelabOpen, selectedCase, onClosePokelab]);

  const filtered =
    activeFilter === "Todos"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeFilter);

  const openDetails = (item: CaseStudy) => {
    if (item.hasFullReport) {
      onOpenPokelab();
    } else {
      setSelectedCase(item);
    }
  };

  return (
    <section id="projetos" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              Casos e laboratórios documentados
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Projetos e Casos
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
              Visão enxuta para leitura rápida. Passe o mouse sobre um card para ver o
              resumo técnico ou clique para abrir o registro completo.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar projetos por área"
            className="inline-flex self-start rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-1 sm:self-auto"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? "bg-[var(--accent)] text-white shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item: CaseStudy, index: number) => {
              const isHovered = hoveredId === item.id;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.25, delay: index * 0.04 }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() =>
                    setHoveredId((prev) => (prev === item.id ? null : prev))
                  }
                  className={`glass-panel group relative flex flex-col justify-between rounded-2xl p-5 ${
                    item.id === "pokelab" ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-mono-tech rounded-md border border-[var(--border-strong)] bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-strong)]">
                        CASO {item.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
                        {item.category === "Segurança" ? (
                          <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent-strong)]" />
                        ) : (
                          <Network className="h-3.5 w-3.5 text-[var(--cyan-node)]" />
                        )}
                        {item.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.subtitle}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Preview técnico ao passar o mouse */}
                    <AnimatePresence initial={false}>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3.5 space-y-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)]/90 p-3 text-xs leading-relaxed text-[var(--text-muted)]">
                            <p>
                              <strong className="text-[var(--accent-strong)]">
                                O que aconteceu:{" "}
                              </strong>
                              {item.whatHappened}
                            </p>
                            <p>
                              <strong className="text-[var(--accent-strong)]">
                                Evidência:{" "}
                              </strong>
                              {item.evidence}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3.5">
                    <button
                      type="button"
                      onClick={() => openDetails(item)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition-all hover:brightness-110"
                    >
                      {item.hasFullReport ? (
                        <>
                          <FileSearch className="h-3.5 w-3.5" />
                          Ler relatório completo
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          Ver detalhes
                        </>
                      )}
                    </button>

                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      >
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal rápido para Labs 04-07 */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                    Caso {selectedCase.number} · {selectedCase.category}
                  </p>
                  <h3
                    id="case-modal-title"
                    className="font-display mt-1 text-xl font-bold sm:text-2xl"
                  >
                    {selectedCase.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {selectedCase.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCase(null)}
                  aria-label="Fechar detalhes"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-3">
                {[
                  { label: "Objetivo", value: selectedCase.objective },
                  { label: "O que aconteceu", value: selectedCase.whatHappened },
                  { label: "O que eu fiz", value: selectedCase.whatIDid },
                  { label: "Evidência", value: selectedCase.evidence },
                ].map((block) => (
                  <div
                    key={block.label}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
                  >
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                      {block.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                      {block.value}
                    </p>
                  </div>
                ))}
              </div>

              {selectedCase.href && (
                <div className="mt-5 flex justify-end border-t border-[var(--border)] pt-4">
                  <a
                    href={selectedCase.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-all hover:brightness-110"
                  >
                    {selectedCase.hrefLabel ?? "Abrir no GitHub"}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal do relatório completo POKELAB */}
      <AnimatePresence>
        {pokelabOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClosePokelab}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pokelab-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                    Estudo de caso 01 · Análise passiva de phishing
                  </p>
                  <h3
                    id="pokelab-modal-title"
                    className="font-display mt-1 text-2xl font-bold"
                  >
                    POKELAB — Funil de recrutamento enganoso
                  </h3>
                  <p className="font-mono-tech mt-1 text-xs text-[var(--text-muted)]">
                    Recebido em {POKELAB_REPORT.date} · {POKELAB_REPORT.analystAction}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClosePokelab}
                  aria-label="Fechar relatório"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-6 text-sm leading-relaxed text-[var(--text-muted)]">
                <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-4 text-[var(--text)]">
                  <p className="font-mono-tech mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                    Resumo técnico
                  </p>
                  <p>{POKELAB_REPORT.tldr}</p>
                </div>

                <div>
                  <h4 className="font-display mb-2.5 text-base font-semibold text-[var(--text)]">
                    1. Dados do espécime
                  </h4>
                  <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4">
                    {POKELAB_REPORT.specimen.map((row) => (
                      <div key={row.label} className="grid gap-1 sm:grid-cols-[150px_1fr]">
                        <span className="font-mono-tech text-xs font-semibold text-[var(--accent-strong)]">
                          {row.label}
                        </span>
                        <span className="break-words text-sm text-[var(--text)]">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-display mb-2.5 text-base font-semibold text-[var(--text)]">
                    2. Autenticação de e-mail (SPF, DKIM, DMARC)
                  </h4>
                  <div className="overflow-hidden rounded-xl border border-[var(--border)]">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-[var(--bg-card)] text-[var(--text)]">
                        <tr>
                          <th className="px-3.5 py-2.5 font-semibold">Controle</th>
                          <th className="px-3.5 py-2.5 font-semibold">Resultado</th>
                          <th className="px-3.5 py-2.5 font-semibold">Observação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border)]">
                        {POKELAB_REPORT.authChecks.map((row) => (
                          <tr key={row.check}>
                            <td className="font-mono-tech px-3.5 py-2.5 font-semibold text-[var(--text)]">
                              {row.check}
                            </td>
                            <td className="font-mono-tech px-3.5 py-2.5 text-emerald-400">
                              {row.result}
                            </td>
                            <td className="px-3.5 py-2.5">{row.note}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="font-display mb-2.5 text-base font-semibold text-[var(--text)]">
                    3. Reconhecimento passivo (DNS e CT)
                  </h4>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {POKELAB_REPORT.passiveRecon.map((item) => (
                      <div
                        key={item.domain}
                        className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4"
                      >
                        <p className="font-mono-tech text-xs font-semibold text-[var(--accent-strong)]">
                          {item.domain}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed sm:text-sm">
                          {item.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display mb-2 text-base font-semibold text-[var(--text)]">
                      4. Indicadores (IOCs desarmados)
                    </h4>
                    <ul className="space-y-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 font-mono-tech text-xs">
                      {POKELAB_REPORT.iocs.map((ioc) => (
                        <li key={ioc} className="break-all text-[var(--text)]">
                          • {ioc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display mb-2 text-base font-semibold text-[var(--text)]">
                      5. Mapeamento MITRE ATT&amp;CK
                    </h4>
                    <ul className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 text-xs sm:text-sm">
                      {POKELAB_REPORT.mitre.map((m) => (
                        <li key={m} className="font-medium text-[var(--text)]">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="font-display mb-2 text-base font-semibold text-[var(--text)]">
                    6. Procedimento seguro de detonação (se necessário)
                  </h4>
                  <ol className="list-decimal space-y-1.5 pl-5">
                    {POKELAB_REPORT.detonationChecklist.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h4 className="font-display mb-2 text-base font-semibold text-[var(--text)]">
                    7. Lições registradas
                  </h4>
                  <ul className="space-y-1.5">
                    {POKELAB_REPORT.lessons.map((lesson) => (
                      <li key={lesson} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-strong)]" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
