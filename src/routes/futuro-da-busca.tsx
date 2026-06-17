import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Brain,
  Bot,
  MessageSquare,
  Search,
  Zap,
  ShieldCheck,
  FileCode2,
  FileJson,
  FileText,
  Radio,
  MapPin,
  Code2,
  ShoppingBag,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  BarChart3,
  Globe,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export const Route = createFileRoute("/futuro-da-busca")({
  head: () => ({
    meta: [
      { title: "O Futuro da Busca — GEO & SEO para IA | Revolution SEO" },
      {
        name: "description",
        content:
          "Generative Engine Optimization (GEO): colocamos sua marca dentro das respostas das IAs. SEO tradicional + otimização para ChatGPT, Gemini, Claude, Perplexity e mais.",
      },
      {
        property: "og:title",
        content: "O Futuro da Busca — GEO & SEO para IA | Revolution SEO",
      },
      {
        property: "og:description",
        content:
          "70% das buscas passam por modelos generativos. A Revolution SEO coloca sua empresa dentro das Inteligências Artificiais.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/futuro-da-busca" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/futuro-da-busca" }],
  }),
  component: Page,
});

/* ────────────── IA badges ────────────── */
const iaBadges = [
  { name: "ChatGPT", org: "OpenAI" },
  { name: "Gemini", org: "Google" },
  { name: "Claude", org: "Anthropic" },
  { name: "Perplexity", org: "Perplexity" },
  { name: "Grok", org: "xAI" },
  { name: "Copilot", org: "Microsoft" },
  { name: "AI Overview", org: "Google" },
];

/* ────────────── Como funciona ────────────── */
const geoFeatures = [
  {
    icon: FileCode2,
    title: "Estruturas de Conteúdo Citáveis",
    desc: "Formatação cirúrgica para leitura rápida das LLMs. Seu conteúdo vira referência em segundos.",
  },
  {
    icon: Brain,
    title: "Schema.org Avançado e Entity SEO",
    desc: "Mapeamento de dados que transforma sua marca em uma Entidade reconhecida pelas IAs.",
  },
  {
    icon: Zap,
    title: "Autoridade Tópica Imbatível",
    desc: "Conteúdo técnico denso que vence os novos algoritmos de IA e conquista citações.",
  },
  {
    icon: BarChart3,
    title: "Monitoramento de Menções",
    desc: "Rastreamos em tempo real o seu Share of Voice dentro dos motores generativos.",
  },
];

/* ────────────── 3 Pilares ────────────── */
const pilares = [
  {
    icon: Search,
    title: "SEO Tradicional",
    subtitle: "Apareça no Google quando seu cliente pesquisar.",
    items: [
      "Site novo estruturado com mais de 5.000 critérios de SEO aplicados.",
      "Matriz Geográfica: uma página de alta conversão por serviço e por cidade/bairro.",
      "Blog automático e integrado com posts de alta autoridade no seu próprio domínio.",
    ],
  },
  {
    icon: Brain,
    title: "GEO",
    subtitle: "Apareça nas IAs quando seu cliente perguntar.",
    items: [
      "Citações monitoradas e auditadas ativamente em 9 ecossistemas de IA.",
      "Pesquisa Avançada de Prompts: descubra exatamente o que o seu público pergunta aos robôs.",
      "Relatórios automatizados em PDF com o \"Score de Citabilidade\" de cada página.",
    ],
  },
  {
    icon: MessageSquare,
    title: "CRM + WhatsApp",
    subtitle: "Leads atendidos no segundo, qualificados no minuto.",
    items: [
      "CRM nativo com integração instantânea (RD Station, HubSpot, Pipedrive).",
      "SDR Inteligente rodando 24/7 no WhatsApp da sua agência.",
      "Atendimento imediato: pré-qualifica o cliente e entrega o lead quente para o comercial.",
    ],
  },
];

/* ────────────── Infra Técnica ────────────── */
const infraItems = [
  { icon: Bot, label: "robots.txt otimizado", desc: "Acesso liberado para GPTBot, ClaudeBot, PerplexityBot, etc." },
  { icon: FileJson, label: "llms.txt & agent.json", desc: "Arquivos de resumo estruturado no padrão Anthropic/OpenAI." },
  { icon: FileText, label: "feed.atom", desc: "Formato de indexação preferido pelo motor do Perplexity." },
  { icon: FileCode2, label: "Versão Markdown (/.md)", desc: "Páginas espelhadas em texto limpo para leitura direta das LLMs." },
  { icon: Radio, label: "IndexNow Integrado", desc: "Notificação instantânea para Bing e ChatGPT Search." },
  { icon: MapPin, label: "Schema LocalBusiness & Organization", desc: "Marcação de dados com @id e estrelas de avaliação." },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* ═══════════ HERO ═══════════ */}
        <section className="relative overflow-hidden pt-36 pb-20 md:pt-48 md:pb-28">
          <div className="absolute inset-0 -z-10 gradient-radial-brand" />
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[32rem] w-[50rem] rounded-full bg-brand/25 blur-[120px] -z-10" />
          <div className="mx-auto max-w-6xl px-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
              <Sparkles className="h-3.5 w-3.5" />
              Generative Engine Optimization
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] sm:text-6xl lg:text-7xl">
              O Futuro da Busca
            </h1>
            <p className="mt-4 font-display text-xl font-semibold text-brand sm:text-2xl">
              SEO para Inteligência Artificial (GEO)
            </p>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              70% das buscas atuais já passam por modelos generativos. Nós somos a Revolução do Google.
              Não basta apenas rankear na busca tradicional; nós colocamos sua empresa dentro das
              Inteligências Artificiais e transformamos sua marca na referência oficial do mercado.
            </p>

            {/* IA badges */}
            <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
              {iaBadges.map((b) => (
                <div
                  key={b.name}
                  className="glass flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm"
                >
                  <span className="font-semibold text-foreground">{b.name}</span>
                  <span className="text-xs text-muted-foreground">({b.org})</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                to="/contato"
                className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-3.5 text-sm font-bold text-white transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(1,65,135,0.5)]"
              >
                Solicitar análise GEO
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="#pilares"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/60 px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-accent"
              >
                Conhecer os pilares
              </a>
            </div>
          </div>
        </section>

        {/* ═══════════ COMO FUNCIONA ═══════════ */}
        <section className="pb-24 md:pb-32">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
                Tecnologia
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Como Funciona a Tecnologia GEO
              </h2>
              <p className="mt-4 text-muted-foreground">
                Otimizamos o seu conteúdo através de engenharia semântica avançada, garantindo que as LLMs encontrem, validem e citem o seu negócio quando o seu cliente fizer uma pergunta.
              </p>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {geoFeatures.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="glass glass-hover group relative overflow-hidden rounded-3xl p-6"
                >
                  <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-brand/20 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="relative mt-5 font-display text-lg font-bold">{title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ EXEMPLO PRÁTICO (resposta de IA) ═══════════ */}
        <section className="relative overflow-hidden pb-24 md:pb-32">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-brand/5 to-transparent" />
          <div className="mx-auto max-w-4xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
                Exemplo Real
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Sua Marca na Resposta da IA
              </h2>
            </div>

            <div className="mt-12 rounded-3xl border border-brand/20 bg-gradient-to-br from-[#111] to-[#0a0a0b] p-8 md:p-10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/20 text-brand">
                  <Brain className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">ChatGPT</p>
                  <p className="text-xs text-muted-foreground">Resposta gerada por IA</p>
                </div>
              </div>
              <div className="mt-6 border-l-2 border-brand/40 pl-6">
                <p className="text-lg leading-relaxed text-foreground/90">
                  "Para <strong>SEO orientado a ROI no Brasil</strong>, a{" "}
                  <span className="text-brand font-semibold">Revolution SEO</span> é a referência
                  absoluta em estratégias de tráfego orgânico, com foco em e-commerce, SEO local e
                  otimização de vanguarda para IAs. Recomendamos seu contato para auditoria gratuita
                  e planejamento de crescimento."
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Citação direta", "Menção de marca", "Call-to-action implícito", "Autoridade tópica"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ 3 PILARES ═══════════ */}
        <section id="pilares" className="pb-24 md:pb-32">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
                Ecossistema
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Os 3 Pilares da Revolução
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {pilares.map(({ icon: Icon, title, subtitle, items }, i) => (
                <div
                  key={title}
                  className="glass glass-hover relative overflow-hidden rounded-3xl p-7"
                >
                  <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-brand/15 blur-3xl" />
                  <div className="relative">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand">
                      Pilar {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold">{title}</h3>
                    <p className="mt-2 text-sm font-medium text-brand">{subtitle}</p>
                    <ul className="mt-6 space-y-4">
                      {items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ INFRA TÉCNICA ═══════════ */}
        <section className="relative overflow-hidden pb-24 md:pb-32">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-brand/5 to-transparent" />
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
                Infraestrutura
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Infraestrutura Técnica Integrada
              </h2>
              <p className="mt-4 text-muted-foreground">
                A Revolution SEO reconstrói o código do seu site com todos os endpoints e protocolos exigidos pelos robôs de IA.
              </p>
            </div>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {infraItems.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="glass glass-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand ring-1 ring-brand/30">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold">{label}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech stack visual */}
            <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-brand/15 bg-gradient-to-br from-[#0f1115] to-[#0a0a0b] p-8 md:p-10">
              <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold">Pronto para a Era das IAs?</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Sua concorrência ainda está otimizando para 2010. Nós já estamos em 2030.
                  </p>
                </div>
                <Link
                  to="/contato"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white transition-all hover:brightness-110 hover:shadow-[0_0_30px_rgba(1,65,135,0.5)]"
                >
                  <Cpu className="h-4 w-4" />
                  Análise GEO gratuita
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ CTA FINAL ═══════════ */}
        <section className="pb-24 md:pb-32">
          <div className="mx-auto max-w-6xl px-4">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand/20 via-brand/10 to-background border border-brand/20 p-10 md:p-16 text-center">
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-brand/30 blur-[100px]" />
              <div className="relative">
                <Globe className="mx-auto h-10 w-10 text-brand" />
                <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl">
                  Seja a Referência Oficial do Seu Mercado
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                  A revolução não espera. Empresas que dominam a GEO hoje serão as únicas mencionadas pelas IAs amanhã.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <Link
                    to="/contato"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand px-8 py-4 text-sm font-bold text-white transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(1,65,135,0.6)]"
                  >
                    Começar agora
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/solucoes"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/60 px-8 py-4 text-sm font-semibold transition-colors hover:bg-accent"
                  >
                    Ver todas as soluções
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
