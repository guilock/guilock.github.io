"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, Target } from "lucide-react";
import { SITE_META, THM_BADGES, type ThmBadge } from "@/data/portfolio";

const GROUPS: Array<"Todas" | ThmBadge["group"]> = [
  "Todas",
  "Defesa e SOC",
  "Ofensiva e segurança web",
  "Fundamentos e prática",
  "Constância",
];

export default function BadgesSection() {
  const [selectedGroup, setSelectedGroup] = useState<
    "Todas" | ThmBadge["group"]
  >("Todas");

  const visibleBadges =
    selectedGroup === "Todas"
      ? THM_BADGES
      : THM_BADGES.filter((b) => b.group === selectedGroup);

  return (
    <section id="badges" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Credenciais verificáveis e conquistas reais
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Badges e Certificações
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Credencial oficial Cisco verificável no Credly e as 25 badges reais do
            perfil público no TryHackMe. Passe o mouse sobre qualquer badge para ver a
            descrição oficial.
          </p>
        </div>

        {/* Credencial Cisco + Próximas metas */}
        <div className="mb-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel flex flex-col items-center gap-6 rounded-2xl p-6 sm:flex-row"
          >
            <img
              src={SITE_META.credlyImageUrl}
              alt="Badge oficial Cisco Networking Basics"
              width={140}
              height={140}
              className="h-32 w-32 shrink-0 rounded-2xl object-contain sm:h-36 sm:w-36"
            />
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-strong)]">
                <Award className="h-3.5 w-3.5" />
                Credencial verificável · Credly
              </div>
              <h3 className="font-display mt-2.5 text-xl font-bold">
                Cisco Networking Basics
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Cisco Networking Academy · Concluído e aprovado em dez/2026.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
                <a
                  href={SITE_META.credlyBadgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white transition-all hover:brightness-110"
                >
                  Verificar no Credly
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={SITE_META.credlyProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  Perfil Credly
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.06 }}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                <Target className="h-4 w-4" />
                Em andamento
              </div>
              <h3 className="font-display mt-2 text-lg font-bold">
                Próximas metas técnicas
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
                <li className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
                  <span className="font-medium text-[var(--text)]">
                    SC-900 (Microsoft)
                  </span>
                  <p className="text-xs text-[var(--text-muted)]">
                    Fundamentos de segurança, conformidade e identidade
                  </p>
                </li>
                <li className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5">
                  <span className="font-medium text-[var(--text)]">
                    Graduação em Segurança da Informação (Gran)
                  </span>
                  <p className="text-xs text-[var(--text-muted)]">
                    EAD · 2026 — 2029
                  </p>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Grade de 25 badges reais do TryHackMe */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold">
                TryHackMe — 25 badges verificadas
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Perfil público:{" "}
                <a
                  href={SITE_META.tryhackmeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-strong)] underline-offset-2 hover:underline"
                >
                  tryhackme.com/p/ahorsewhithnoname
                </a>{" "}
                · 158 salas concluídas · Top 2%
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {GROUPS.map((group) => {
                const active = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setSelectedGroup(group)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[var(--accent)] text-white"
                        : "border border-[var(--border)] bg-[var(--bg-elevated)]/60 text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
            {visibleBadges.map((badge) => (
              <figure
                key={badge.name}
                tabIndex={0}
                data-tooltip={badge.tooltip}
                title={badge.tooltip}
                className="badge-tile group flex flex-col items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/65 p-3.5 text-center transition-all hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-strong)]"
              >
                <img
                  src={`/badges-thm/${badge.file}`}
                  alt={badge.name}
                  width={68}
                  height={68}
                  loading="lazy"
                  className="h-16 w-16 object-contain transition-transform duration-200 group-hover:scale-105"
                />
                <figcaption className="mt-2.5 text-xs font-medium leading-tight text-[var(--text)]">
                  {badge.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
