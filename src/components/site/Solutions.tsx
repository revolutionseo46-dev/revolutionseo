import { Link } from "@tanstack/react-router";
import { ShoppingBag, MapPin, Code2, Map, ArrowUpRight } from "lucide-react";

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

export function Solutions() {
  return (
    <section id="solucoes" className="relative py-24 md:py-32 bg-black/30">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Soluções</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            Tudo que sua marca precisa para liderar a busca.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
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
              <h3 className="relative mt-6 font-display text-2xl font-bold">{title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <span className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand opacity-0 group-hover:opacity-100 transition-opacity">
                Ver detalhes <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
