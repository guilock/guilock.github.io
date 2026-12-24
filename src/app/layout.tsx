import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Guilherme Souza | Analista de Redes e Segurança da Informação",
  description:
    "Portfólio técnico de Guilherme Souza (guilock): foco em Redes, NOC e SOC, análise de logs, triagem de alertas, laboratórios de Packet Tracer e estudos de caso.",
  openGraph: {
    title: "Guilherme Souza | Redes · NOC · SOC",
    description:
      "Monitoramento de redes, análise de logs, triagem de alertas e investigação de incidentes.",
    url: "https://guilock.github.io/",
    siteName: "Guilherme Souza — Portfólio",
    locale: "pt_BR",
    type: "website",
  },
};

const themeScript = `
(function(){
  try {
    var saved = localStorage.getItem('guilock-theme');
    if (saved === 'light') {
      document.documentElement.classList.add('light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none';"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased selection:bg-purple-500/30 selection:text-purple-100">
        {children}
      </body>
    </html>
  );
}
