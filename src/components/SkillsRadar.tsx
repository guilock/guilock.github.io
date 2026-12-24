"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Bug,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  FileCode2,
  FileSearch,
  FileSpreadsheet,
  FolderKey,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  MailWarning,
  Network,
  Radar,
  Search,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Ticket,
  Wifi,
  Wrench,
} from "lucide-react";

interface SkillsRadarProps {
  onOpenPokelab: () => void;
}

interface SkillTag {
  label: string;
  icon: React.ReactNode;
}

interface ProofLink {
  label: string;
  href?: string;
  internalAction?: "pokelab";
}

interface RadarDomain {
  id: string;
  shortLabel: string;
  title: string;
  stageLabel: string;
  level: number; // 0..1 relativo ao nível especialista (1.0)
  practiced: SkillTag[];
  studying: SkillTag[];
  proofs: ProofLink[];
}

const iconCls = "h-3.5 w-3.5 shrink-0 text-[var(--accent-strong)]";
const studyIconCls = "h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]";

const RADAR_DOMAINS: RadarDomain[] = [
  {
    id: "redes",
    shortLabel: "Redes & Infra",
    title: "Redes e Infraestrutura",
    stageLabel: "Base prática sólida",
    level: 0.56,
    practiced: [
      { label: "TCP/IP", icon: <Network className={iconCls} /> },
      { label: "Modelo OSI", icon: <Layers className={iconCls} /> },
      { label: "Subnetting", icon: <Cpu className={iconCls} /> },
      { label: "ARP", icon: <Wifi className={iconCls} /> },
      { label: "DHCP", icon: <Server className={iconCls} /> },
      { label: "DNS", icon: <Globe className={iconCls} /> },
      { label: "HTTP/HTTPS", icon: <Lock className={iconCls} /> },
      { label: "FTP", icon: <HardDrive className={iconCls} /> },
      { label: "SSH", icon: <Terminal className={iconCls} /> },
      { label: "ICMP / Ping", icon: <Activity className={iconCls} /> },
      { label: "Packet Tracer", icon: <Network className={iconCls} /> },
    ],
    studying: [
      { label: "VLANs", icon: <Layers className={studyIconCls} /> },
      { label: "STP", icon: <Network className={studyIconCls} /> },
      { label: "OSPF", icon: <Globe className={studyIconCls} /> },
      { label: "SNMP", icon: <Activity className={studyIconCls} /> },
      { label: "Zabbix", icon: <Radar className={studyIconCls} /> },
      { label: "CCNA", icon: <Shield className={studyIconCls} /> },
    ],
    proofs: [
      {
        label: "Cisco Networking Basics (blog)",
        href: "https://guilock.github.io/estudos/cisco-networking-basics",
      },
      {
        label: "Labs Packet Tracer 04–07 (GitHub)",
        href: "https://github.com/Guilock/network-labs",
      },
    ],
  },
  {
    id: "operacao",
    shortLabel: "Operação & APIs",
    title: "Operação, APIs e Dados",
    stageLabel: "Uso diário em produção",
    level: 0.62,
    practiced: [
      { label: "Postman", icon: <Globe className={iconCls} /> },
      { label: "API REST", icon: <Code2 className={iconCls} /> },
      { label: "Logs", icon: <FileSearch className={iconCls} /> },
      { label: "Excel", icon: <FileSpreadsheet className={iconCls} /> },
      { label: "Power BI", icon: <BarChart3 className={iconCls} /> },
      { label: "Power Query", icon: <Database className={iconCls} /> },
      { label: "SQL", icon: <Database className={iconCls} /> },
      { label: "MySQL", icon: <Server className={iconCls} /> },
      { label: "C#", icon: <FileCode2 className={iconCls} /> },
      { label: "Chamados", icon: <Ticket className={iconCls} /> },
    ],
    studying: [
      { label: "Python", icon: <Code2 className={studyIconCls} /> },
      { label: "Bash", icon: <Terminal className={studyIconCls} /> },
      { label: "Observabilidade", icon: <Activity className={studyIconCls} /> },
      { label: "Automação", icon: <Wrench className={studyIconCls} /> },
    ],
    proofs: [],
  },
  {
    id: "ferramentas",
    shortLabel: "Ofensiva & Labs",
    title: "Segurança Ofensiva, Labs e Linux",
    stageLabel: "Prática guiada (158 salas)",
    level: 0.54,
    practiced: [
      { label: "Nmap", icon: <Radar className={iconCls} /> },
      { label: "Wireshark", icon: <Activity className={iconCls} /> },
      { label: "Burp Suite", icon: <Bug className={iconCls} /> },
      { label: "Metasploit", icon: <ShieldAlert className={iconCls} /> },
      { label: "Gobuster", icon: <Search className={iconCls} /> },
      { label: "ffuf", icon: <Search className={iconCls} /> },
      { label: "Hydra", icon: <KeyRound className={iconCls} /> },
      { label: "John the Ripper", icon: <Lock className={iconCls} /> },
      { label: "SQLMap", icon: <Database className={iconCls} /> },
      { label: "OWASP Top 10", icon: <Shield className={iconCls} /> },
      { label: "Linux", icon: <Terminal className={iconCls} /> },
      { label: "Privilege Escalation", icon: <FolderKey className={iconCls} /> },
      { label: "Parrot OS", icon: <Terminal className={iconCls} /> },
    ],
    studying: [
      { label: "Análise PCAP", icon: <Activity className={studyIconCls} /> },
      { label: "Hardening Linux", icon: <Shield className={studyIconCls} /> },
      { label: "Pentest Web", icon: <Bug className={studyIconCls} /> },
    ],
    proofs: [
      {
        label: "Salas verificadas (blog)",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        label: "Perfil TryHackMe",
        href: "https://tryhackme.com/p/ahorsewhithnoname",
      },
    ],
  },
  {
    id: "soc",
    shortLabel: "Defesa & SOC",
    title: "Defesa, Triagem SOC e Phishing",
    stageLabel: "Em desenvolvimento",
    level: 0.36,
    practiced: [
      { label: "SOC L1", icon: <ShieldCheck className={iconCls} /> },
      { label: "Phishing", icon: <MailWarning className={iconCls} /> },
      { label: "SPF", icon: <Lock className={iconCls} /> },
      { label: "DKIM", icon: <KeyRound className={iconCls} /> },
      { label: "DMARC", icon: <Shield className={iconCls} /> },
      { label: "MITRE ATT&CK", icon: <Radar className={iconCls} /> },
      { label: "IOCs", icon: <FileSearch className={iconCls} /> },
    ],
    studying: [
      { label: "Incident Response", icon: <ShieldAlert className={studyIconCls} /> },
      { label: "EDR / Endpoints", icon: <Cpu className={studyIconCls} /> },
      { label: "Threat Hunting", icon: <Search className={studyIconCls} /> },
      { label: "Playbooks", icon: <FileCode2 className={studyIconCls} /> },
    ],
    proofs: [
      {
        label: "Abrir Caso POKELAB",
        internalAction: "pokelab",
      },
      {
        label: "Trilha SOC Level 1 (blog)",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
    ],
  },
  {
    id: "siem",
    shortLabel: "SIEM & Detecção",
    title: "SIEM, Wazuh e Regras Sigma",
    stageLabel: "Início / conceitual",
    level: 0.26,
    practiced: [
      { label: "SIEM", icon: <Radar className={iconCls} /> },
      { label: "Wazuh", icon: <ShieldCheck className={iconCls} /> },
      { label: "Sigma", icon: <FileCode2 className={iconCls} /> },
    ],
    studying: [
      { label: "Correlação", icon: <Layers className={studyIconCls} /> },
      { label: "Sysmon", icon: <Activity className={studyIconCls} /> },
      { label: "Detection Rules", icon: <ShieldAlert className={studyIconCls} /> },
      { label: "Tuning", icon: <Wrench className={studyIconCls} /> },
    ],
    proofs: [
      {
        label: "Sigma e Wazuh (blog)",
        href: "https://guilock.github.io/estudos/sigma-e-wazuh",
      },
    ],
  },
  {
    id: "cloud",
    shortLabel: "Cloud, IAM & GRC",
    title: "Cloud, Identidade e Governança",
    stageLabel: "Meta de estudo",
    level: 0.22,
    practiced: [
      { label: "PCI-DSS", icon: <Lock className={iconCls} /> },
      { label: "InfoSec (EAD)", icon: <Shield className={iconCls} /> },
    ],
    studying: [
      { label: "SC-900", icon: <Cloud className={studyIconCls} /> },
      { label: "Active Directory", icon: <Server className={studyIconCls} /> },
      { label: "Entra ID / IAM", icon: <KeyRound className={studyIconCls} /> },
      { label: "ISO 27001", icon: <ShieldCheck className={studyIconCls} /> },
      { label: "NIST CSF", icon: <Layers className={studyIconCls} /> },
    ],
    proofs: [
      {
        label: "Blog de estudos",
        href: "https://guilock.github.io/estudos/",
      },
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

export default function SkillsRadar({ onOpenPokelab }: SkillsRadarProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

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
            Tecnologias, conceitos e ferramentas organizados por frente. A área azul
            representa a prática atual; o anel externo representa o nível especialista.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_1fr]">
          {/* Gráfico Radar (roda com 6 pontas) */}
          <div className="glass-panel flex flex-col items-center rounded-2xl p-4 sm:p-6">
            <svg
              viewBox="0 0 560 430"
              className="h-auto w-full max-w-[540px] select-none"
              role="img"
              aria-label="Gráfico radar de habilidades técnicas comparando prática atual com metas de especialização"
            >
              <defs>
                <radialGradient id="radarFill" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="rgba(56, 189, 248, 0.42)" />
                  <stop offset="100%" stopColor="rgba(37, 99, 235, 0.16)" />
                </radialGradient>
              </defs>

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
                      isSelected ? "var(--cyan-node)" : "var(--border)"
                    }
                    strokeWidth={isSelected ? "2" : "1"}
                  />
                );
              })}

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

              {/* Rótulos clicáveis + bolinha limpa apenas no eixo selecionado */}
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
                        r={5}
                        fill="var(--cyan-node)"
                      />
                    )}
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
          </div>

          {/* Painel lateral: coleção de tags com ícones */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18 }}
              >
                <div className="mb-5 flex items-center gap-3 border-b border-[var(--border)] pb-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                    {DOMAIN_ICONS[activeDomain.id]}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      {activeDomain.title}
                    </h3>
                    <p className="font-mono-tech text-xs text-[var(--accent-strong)]">
                      {activeDomain.stageLabel}
                    </p>
                  </div>
                </div>

                {/* Tags praticadas com ícones */}
                <div>
                  <p className="font-mono-tech mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-strong)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Tecnologias e conceitos
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeDomain.practiced.map((skill) => (
                      <span
                        key={skill.label}
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--text)]"
                      >
                        {skill.icon}
                        {skill.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tags em estudo com ícones */}
                <div className="mt-6 border-t border-[var(--border)] pt-5">
                  <p className="font-mono-tech mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    <Compass className="h-3.5 w-3.5 text-[var(--cyan-node)]" />
                    Em estudo
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeDomain.studying.map((topic) => (
                      <span
                        key={topic.label}
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border)] bg-[var(--bg-elevated)]/60 px-3 py-1.5 text-xs text-[var(--text-muted)]"
                      >
                        {topic.icon}
                        {topic.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links de evidência */}
                {activeDomain.proofs.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
                    {activeDomain.proofs.map((proof) =>
                      proof.href ? (
                        <a
                          key={proof.label}
                          href={proof.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--accent-strong)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--accent-soft)]"
                        >
                          {proof.label}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          key={proof.label}
                          type="button"
                          onClick={onOpenPokelab}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition-all hover:brightness-110"
                        >
                          <FileSearch className="h-3.5 w-3.5" />
                          {proof.label}
                        </button>
                      )
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
