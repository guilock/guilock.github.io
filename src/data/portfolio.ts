export interface SkillLeaf {
  name: string;
  proofLabel: string;
  href?: string;
  internalAction?: "pokelab";
}

export interface SkillBranch {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  leaves: SkillLeaf[];
}

export interface CaseStudy {
  id: string;
  number: string;
  category: "Segurança" | "Redes";
  title: string;
  subtitle: string;
  tags: string[];
  objective: string;
  whatHappened: string;
  whatIDid: string;
  evidence: string;
  href?: string;
  hrefLabel?: string;
  hasFullReport?: boolean;
}

export interface ThmBadge {
  name: string;
  file: string;
  tooltip: string;
  group:
    | "Ofensiva e segurança web"
    | "Defesa e SOC"
    | "Fundamentos e prática"
    | "Constância";
}

export const SITE_META = {
  name: "Guilherme Souza",
  handle: "guilock",
  headline: "Analista de Redes e Segurança da Informação",
  subtitle:
    "Foco em NOC e SOC: monitoramento de redes, análise de logs, triagem de alertas e investigação de incidentes. Base prática em laboratórios, curso Cisco concluído e graduação em andamento.",
  email: "guilhermes.working@gmail.com",
  githubUrl: "https://github.com/Guilock",
  blogUrl: "https://guilock.github.io/estudos/",
  tryhackmeUrl: "https://tryhackme.com/p/ahorsewhithnoname",
  credlyBadgeUrl:
    "https://www.credly.com/badges/828bd638-7892-4e87-a39b-2788e592cc19",
  credlyProfileUrl:
    "https://www.credly.com/users/guilherme-souza.0d911c8c",
  credlyImageUrl:
    "https://images.credly.com/images/5bdd6a39-3e03-4444-9510-ecff80c9ce79/image.png",
  cvUrl: "/curriculo-guilherme.pdf",
};

export const METRICS = [
  { value: "158", label: "salas concluídas no TryHackMe" },
  { value: "Top 2%", label: "ranking no TryHackMe" },
  { value: "Cisco", label: "Networking Basics concluído" },
  { value: "25", label: "badges reais no TryHackMe" },
];

export const WHAT_I_DO = [
  {
    id: "redes",
    title: "Redes",
    description:
      "Configuração e diagnóstico de redes locais: TCP/IP, VLANs, roteamento e switching, com prática em laboratórios de Packet Tracer.",
  },
  {
    id: "noc",
    title: "Monitoramento (NOC)",
    description:
      "Acompanhamento de disponibilidade, leitura de indicadores e tratamento de ocorrências em ambiente de operação real.",
  },
  {
    id: "soc",
    title: "Segurança (SOC)",
    description:
      "Triagem de alertas, análise de logs e investigação de incidentes em trilhas práticas e ambientes de simulação.",
  },
  {
    id: "logs",
    title: "Análise de logs",
    description:
      "Leitura e correlação de registros para identificar causa de falhas e eventos de segurança, no trabalho e nos laboratórios.",
  },
];

