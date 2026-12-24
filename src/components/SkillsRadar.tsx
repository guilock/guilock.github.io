"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cloud,
  Compass,
  ExternalLink,
  FileSearch,
  Network,
  Radar,
  ShieldCheck,
  Terminal,
  Wrench,
} from "lucide-react";

interface SkillsRadarProps {
  onOpenPokelab: () => void;
  selectedDomainId?: string;
}

interface ProofItem {
  name: string;
  proofLabel: string;
  href?: string;
  internalAction?: "pokelab";
}

interface RadarDomain {
  id: string;
  shortLabel: string;
  title: string;
  stageLabel: string;
  level: number; // 0..1 relativo ao nível especialista (1.0)
  summary: string;
  practiced: ProofItem[];
  studying: string[];
}

const RADAR_DOMAINS: RadarDomain[] = [
  {
    id: "redes",
    shortLabel: "Redes & Infra",
    title: "Redes e Infraestrutura",
    stageLabel: "Base prática sólida",
    level: 0.56,
    summary:
      "Fundamentos de redes concluídos com prática em Packet Tracer e diagnóstico por camadas.",
    practiced: [
      {
        name: "TCP/IP e modelos OSI",
        proofLabel: "Página Cisco no blog",
        href: "https://guilock.github.io/estudos/cisco-networking-basics",
      },
      {
        name: "ARP, subnetting e rede roteada (Lab 04)",
        proofLabel: "GitHub · network-labs",
        href: "https://github.com/Guilock/network-labs/tree/main/04-fluxo-de-trafego-rede-roteada",
      },
      {
        name: "Montagem de LAN, DHCP e IP fixo (Lab 05)",
        proofLabel: "GitHub · network-labs",
        href: "https://github.com/Guilock/network-labs/tree/main/05-criar-uma-lan",
      },
      {
        name: "Serviços FTP, Telnet/SSH e diagnóstico com ping (Labs 06–07)",
        proofLabel: "GitHub · network-labs",
        href: "https://github.com/Guilock/network-labs",
      },
    ],
    studying: [
      "VLANs avançadas, trunking e STP em ambientes maiores",
      "Roteamento dinâmico (OSPF) e monitoramento SNMP/Zabbix",
      "Aprofundamento rumo a certificações de redes (CCNA)",
    ],
  },
  {
    id: "operacao",
    shortLabel: "Operação & APIs",
    title: "Operação, APIs e Logs",
    stageLabel: "Uso diário em produção",
    level: 0.62,
    summary:
      "Frente com maior prática em ambiente real de trabalho desde mar/2025.",
    practiced: [
      {
        name: "Validação de integrações via API (Postman)",
        proofLabel: "Rotina diária em produção",
      },
      {
        name: "Análise de logs e investigação de falhas",
        proofLabel: "Rotina diária em produção",
      },
      {
        name: "Relatórios e indicadores (Excel e Power BI)",
        proofLabel: "Rotina diária em produção",
      },
      {
        name: "Atendimento a clientes e gestão de chamados",
        proofLabel: "Rotina diária em produção",
      },
    ],
    studying: [
      "Automação de rotinas operacionais com scripts (Python/Bash)",
      "Monitoramento ativo de SLAs e dashboards de disponibilidade",
    ],
  },
  {
    id: "ferramentas",
    shortLabel: "Ofensiva & Labs",
    title: "Segurança Ofensiva, Labs e Linux",
    stageLabel: "Prática guiada (158 salas)",
    level: 0.54,
    summary:
      "Prática contínua em máquinas virtuais no TryHackMe (Jr Penetration Tester em 71%).",
    practiced: [
      {
        name: "Nmap (5 salas) e Wireshark",
        proofLabel: "Página TryHackMe no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Burp Suite (3 salas), Gobuster, ffuf e SQLMap",
        proofLabel: "Página TryHackMe no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Metasploit (3 salas), Hydra e John the Ripper",
        proofLabel: "Página TryHackMe no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Linux e escalação de privilégios (4 salas)",
        proofLabel: "Página TryHackMe no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
    ],
    studying: [
      "Concluir os 29% restantes da trilha Jr Penetration Tester",
      "Análise avançada de capturas PCAP e hardening de servidores Linux",
    ],
  },
  {
    id: "soc",
    shortLabel: "Defesa & SOC",
    title: "Defesa, Triagem SOC e Phishing",
    stageLabel: "Em desenvolvimento",
    level: 0.36,
    summary:
      "Primeiros cenários concluídos no simulador de SOC (trilha em 11%) e análise real de phishing.",
    practiced: [
      {
        name: "Análise passiva de phishing (SPF/DKIM/DMARC e DNS)",
        proofLabel: "Caso POKELAB (abrir)",
        internalAction: "pokelab",
      },
      {
        name: "Mapeamento MITRE ATT&CK (T1566 e T1656)",
        proofLabel: "Caso POKELAB (abrir)",
        internalAction: "pokelab",
      },
      {
        name: "SOC L1 Alert Triage e 5 badges do simulador SOC",
        proofLabel: "TryHackMe · perfil público",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
    ],
    studying: [
      "Avançar a trilha SOC Level 1 (análise de endpoints e memória)",
      "Investigação de incidentes em múltiplas fontes de log",
      "Playbooks de contenção, erradicação e resposta a incidentes",
    ],
  },
  {
    id: "siem",
    shortLabel: "SIEM & Detecção",
    title: "SIEM, Wazuh e Regras Sigma",
    stageLabel: "Início / conceitual",
    level: 0.26,
    summary:
      "Conceitos estruturados no blog de estudos; foco dos próximos laboratórios práticos.",
    practiced: [
      {
        name: "Conceitos de SIEM, Wazuh e estrutura de regras Sigma",
        proofLabel: "Página Sigma e Wazuh no blog",
        href: "https://guilock.github.io/estudos/sigma-e-wazuh",
      },
    ],
    studying: [
      "Subir laboratório próprio com Wazuh coletando logs Linux/Windows",
      "Escrever e validar primeiras regras de detecção em Sigma",
      "Correlação de eventos e redução de falsos positivos",
    ],
  },
  {
    id: "cloud",
    shortLabel: "Cloud, IAM & GRC",
    title: "Cloud, Identidade e Governança (GRC)",
    stageLabel: "Meta de estudo",
    level: 0.22,
    summary:
      "Frente em formação pela graduação em Segurança da Informação e preparação para SC-900.",
    practiced: [
      {
        name: "Graduação em Segurança da Informação (EAD · 2026–2029)",
        proofLabel: "Roteiros da Gran no blog",
        href: "https://guilock.github.io/estudos/",
      },
    ],
    studying: [
      "Certificação Microsoft SC-900 (segurança, conformidade e identidade)",
      "Fundamentos de Active Directory, Entra ID e controle de acesso",
      "Conceitos de segurança em nuvem e frameworks (ISO 27001 / NIST)",
    ],
  },
];

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  redes: <Network className="h-4 w-4" />,
  operacao: <Wrench className="h-4 w-4" />,
  ferramentas: <Terminal className="h-4 w-4" />,
  soc: <ShieldCheck className="h-4 w-4" />,
  siem: <Radar className="h-4 w-4" />,
  cloud: <Cloud className="h-4 w-4" />,
};

const CX = 280;
const CY = 215;
const MAX_R = 122;
const RINGS = [
  { ratio: 0.25, label: "Início" },
  { ratio: 0.5, label: "Base" },
  { ratio: 0.75, label: "Pleno" },
  { ratio: 1, label: "Especialista" },
];

function polarToCartesian(index: number, total: number, radius: number) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: CX + radius * Math.cos(angle),
    y: CY + radius * Math.sin(angle),
  };
}

