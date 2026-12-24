"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ExternalLink,
  FileSearch,
  Network,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_BRANCHES, type SkillBranch } from "@/data/portfolio";

interface SkillsRadarProps {
  onOpenPokelab: () => void;
}

interface RadarAxis {
  branchId: string;
  shortLabel: string;
  subLabel: string;
  level: number; // 0..1 visual polygon radius based on verified practice depth
}

// 6 pontas na roda (gráfico radar), cada uma mapeada a uma frente verificada
const RADAR_AXES: RadarAxis[] = [
  {
    branchId: "redes",
    shortLabel: "Redes",
    subLabel: "TCP/IP · Labs 04–07",
    level: 0.9,
  },
  {
    branchId: "seguranca",
    shortLabel: "Segurança & SOC",
    subLabel: "Phishing · Sigma · MITRE",
    level: 0.84,
  },
  {
    branchId: "ferramentas",
    shortLabel: "Ferramentas",
    subLabel: "Nmap · Burp · Metasploit",
    level: 0.92,
  },
  {
    branchId: "operacao",
    shortLabel: "Operação & APIs",
    subLabel: "Postman · Power BI · Logs",
    level: 0.88,
  },
  {
    branchId: "redes",
    shortLabel: "Diagnóstico",
    subLabel: "ARP · DHCP · Ping",
    level: 0.86,
  },
  {
    branchId: "ferramentas",
    shortLabel: "Linux & CLI",
    subLabel: "PrivEsc · 4 salas",
    level: 0.82,
  },
];

const BRANCH_ICONS: Record<string, React.ReactNode> = {
  redes: <Network className="h-4 w-4" />,
  seguranca: <ShieldCheck className="h-4 w-4" />,
  ferramentas: <Terminal className="h-4 w-4" />,
  operacao: <Wrench className="h-4 w-4" />,
};

const CX = 220;
const CY = 210;
const MAX_R = 132;
const RINGS = [0.25, 0.5, 0.75, 1];

function polarToCartesian(index: number, total: number, radius: number) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: CX + radius * Math.cos(angle),
    y: CY + radius * Math.sin(angle),
  };
}