export const SKILL_BRANCHES: SkillBranch[] = [
  {
    id: "redes",
    title: "Redes",
    subtitle: "TCP/IP, roteamento, switching e Packet Tracer",
    tag: "5 itens",
    leaves: [
      {
        name: "TCP/IP e modelos OSI",
        proofLabel: "Página Cisco no blog de estudos",
        href: "https://guilock.github.io/estudos/cisco-networking-basics",
      },
      {
        name: "VLANs e switching",
        proofLabel: "Labs Packet Tracer no GitHub",
        href: "https://github.com/Guilock/network-labs",
      },
      {
        name: "Roteamento",
        proofLabel: "Lab 04 — Rede roteada (GitHub)",
        href: "https://github.com/Guilock/network-labs/tree/main/04-fluxo-de-trafego-rede-roteada",
      },
      {
        name: "Subnetting",
        proofLabel: "Lab 04 — ARP e subnetting (GitHub)",
        href: "https://github.com/Guilock/network-labs/tree/main/04-fluxo-de-trafego-rede-roteada",
      },
      {
        name: "Packet Tracer (labs 04–07)",
        proofLabel: "github.com/Guilock/network-labs",
        href: "https://github.com/Guilock/network-labs",
      },
    ],
  },
  {
    id: "seguranca",
    title: "Segurança",
    subtitle: "Phishing, triagem SOC, Sigma, Wazuh e MITRE ATT&CK",
    tag: "5 itens",
    leaves: [
      {
        name: "Análise de phishing",
        proofLabel: "Caso POKELAB (abrir estudo de caso)",
        internalAction: "pokelab",
      },
      {
        name: "Triagem de alertas SOC",
        proofLabel: "Trilha SOC Level 1 no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Regras de detecção (Sigma)",
        proofLabel: "Página Sigma e Wazuh no blog",
        href: "https://guilock.github.io/estudos/sigma-e-wazuh",
      },
      {
        name: "SIEM e Wazuh (conceitos e prática inicial)",
        proofLabel: "Página Sigma e Wazuh no blog",
        href: "https://guilock.github.io/estudos/sigma-e-wazuh",
      },
      {
        name: "MITRE ATT&CK (mapeamento em casos)",
        proofLabel: "Caso POKELAB — T1566 e T1656",
        internalAction: "pokelab",
      },
    ],
  },
  {
    id: "ferramentas",
    title: "Ferramentas e laboratórios",
    subtitle: "Prática em ambiente de estudo (TryHackMe)",
    tag: "9 itens",
    leaves: [
      {
        name: "Nmap (5 salas)",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Wireshark",
        proofLabel: "Perfil público TryHackMe",
        href: "https://tryhackme.com/p/ahorsewhithnoname",
      },
      {
        name: "Burp Suite (3 salas)",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Metasploit (3 salas)",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Gobuster e ffuf",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Hydra",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "John the Ripper",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "SQLMap",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
      {
        name: "Linux e escalação de privilégios (4 salas)",
        proofLabel: "Salas verificadas no blog",
        href: "https://guilock.github.io/estudos/tryhackme",
      },
    ],
  },
  {
    id: "operacao",
    title: "Operação e suporte",
    subtitle: "Uso diário em ambiente de produção",
    tag: "4 itens",
    leaves: [
      {
        name: "Excel e Power BI (relatórios e indicadores)",
        proofLabel: "Uso diário em operação",
      },
      {
        name: "Postman (validação de integrações via API)",
        proofLabel: "Uso diário em operação",
      },
      {
        name: "Análise de logs de sistemas",
        proofLabel: "Uso diário em operação",
      },
      {
        name: "Atendimento a clientes e gestão de chamados",
        proofLabel: "Uso diário em operação",
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "pokelab",
    number: "01",
    category: "Segurança",
    title: "POKELAB — análise passiva de e-mail de phishing",
    subtitle: "Funil de recrutamento enganoso com SPF, DKIM e DMARC aprovados",
    tags: ["Phishing", "SPF/DKIM/DMARC", "DNS/CT", "MITRE T1566", "MITRE T1656"],
    objective:
      "Classificar um e-mail não solicitado de 'seleção para vaga' usando apenas análise passiva de cabeçalhos e registros públicos, sem clicar no link.",
    whatHappened:
      "A mensagem passou em SPF, DKIM e DMARC porque saiu da infraestrutura real do remetente (curriculo[.]me), mas misturava quatro marcas (Curriculo, POKELAB LTDA, Catho e freelas[.]life) e omitia o cargo e a empresa.",
    whatIDid:
      "Auditei cabeçalhos de autenticação, consultei DNS e Certificate Transparency de curriculo[.]me e freelas[.]life, mapeei T1566 e T1656 no MITRE ATT&CK e redigi todos os tokens por destinatário.",
    evidence:
      "freelas[.]life tinha apenas registro A (185.41.148.135), sem MX/SPF/DMARC; DMARC do remetente estava em p=none. Veredito: marketing enganoso com padrão de golpe de recrutamento. Link não clicado.",
    hasFullReport: true,
  },
  {
    id: "lab-04",
    number: "02",
    category: "Redes",
    title: "Lab Packet Tracer 04 — ARP e subnetting (14.3.3)",
    subtitle: "Mapeamento de tráfego em rede roteada e validação de tabelas ARP",
    tags: ["ARP", "Subnetting", "Roteamento", "Packet Tracer"],
    objective:
      "Mapear o fluxo de pacotes entre sub-redes, inspecionar a resolução ARP e validar o endereçamento de rede em topologia roteada.",
    whatHappened:
      "Durante a execução, os pacotes atravessaram os roteadores mantendo o IP de origem/destino e trocando o endereço MAC a cada salto. O arquivo oficial do lab possui um bug conhecido que trava o contador em 83%.",
    whatIDid:
      "Executei toda a sequência de verificação em modo de simulação, documentei o comportamento de camada 2 e camada 3 e registrei o limite de 83% do arquivo .pka no README.",
    evidence:
      "Arquivo .pka concluído, capturas do modo de simulação e documentação técnica publicados no repositório network-labs.",
    href: "https://github.com/Guilock/network-labs/tree/main/04-fluxo-de-trafego-rede-roteada",
    hrefLabel: "Ver lab 04 no GitHub",
  },
  {
    id: "lab-05",
    number: "03",
    category: "Redes",
    title: "Lab Packet Tracer 05 — montar uma LAN do zero",
    subtitle: "Diagnóstico de APIPA (169.254.x.x) e configuração de IP estático",
    tags: ["LAN", "DHCP", "APIPA", "IP Fixo", "Packet Tracer"],
    objective:
      "Construir e colocar em operação uma rede local com conectividade entre estações e impressora de rede.",
    whatHappened:
      "As estações receberam endereços APIPA (169.254.x.x) e não havia comunicação entre nenhum dispositivo da LAN.",
    whatIDid:
      "Inspecionei a camada física e identifiquei o roteador fisicamente desligado. Liguei o equipamento, validei a entrega de endereços DHCP e configurei a impressora com IP fixo 192.168.1.100.",
    evidence:
      "Conectividade restabelecida em toda a LAN, arquivo .pka e prints de validação publicados no GitHub.",
    href: "https://github.com/Guilock/network-labs/tree/main/05-criar-uma-lan",
    hrefLabel: "Ver lab 05 no GitHub",
  },
  {
    id: "lab-06",
    number: "04",
    category: "Redes",
    title: "Lab Packet Tracer 06 — serviços FTP, Telnet e SSH",
    subtitle: "Comparação prática entre acesso remoto inseguro e criptografado",
    tags: ["FTP 21/20", "Telnet", "SSH", "Serviços de Rede"],
    objective:
      "Testar a comunicação com servidor FTP e comparar o comportamento de acesso administrativo via Telnet e SSH no roteador.",
    whatHappened:
      "O servidor FTP em 209.165.200.226 respondeu normalmente nas portas 21/20 (códigos 220, 331 e 230). O acesso Telnet ao roteador foi recusado pela configuração de segurança, enquanto o SSH foi aceito.",
    whatIDid:
      "Validei a sessão FTP passo a passo e executei testes comparativos de login remoto via Telnet e SSH, documentando por que o acesso em texto claro deve permanecer desabilitado.",
    evidence:
      "Evidências de sessão FTP (220/331/230), recusa de Telnet, login SSH validado e arquivo .pka no repositório.",
    href: "https://github.com/Guilock/network-labs/tree/main/06-servicos-ftp-telnet-ssh",
    hrefLabel: "Ver lab 06 no GitHub",
  },
  {
    id: "lab-07",
    number: "05",
    category: "Redes",
    title: "Lab Packet Tracer 07 — diagnóstico com ping",
    subtitle: "Isolamento sistemático de falhas de conectividade por camadas",
    tags: ["ICMP", "Ping", "Troubleshooting", "Gateway"],
    objective:
      "Aplicar o comando ping de forma metódica para localizar exatamente em qual trecho a comunicação falha.",
    whatHappened:
      "Hosts da topologia apresentavam falha de comunicação ponta a ponta sem indicação imediata da origem do problema.",
    whatIDid:
      "Executei testes em sequência — loopback/origem, gateway padrão e destino remoto — para isolar o ponto exato de quebra em cada cenário.",
    evidence:
      "Registro dos testes ICMP por etapa, prints de resposta e arquivo .pka publicados no GitHub.",
    href: "https://github.com/Guilock/network-labs/tree/main/07-uso-do-comando-ping",
    hrefLabel: "Ver lab 07 no GitHub",
  },
];

export const POKELAB_REPORT = {
  date: "19 dez 2026, 14:07 (-03:00)",
  analystAction:
    "Link não clicado · nenhum dado enviado · e-mail preservado como evidência",
  tldr: "Um e-mail dizendo que eu tinha sido 'selecionado' para um processo seletivo passou em SPF, DKIM e DMARC porque foi genuinamente enviado pela empresa por trás dele. O engano estava no conteúdo: quatro marcas diferentes em uma única mensagem, uma vaga sem nome e um link de agendamento em um domínio sem relação. Veredito: marketing de recrutamento enganoso com padrão de golpe de emprego — o risco é a coleta de dados pessoais na etapa 'agende sua entrevista'. A análise foi estritamente passiva (cabeçalhos + DNS/CT públicos).",
  specimen: [
    { label: "De", value: "POKELAB LTDA <engg+<tag-por-destinatário>@curriculo.me>" },
    { label: "Return-Path", value: "engg@curriculo.me" },
    { label: "Assunto", value: "Atualização sobre sua candidatura para Emprego" },
    {
      label: "Sinais no conteúdo",
      value:
        "Vaga sem título nem descrição, salário R$ 2.721, gancho de '8,7 km do endereço cadastrado' e quatro marcas misturadas (Curriculo, POKELAB LTDA, Catho, freelas[.]life).",
    },
    {
      label: "Chamada para ação",
      value: "hxxps://freelas[.]life/ (desarmado), com código de indicação redigido.",
    },
  ],
  authChecks: [
    {
      check: "SPF",
      result: "pass",
      note: "Enviado de IP do Google (209.85.220.41) autorizado por curriculo.me",
    },
    {
      check: "DKIM",
      result: "pass",
      note: "Assinado pelo Google Workspace de curriculo.me (seletor 20260707)",
    },
    {
      check: "DMARC",
      result: "pass",
      note: "Política do domínio em p=none — apenas monitoramento, sem bloqueio",
    },
  ],
  passiveRecon: [
    {
      domain: "curriculo[.]me",
      summary:
        "Serviço real de currículos atrás da Cloudflare, e-mail no Google Workspace e SPF autorizando ZeptoMail. DMARC em p=none. Subdomínio llm[.]curriculo[.]me (AWS, 32.193.150.105) hospeda rastreamento de abertura e descadastro tokenizado.",
    },
    {
      domain: "freelas[.]life",
      summary:
        "Domínio da isca: único registro A (185.41.148.135) na Name.com, sem MX, sem SPF e sem DMARC. Certificate Transparency mostra apenas o ápice e www. Página-funil de propósito único ('Agende sua entrevista com o RH'). Data de registro marcada como desconhecida (RDAP inacessível).",
    },
  ],
  iocs: [
    "curriculo[.]me (padrão engg+<tag>@)",
    "llm[.]curriculo[.]me (32.193.150.105)",
    "freelas[.]life (185.41.148.135)",
    "Assunto: Atualização sobre sua candidatura para Emprego",
    "Tokens/tags por destinatário: redigidos",
  ],
  mitre: [
    "T1566 — Phishing (via link)",
    "T1656 — Impersonation (POKELAB LTDA / indicação Catho)",
  ],
  detonationChecklist: [
    "Conferir a URL sem clicar (VirusTotal e urlscan.io, removendo tokens por destinatário).",
    "Usar VM descartável sem dados pessoais nem logins salvos.",
    "Isolar totalmente: sem pastas compartilhadas, clipboard, drag-and-drop ou USB; snapshot limpo antes.",
    "Observar redirecionamentos e campos do formulário sem nunca enviar dados reais.",
    "Reverter para o snapshot, extrair IOCs, bloquear domínios e reportar (Safe Browsing, registrador, CERT.br).",
  ],
  lessons: [
    "SPF, DKIM e DMARC aprovados são o começo da triagem, não o veredito final.",
    "Um e-mail com quatro marcas diferentes é sinal forte de engenharia social ou funil enganoso.",
    "Domínio sem infraestrutura de e-mail criado apenas para receber cliques é suspeito até prova em contrário.",
    "Convite de 'selecionado' para vaga sem candidatura prévia deve ser tratado como isca.",
  ],
};

export const THM_BADGES: ThmBadge[] = [
  // Ofensiva e segurança web
  {
    name: "Burp'ed",
    file: "burpsuite.png",
    tooltip: "Concluiu o módulo Burp Suite",
    group: "Ofensiva e segurança web",
  },
  {
    name: "OWASP Top 10",
    file: "owasptop10.png",
    tooltip: "Entendeu cada vulnerabilidade da lista OWASP Top 10",
    group: "Ofensiva e segurança web",
  },
  {
    name: "Intro to Web Hacking",
    file: "introtowebsecurity.png",
    tooltip: "Concluiu o módulo Introduction to Web Hacking",
    group: "Ofensiva e segurança web",
  },
  {
    name: "Webbed",
    file: "webbed.png",
    tooltip: "Entende como a World Wide Web funciona",
    group: "Ofensiva e segurança web",
  },
  {
    name: "NoScopeRCE",
    file: "noscoperce.svg",
    tooltip: "Concluiu a sala NoScopeRCE",
    group: "Ofensiva e segurança web",
  },
  {
    name: "Metasploitable",
    file: "metasploit.png",
    tooltip: "Conhecimento prático para usar o Metasploit",
    group: "Ofensiva e segurança web",
  },
  {
    name: "Blue",
    file: "blue.png",
    tooltip: "Invadiu uma máquina Windows via EternalBlue",
    group: "Ofensiva e segurança web",
  },
  {
    name: "Session Held",
    file: "session-held.svg",
    tooltip: "Concluiu 4 missões semanais seguidas",
    group: "Ofensiva e segurança web",
  },
  {
    name: "Sword Apprentice",
    file: "swordapprentice.png",
    tooltip: "Concluiu a sala SQLMap",
    group: "Ofensiva e segurança web",
  },
  {
    name: "Pentesting Principles",
    file: "introtooffensivesecurity.png",
    tooltip: "Concluiu o módulo Introduction to Pentesting",
    group: "Ofensiva e segurança web",
  },
  // Defesa e SOC
  {
    name: "First Step into SOC",
    file: "first-step-into-soc.png",
    tooltip: "Explorou ameaças emergentes e resposta de SOC",
    group: "Defesa e SOC",
  },
  {
    name: "First alert closed",
    file: "soc-sim-first-alert-closed.png",
    tooltip: "Fechou o primeiro alerta no simulador de SOC",
    group: "Defesa e SOC",
  },
  {
    name: "First scenario completed",
    file: "soc-sim-first-scenario-completed.png",
    tooltip: "Concluiu o primeiro cenário no simulador de SOC",
    group: "Defesa e SOC",
  },
  {
    name: "100% true positive rate",
    file: "soc-sim-100-percent-true-positive-rate.png",
    tooltip: "Alcançou 100% de verdadeiros positivos em um cenário",
    group: "Defesa e SOC",
  },
  {
    name: "Handle the Disgruntled",
    file: "digitalforensicsandincidentresponse.png",
    tooltip: "Concluiu o desafio Disgruntled (forense e resposta a incidentes)",
    group: "Defesa e SOC",
  },
  {
    name: "Shield Apprentice",
    file: "shieldapprentice.png",
    tooltip: "Concluiu a sala FlareVM",
    group: "Defesa e SOC",
  },
  // Fundamentos e prática
  {
    name: "cat linux.txt",
    file: "linux.png",
    tooltip: "Competência em Linux",
    group: "Fundamentos e prática",
  },
  {
    name: "Networking Nerd",
    file: "networkfundamentals.png",
    tooltip: "Concluiu o módulo Network Fundamentals",
    group: "Fundamentos e prática",
  },
  {
    name: "World Wide Web",
    file: "howthewebworks.png",
    tooltip: "Concluiu o módulo How The Web Works",
    group: "Fundamentos e prática",
  },
  {
    name: "Cyber Ready",
    file: "careerready.png",
    tooltip: "Entende o impacto do treinamento em equipes",
    group: "Fundamentos e prática",
  },
  {
    name: "First Four",
    file: "firstfour.png",
    tooltip: "Concluiu quatro salas na primeira semana",
    group: "Fundamentos e prática",
  },
  {
    name: "First Mobile Quiz",
    file: "first-mobile-quiz.png",
    tooltip: "Concluiu o primeiro quiz ou revisão no app mobile",
    group: "Fundamentos e prática",
  },
  // Constância
  {
    name: "3 Day Streak",
    file: "streak3.png",
    tooltip: "Sequência de 3 dias seguidos estudando",
    group: "Constância",
  },
  {
    name: "7 Day Streak",
    file: "streak7.png",
    tooltip: "Sequência de 7 dias seguidos estudando",
    group: "Constância",
  },
  {
    name: "30 Day Streak",
    file: "streak30.png",
    tooltip: "Sequência de 30 dias seguidos estudando",
    group: "Constância",
  },
];

export const TIMELINE = [
  {
    period: "2025 — hoje",
    title: "Analista Júnior em empresa de pagamentos",
    detail:
      "Operações, suporte a integrações via API, validação com Postman, análise de logs, relatórios e indicadores em Excel e Power BI.",
    status: "Atual",
  },
  {
    period: "2026 — 2029",
    title: "Segurança da Informação — Gran Faculdade (EAD)",
    detail: "Graduação tecnológica em andamento.",
    status: "Cursando",
  },
  {
    period: "Dez/2026",
    title: "Cisco Networking Basics",
    detail:
      "Curso concluído e aprovado na Cisco Networking Academy, com credencial verificável no Credly.",
    status: "Concluído",
  },
];
