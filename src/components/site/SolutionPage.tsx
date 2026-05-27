import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, type LucideIcon } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ContactForm } from "@/components/site/ContactForm";
import { Toaster } from "@/components/ui/sonner";

export type SolutionModule = {
  title: string;
  body: string;
};

export type SolutionPageProps = {
  eyebrow: string;
  icon: LucideIcon;
  title: React.ReactNode;
  intro: string;
  modules: SolutionModule[];
};

export function SolutionPage({ eyebrow, icon: Icon, title, intro, modules }: SolutionPageProps) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 md:pt-44 pb-20 md:pb-28">
        <div className="absolute inset-0 gradient-radial-brand pointer-events-none opacity-70" />
        <div className="relative mx-auto max-w-5xl px-4">
          <Link
            to="/"
            hash="solucoes"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Voltar para soluções
          </Link>

          <div className="mt-8 flex items-center gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
              {eyebrow}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-base md:text-lg leading-relaxed text-muted-foreground">
            {intro}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-2xl bg-brand px-6 py-3.5 font-semibold text-white transition-all hover:brightness-110 hover:shadow-[0_0_40px_rgba(1,65,135,0.7)]"
            >
              Solicitar análise gratuita
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/"
              hash="metodologia"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 px-6 py-3.5 font-semibold text-foreground hover:border-brand/60 hover:bg-white/[0.03] transition-all"
            >
              Ver metodologia
            </Link>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="relative py-16 md:py-24 bg-black/30">
        <div className="mx-auto max-w-5xl px-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">
            Módulos técnicos
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            Conteúdo profundo, execução cirúrgica.
          </h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {modules.map((m, i) => (
              <article
                key={m.title}
                className="glass glass-hover relative overflow-hidden rounded-3xl p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand/15 text-brand ring-1 ring-brand/30 text-sm font-bold">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <Check className="h-4 w-4 text-brand" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold leading-tight">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {m.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
      <Footer />
      <Toaster theme="dark" position="top-center" />
    </main>
  );
}
