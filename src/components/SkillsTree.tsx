"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  FileSearch,
  GitBranch,
  Network,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_BRANCHES, type SkillBranch } from "@/data/portfolio";

interface SkillsTreeProps {
  onOpenPokelab: () => void;
}

const BRANCH_ICONS: Record<string, React.ReactNode> = {
  redes: <Network className="h-5 w-5" />,
  seguranca: <ShieldCheck className="h-5 w-5" />,
  ferramentas: <Terminal className="h-5 w-5" />,
  operacao: <Wrench className="h-5 w-5" />,
};

export default function SkillsTree({ onOpenPokelab }: SkillsTreeProps) {
  const [openIds, setOpenIds] = useState<string[]>(["redes", "seguranca"]);

  const toggleBranch = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpen = openIds.length === SKILL_BRANCHES.length;
  const toggleAll = () => {
    setOpenIds(allOpen ? [] : SKILL_BRANCHES.map((b) => b.id));
  };

  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
              Mapa interativo de competências
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Árvore de Skills
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
              Clique em cada ramo para expandir as sub-habilidades e acessar a evidência
              correspondente no blog de estudos, no GitHub ou neste portfólio.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="font-mono-tech self-start rounded-lg border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)] sm:self-auto"
          >
            {allOpen ? "Recolher todos os ramos" : "Expandir todos os ramos"}
          </button>
        </div>

        {/* Nó raiz + conectores SVG no desktop */}
        <div className="flex flex-col items-center">
          <div className="glass-panel inline-flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-[var(--shadow-glow)]">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
              <GitBranch className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold">
                Guilherme Souza · Base Técnica
              </p>
              <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                Redes · NOC · SOC · Operação (23 habilidades mapeadas)
              </p>
            </div>
          </div>

          {/* Linhas de ramificação SVG (desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 56"
            className="hidden h-14 w-full max-w-4xl md:block"
            fill="none"
          >
            <path
              d="M400 0 V24 M110 24 H690 M110 24 V56 M303 24 V56 M497 24 V56 M690 24 V56"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="400" cy="24" r="3.5" fill="var(--accent-strong)" />
            <circle cx="110" cy="52" r="3" fill="var(--accent)" />
            <circle cx="303" cy="52" r="3" fill="var(--accent)" />
            <circle cx="497" cy="52" r="3" fill="var(--accent)" />
            <circle cx="690" cy="52" r="3" fill="var(--accent)" />
          </svg>

          {/* Conector vertical simples no mobile */}
          <div
            aria-hidden="true"
            className="h-6 w-[1.5px] bg-[var(--border-strong)] md:hidden"
          />
        </div>

        {/* Ramos clicáveis */}
        <div className="grid gap-4 md:grid-cols-2">
          {SKILL_BRANCHES.map((branch: SkillBranch) => {
            const isOpen = openIds.includes(branch.id);
            return (
              <motion.div
                key={branch.id}
                layout
                className="glass-panel overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => toggleBranch(branch.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[var(--accent-soft)]/50"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                      {BRANCH_ICONS[branch.id]}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display text-lg font-semibold">
                          {branch.title}
                        </h3>
                        <span className="font-mono-tech rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] text-[var(--accent-strong)]">
                          {branch.tag}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {branch.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[var(--accent-strong)]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[var(--border)] px-5 pb-5 pt-4">
                        <ul className="relative space-y-2.5 pl-4 before:absolute before:bottom-2 before:left-1.5 before:top-2 before:w-[1.5px] before:bg-[var(--border-strong)]">
                          {branch.leaves.map((leaf) => {
                            const content = (
                              <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                                <span className="text-sm font-medium text-[var(--text)]">
                                  {leaf.name}
                                </span>
                                <span className="font-mono-tech inline-flex items-center gap-1 text-[11px] text-[var(--accent-strong)]">
                                  {leaf.proofLabel}
                                  {leaf.href && (
                                    <ExternalLink className="h-3 w-3 shrink-0" />
                                  )}
                                  {leaf.internalAction === "pokelab" && (
                                    <FileSearch className="h-3 w-3 shrink-0" />
                                  )}
                                </span>
                              </div>
                            );

                            return (
                              <li
                                key={leaf.name}
                                className="relative before:absolute before:-left-[10px] before:top-1/2 before:h-[1.5px] before:w-2.5 before:bg-[var(--border-strong)]"
                              >
                                {leaf.href ? (
                                  <a
                                    href={leaf.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex rounded-xl border border-transparent bg-[var(--bg-elevated)]/70 px-3.5 py-2.5 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]"
                                  >
                                    {content}
                                  </a>
                                ) : leaf.internalAction === "pokelab" ? (
                                  <button
                                    type="button"
                                    onClick={onOpenPokelab}
                                    className="flex w-full rounded-xl border border-transparent bg-[var(--bg-elevated)]/70 px-3.5 py-2.5 text-left transition-all hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]"
                                  >
                                    {content}
                                  </button>
                                ) : (
                                  <div className="flex rounded-xl border border-transparent bg-[var(--bg-elevated)]/55 px-3.5 py-2.5">
                                    {content}
                                  </div>
                                )}
                              </li>
                            );
                          })}
                        </ul>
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
  );
}
