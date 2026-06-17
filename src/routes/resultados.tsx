import { createFileRoute, Link } from "@tanstack/react-router";
import { TrendingUp, Trophy, Users, ArrowRight, BarChart3, Search, Target } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export const Route = createFileRoute("/resultados")({
  head: () => ({
    meta: [
      { title: "Resultados — Revolution SEO" },
      {
        name: "description",
        content:
          "Cases e números reais da Revolution SEO: 200% de aumento de faturamento orgânico, Top 1 no Google em 1 a 2 meses e 10x mais leads locais.",
      },
      { property: "og:title", content: "Resultados — Revolution SEO" },
      {
        property: "og:description",
        content: "Números que provam a revolução: cases, métricas e crescimento orgânico real.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/resultados" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/resultados" }],
  }),
  component: Page,
});

const stats = [
  { value: "200%", label: "Aumento médio de faturamento orgânico", icon: TrendingUp },
  { value: "1 a 2 meses", label: "Para atingir Top 1 no Google", icon: Trophy },
  { value: "10x", label: "Mais leads locais em SEO regional", icon: Users },
  { value: "+500", label: "Palavras-chave ranqueadas por cliente", icon: Search },
  { value: "85%", label: "Redução do CAC vs. tráfego pago", icon: Target },
  { value: "3x", label: "Crescimento médio de sessões orgânicas", icon: BarChart3 },
];

const cases = [
  {
    segment: "E-commerce de moda",
    result: "+312% de receita orgânica em 6 meses",
    detail:
      "Reestruturação de categorias, otimização de produtos e link building editorial. ROI 18x sobre o investimento.",
  },
  {
    segment: "Clínica multi-unidades",
    result: "Top 1 em 14 cidades em 90 dias",
    detail:
      "Estratégia hyperlocal com Landing Pages por bairro + gestão ativa de Google Maps e reviews.",
  },
  {
    segment: "SaaS B2B",
    result: "+428% de leads MQL orgânicos",
    detail:
      "Cluster de conteúdo bottom-funnel + GEO (otimização para IAs) gerando demanda qualificada todos os dias.",
  },
  {
    segment: "Serviço local (premium)",
    result: "Pack Local em 100% das buscas-chave",
    detail:
      "Otimização do GMB, geolocalização técnica e fluxo automatizado de avaliações 5 estrelas.",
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
            <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Resultados</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-6xl">
              Números que provam a <span className="text-brand">revolução</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              Métricas reais de projetos da Revolution SEO em e-commerces, serviços locais,
              SaaS e marcas multi-unidades.
            </p>
          </div>
        </section>

        <section className="pb-20">
          <div className="mx-auto max-w-6xl px-4 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="gradient-card glass rounded-3xl p-8 transition-transform hover:-translate-y-1">
                <Icon className="h-6 w-6 text-brand" />
                <div className="mt-6 font-display text-5xl font-extrabold text-brand text-glow">
                  {value}
                </div>
                <div className="mt-3 font-semibold text-sm">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Cases</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
                Histórias de <span className="text-brand">crescimento orgânico</span>.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {cases.map((c) => (
                <article key={c.segment} className="glass glass-hover rounded-3xl p-7">
                  <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground font-semibold">
                    {c.segment}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-brand">{c.result}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="mx-auto max-w-4xl px-4">
            <div className="glass rounded-3xl p-10 text-center">
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Quer ser o próximo case?
              </h2>
              <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
                Solicite uma análise gratuita do seu cenário e veja o potencial de crescimento.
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