export default function SkillsRadar({ onOpenPokelab }: SkillsRadarProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeAxis = RADAR_AXES[activeIndex];
  const activeBranch: SkillBranch =
    SKILL_BRANCHES.find((b) => b.id === activeAxis.branchId) ??
    SKILL_BRANCHES[0];

  const dataPoints = RADAR_AXES.map((axis, i) =>
    polarToCartesian(i, RADAR_AXES.length, MAX_R * axis.level)
  );
  const polygonPoints = dataPoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Radar interativo de competências
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Mapa de Skills
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Clique em qualquer ponta do gráfico radar ou selecione uma área para
            inspecionar as habilidades e abrir a evidência correspondente.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr]">
          {/* Gráfico Radar (roda com pontas) */}
          <div className="glass-panel flex flex-col items-center rounded-2xl p-4 sm:p-6">
            <svg
              viewBox="0 0 440 420"
              className="h-auto w-full max-w-[440px] select-none"
              role="img"
              aria-label="Gráfico radar interativo das habilidades técnicas de Guilherme Souza"
            >
              <defs>
                <radialGradient id="radarFill" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="rgba(56, 189, 248, 0.42)" />
                  <stop offset="100%" stopColor="rgba(37, 99, 235, 0.16)" />
                </radialGradient>
              </defs>

              {/* Anéis concêntricos da roda */}
              {RINGS.map((ratio) => {
                const r = MAX_R * ratio;
                const ringPoints = RADAR_AXES.map((_, i) =>
                  polarToCartesian(i, RADAR_AXES.length, r)
                )
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
                  .join(" ");
                return (
                  <polygon
                    key={ratio}
                    points={ringPoints}
                    fill="none"
                    stroke="var(--border)"
                    strokeWidth={ratio === 1 ? "1.35" : "1"}
                    strokeDasharray={ratio === 1 ? undefined : "3 4"}
                  />
                );
              })}

              {/* Raios (eixos da roda) */}
              {RADAR_AXES.map((axis, i) => {
                const outer = polarToCartesian(i, RADAR_AXES.length, MAX_R);
                const isSelected = i === activeIndex;
                return (
                  <line
                    key={`axis-${axis.shortLabel}`}
                    x1={CX}
                    y1={CY}
                    x2={outer.x}
                    y2={outer.y}
                    stroke={
                      isSelected ? "var(--accent-strong)" : "var(--border)"
                    }
                    strokeWidth={isSelected ? "1.8" : "1"}
                  />
                );
              })}

              {/* Polígono principal com pontas */}
              <motion.polygon
                points={polygonPoints}
                fill="url(#radarFill)"
                stroke="var(--accent-strong)"
                strokeWidth="2.2"
                strokeLinejoin="round"
                initial={{ opacity: 0, scale: 0.72 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              />

              {/* Pontos clicáveis nas pontas + rótulos */}
              {RADAR_AXES.map((axis, i) => {
                const pt = dataPoints[i];
                const labelPt = polarToCartesian(
                  i,
                  RADAR_AXES.length,
                  MAX_R + 36
                );
                const isSelected = i === activeIndex;
                const textAnchor =
                  Math.abs(labelPt.x - CX) < 12
                    ? "middle"
                    : labelPt.x > CX
                      ? "start"
                      : "end";

                return (
                  <g
                    key={axis.shortLabel}
                    onClick={() => setActiveIndex(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(i);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Selecionar ${axis.shortLabel}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={12}
                        fill="var(--accent-soft)"
                        stroke="var(--accent-strong)"
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 6.5 : 4.8}
                      fill={
                        isSelected ? "var(--cyan-node)" : "var(--accent-strong)"
                      }
                      stroke="var(--bg)"
                      strokeWidth="2"
                    />
                    <text
                      x={labelPt.x}
                      y={labelPt.y}
                      textAnchor={textAnchor}
                      dominantBaseline="middle"
                      fill={isSelected ? "var(--text)" : "var(--text-muted)"}
                      fontSize="12.5"
                      fontWeight={isSelected ? "700" : "500"}
                    >
                      {axis.shortLabel}
                    </text>
                    <text
                      x={labelPt.x}
                      y={labelPt.y + 15}
                      textAnchor={textAnchor}
                      dominantBaseline="middle"
                      fill="var(--text-subtle)"
                      fontSize="9.8"
                    >
                      {axis.subLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Botões rápidos das 4 áreas */}
            <div className="mt-2 flex flex-wrap justify-center gap-2">
              {SKILL_BRANCHES.map((branch) => {
                const selected = activeBranch.id === branch.id;
                const firstAxisIdx = RADAR_AXES.findIndex(
                  (a) => a.branchId === branch.id
                );
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() =>
                      setActiveIndex(firstAxisIdx >= 0 ? firstAxisIdx : 0)
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "bg-[var(--accent)] text-white"
                        : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                    }`}
                  >
                    {BRANCH_ICONS[branch.id]}
                    {branch.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Painel de detalhes e provas da frente selecionada */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranch.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                      {BRANCH_ICONS[activeBranch.id]}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {activeBranch.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        {activeBranch.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tech rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[11px] text-[var(--accent-strong)]">
                    {activeBranch.tag}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {activeBranch.leaves.map((leaf) => {
                    const row = (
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
                      <li key={leaf.name}>
                        {leaf.href ? (
                          <a
                            href={leaf.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex rounded-xl border border-[var(--border)]/60 bg-[var(--bg-elevated)]/70 px-3.5 py-2.5 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]"
                          >
                            {row}
                          </a>
                        ) : leaf.internalAction === "pokelab" ? (
                          <button
                            type="button"
                            onClick={onOpenPokelab}
                            className="flex w-full rounded-xl border border-[var(--border)]/60 bg-[var(--bg-elevated)]/70 px-3.5 py-2.5 text-left transition-all hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]"
                          >
                            {row}
                          </button>
                        ) : (
                          <div className="flex rounded-xl border border-[var(--border)]/50 bg-[var(--bg-elevated)]/55 px-3.5 py-2.5">
                            {row}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