export default function SkillsRadar({
  onOpenPokelab,
  selectedDomainId,
}: SkillsRadarProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    if (!selectedDomainId) return;
    const idx = RADAR_DOMAINS.findIndex((d) => d.id === selectedDomainId);
    if (idx >= 0) setActiveIndex(idx);
  }, [selectedDomainId]);

  const activeDomain = RADAR_DOMAINS[activeIndex] ?? RADAR_DOMAINS[0];

  const dataPoints = RADAR_DOMAINS.map((domain, i) =>
    polarToCartesian(i, RADAR_DOMAINS.length, MAX_R * domain.level)
  );
  const polygonPoints = dataPoints
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono-tech mb-2 text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            Mapa realista · Segurança da Informação
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Mapa de Skills
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)] sm:text-base">
            Retrato honesto da minha evolução frente aos principais pilares de Segurança
            da Informação, Redes, NOC e SOC: a área preenchida mostra o que já pratiquei
            com evidência e o espaço externo representa o caminho de especialização.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_1fr]">
          {/* Gráfico Radar (roda com 6 pontas) */}
          <div className="glass-panel flex flex-col items-center rounded-2xl p-4 sm:p-6">
            <svg
              viewBox="0 0 560 430"
              className="h-auto w-full max-w-[540px] select-none"
              role="img"
              aria-label="Gráfico radar de habilidades técnicas comparando nível atual com metas de especialização em NOC e SOC"
            >
              <defs>
                <radialGradient id="radarFill" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="rgba(56, 189, 248, 0.42)" />
                  <stop offset="100%" stopColor="rgba(37, 99, 235, 0.16)" />
                </radialGradient>
              </defs>

              {/* Anéis concêntricos da roda */}
              {RINGS.map((ring) => {
                const r = MAX_R * ring.ratio;
                const ringPoints = RADAR_DOMAINS.map((_, i) =>
                  polarToCartesian(i, RADAR_DOMAINS.length, r)
                )
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
                  .join(" ");
                return (
                  <g key={ring.label}>
                    <polygon
                      points={ringPoints}
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth={ring.ratio === 1 ? "1.3" : "1"}
                      strokeDasharray={ring.ratio === 1 ? undefined : "3 4"}
                    />
                    <text
                      x={CX + 5}
                      y={CY - r + 11}
                      fill="var(--text-subtle)"
                      fontSize="9"
                    >
                      {ring.label}
                    </text>
                  </g>
                );
              })}

              {/* Raios (eixos da roda) */}
              {RADAR_DOMAINS.map((domain, i) => {
                const outer = polarToCartesian(i, RADAR_DOMAINS.length, MAX_R);
                const isSelected = i === activeIndex;
                return (
                  <line
                    key={`axis-${domain.id}`}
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

              {/* Polígono do nível atual */}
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
              {RADAR_DOMAINS.map((domain, i) => {
                const pt = dataPoints[i];
                const labelPt = polarToCartesian(
                  i,
                  RADAR_DOMAINS.length,
                  MAX_R + 28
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
                    key={domain.id}
                    onClick={() => setActiveIndex(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIndex(i);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Selecionar ${domain.shortLabel}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={11}
                        fill="var(--accent-soft)"
                        stroke="var(--accent-strong)"
                        strokeWidth="1.2"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 6 : 4.5}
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
                      {domain.shortLabel}
                    </text>
                    <text
                      x={labelPt.x}
                      y={labelPt.y + 15}
                      textAnchor={textAnchor}
                      dominantBaseline="middle"
                      fill="var(--text-subtle)"
                      fontSize="9.8"
                    >
                      {domain.stageLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Botões rápidos dos 6 eixos */}
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {RADAR_DOMAINS.map((domain, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      selected
                        ? "bg-[var(--accent)] text-white"
                        : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                    }`}
                  >
                    {DOMAIN_ICONS[domain.id]}
                    {domain.shortLabel}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-center text-[11px] text-[var(--text-subtle)]">
              Escala de referência: anel externo = nível especialista · área azul =
              prática atual verificada.
            </p>
          </div>

          {/* Painel lateral: Já praticado vs. Em estudo */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                      {DOMAIN_ICONS[activeDomain.id]}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {activeDomain.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        {activeDomain.summary}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Já praticado / com evidência */}
                <div>
                  <p className="font-mono-tech mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Já praticado ({activeDomain.stageLabel})
                  </p>
                  <ul className="space-y-2">
                    {activeDomain.practiced.map((item) => {
                      const row = (
                        <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-medium text-[var(--text)]">
                            {item.name}
                          </span>
                          <span className="font-mono-tech inline-flex items-center gap-1 text-[11px] text-[var(--accent-strong)]">
                            {item.proofLabel}
                            {item.href && (
                              <ExternalLink className="h-3 w-3 shrink-0" />
                            )}
                            {item.internalAction === "pokelab" && (
                              <FileSearch className="h-3 w-3 shrink-0" />
                            )}
                          </span>
                        </div>
                      );

                      return (
                        <li key={item.name}>
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex rounded-xl border border-[var(--border)]/60 bg-[var(--bg-elevated)]/70 px-3.5 py-2.5 transition-all hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]"
                            >
                              {row}
                            </a>
                          ) : item.internalAction === "pokelab" ? (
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
                </div>

                {/* Em estudo / próximos passos */}
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <p className="font-mono-tech mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <Compass className="h-3.5 w-3.5 text-[var(--cyan-node)]" />
                    Em estudo / próximos passos
                  </p>
                  <ul className="space-y-1.5">
                    {activeDomain.studying.map((goal) => (
                      <li
                        key={goal}
                        className="rounded-lg border border-dashed border-[var(--border)] px-3 py-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm"
                      >
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
