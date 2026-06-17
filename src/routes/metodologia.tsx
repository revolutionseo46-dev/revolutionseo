import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Gauge,
  FileText,
  Link2,
  MousePointerClick,
  Globe2,
  Newspaper,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export const Route = createFileRoute("/metodologia")({
  head: () => ({
    meta: [
      { title: "Metodologia — Os 6 Pilares da Revolution SEO" },
      {
        name: "description",
        content:
          "Conheça a metodologia completa da Revolution SEO: 6 pilares que transformam SEO em previsibilidade de receita — técnica, conteúdo, autoridade, UX, geo e link building.",
      },
      { property: "og:title", content: "Metodologia — Revolution SEO" },
      {
        property: "og:description",
        content: "Os 6 pilares completos que colocam sua marca no Top 1 do Google.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/metodologia" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/metodologia" }],
  }),
  component: Page,
});

const pillars = [
  {
    n: "01",
    icon: Gauge,
    title: "Estrutura Técnico-Estrutural",
    desc:
      "A base de qualquer ranqueamento sustentável. Garantimos que o Google e as IAs consigam rastrear, indexar e entender o seu site de ponta a ponta.",
    items: [
      "Auditoria técnica completa (crawl, render, indexação)",
      "Core Web Vitals: LCP, INP e CLS dentro do verde",
      "Arquitetura de informação, sitemap.xml e robots.txt",
      "Schema.org / dados estruturados para rich results",
      "Migrações seguras, redirects 301 e canonicals",
    ],
  },
  {
    n: "02",
    icon: FileText,
    title: "Conteúdo de Alta Qualidade",
    desc:
      "Conteúdo escrito para humanos, otimizado para algoritmos e modelos de IA. Cobrimos todas as etapas do funil com intenção de busca real.",
    items: [
      "Pesquisa de palavras-chave + clusters semânticos",
      "Mix balanceado de conteúdo informativo, comercial e transacional",
      "Otimização on-page (títulos, headings, internal linking)",
      "Reescrita e atualização de conteúdo legado",
      "Conteúdo preparado para GEO (ChatGPT, Gemini, Claude, Perplexity)",
    ],
  },
  {
    n: "03",
    icon: Link2,
    title: "Autoridade Digital (Link Building)",
    desc:
      "Aumentamos a autoridade do domínio com estratégia white-hat: links editoriais, parcerias e PR digital em veículos relevantes do seu nicho.",
    items: [
      "Prospecção de links em domínios de alta autoridade",
      "Guest posts, menções editoriais e assessoria digital",
      "Análise contínua de backlinks (Ahrefs / Semrush)",
      "Desautorização de links tóxicos",
      "Crescimento sustentável de DR e Trust Flow",
    ],
  },
  {
    n: "04",
    icon: MousePointerClick,
    title: "Usabilidade & UX",
    desc:
      "Ranquear é só metade do caminho. A outra metade é converter. Trabalhamos UX, CRO e copy para que cada visita orgânica vire receita.",
    items: [
      "Análise de heatmaps, gravações e funis",
      "Otimização de Landing Pages e páginas-chave",
      "CTAs estratégicos e jornada de conversão",
      "Acessibilidade (WCAG) e mobile-first",
      "Testes A/B contínuos",
    ],
  },
  {
    n: "05",
    icon: Globe2,
    title: "Geolocalização",
    desc:
      "Para negócios locais e regionais, atacamos cidade por cidade com SEO geo-segmentado, Google Maps e Landing Pages hyperlocais.",
    items: [
      "Otimização do Perfil da Empresa no Google (GMB)",
      "Landing Pages específicas por cidade e bairro",
      "Citações locais (NAP consistency)",
      "Avaliações e gestão de reputação",
      "Estratégia de proximidade no Pack Local",
    ],
  },
  {
    n: "06",
    icon: Newspaper,
    title: "Conteúdos de Link Building",
    desc:
      "Publicamos conteúdos editoriais em portais de alta autoridade do seu segmento, gerando autoridade de marca e tráfego de referência qualificado.",
    items: [
      "Curadoria de portais segmentados",
      "Pauta + redação editorial de qualidade",
      "Aprovação e publicação garantida",
      "Links contextualizados (não-patrocinados)",
      "Relatórios mensais de impacto",
    ],
  },
];

const phases = [
  {
    n: "Fase 1",
    title: "Diagnóstico (Semana 1-2)",
    desc: "Auditoria técnica, análise de concorrência, palavras-chave e definição de KPIs.",
  },
  {
    n: "Fase 2",
    title: "Implementação (Semana 3-6)",
    desc: "Correções técnicas, produção de conteúdo, ajustes de UX e início do link building.",
  },
  {
    n: "Fase 3",
    title: "Escala (Semana 7+)",
    desc: "Volume de conteúdo, autoridade e otimização contínua até atingir o Top 1.",
  },
];

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="relative pt-36 pb-16 md:pt-44 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand/20 via-background to-background" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[40rem] rounded-full bg-brand/30 blur-3xl -z-10" />
          <div className="mx-auto max-w-6xl px-4 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Metodologia</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-6xl">
              Os 6 pilares da <span className="text-brand">Revolução</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              Um sistema completo, validado em centenas de projetos, para transformar
              SEO em previsibilidade de receita.
            </p>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-6xl px-4 grid gap-6 md:grid-cols-2">
            {pillars.map(({ n, icon: Icon, title, desc, items }) => (
              <article key={n} className="glass glass-hover rounded-3xl p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl font-extrabold text-brand/40">{n}</span>
                  <Icon className="h-6 w-6 text-brand" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold">{title}</h2>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{desc}</p>
                <ul className="mt-5 space-y-2.5">
                  {items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 text-brand shrink-0" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Como aplicamos</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                3 fases até o <span className="text-brand">Top 1</span>.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {phases.map((p) => (
                <div key={p.n} className="gradient-card glass rounded-3xl p-7">
                  <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">{p.n}</span>
                  <h3 className="mt-4 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-4xl px-4">
            <div className="glass rounded-3xl p-10 text-center">
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Pronto para aplicar essa metodologia na sua empresa?
              </h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                Receba uma análise gratuita do seu cenário atual em até 48h.
              </p>
              <Link
                to="/contato"
                className="group mt-8 inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3.5 font-semibold text-white transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(1,65,135,0.7)]"
              >
                Solicitar análise gratuita
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
