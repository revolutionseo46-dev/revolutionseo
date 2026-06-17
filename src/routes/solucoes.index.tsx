import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, MapPin, Code2, Map, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";

export const Route = createFileRoute("/solucoes/")({
  head: () => ({
    meta: [
      { title: "Soluções de SEO — Revolution SEO" },
      {
        name: "description",
        content:
          "Conheça todas as soluções da Revolution SEO: SEO para E-commerce, SEO Local, Sites Estruturados e Gestão de Google Maps.",
      },
      { property: "og:title", content: "Soluções de SEO — Revolution SEO" },
      {
        property: "og:description",
        content:
          "SEO E-commerce, Local, Sites Estruturados e Google Maps. Top 1 no Google em 1 a 2 meses.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/solucoes" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/solucoes" }],
  }),
  component: Page,
});

const solutions = [
  {
    icon: ShoppingBag,
    title: "SEO para E-commerce",
    desc: "Otimização de produtos, categorias e arquitetura para escalar vendas orgânicas com previsibilidade.",
    to: "/solucoes/seo-ecommerce",
  },
  {
    icon: MapPin,
    title: "LP Local & SEO Regional",
    desc: "Domine cidades e estados com Landing Pages de alta conversão e estratégia hyperlocal.",
    to: "/solucoes/seo-local",
  },
  {
    icon: Code2,
    title: "Criação de Sites Estruturados",
    desc: "Sites rápidos, UI/UX premium e 100% otimizados para busca desde o primeiro commit de código.",
    to: "/solucoes/sites-estruturados",
  },
  {
    icon: Map,
    title: "Gestão de Google Maps",
    desc: "Apareça no topo do Pack Local e atraia clientes próximos com gestão ativa de GMB.",
    to: "/solucoes/google-maps",
  },
] as const;

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* Banner */}
        <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand/20 via-background to-background" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[40rem] rounded-full bg-brand/30 blur-3xl -z-10" />
          <div className="mx-auto max-w-6xl px-4 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
              Soluções
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-6xl">
              Soluções de SEO sob medida para <span className="text-brand">liderar a busca</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              Estratégias completas para colocar sua marca no Top 1 do Google em 1 a 2 meses —
              do e-commerce ao Google Maps.
            </p>
          </div>
        </section>

        {/* Solutions grid */}
        <section className="pb-24 md:pb-32">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid gap-5 sm:grid-cols-2">
              {solutions.map(({ icon: Icon, title, desc, to }) => (
                <Link
                  key={title}
                  to={to}
                  className="glass glass-hover group relative overflow-hidden rounded-3xl p-7 block"
                >
                  <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-brand/20 blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="relative flex items-start justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-brand group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <h2 className="relative mt-6 font-display text-2xl font-bold">{title}</h2>
                  <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                  <span className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand">
                    Ver detalhes <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
