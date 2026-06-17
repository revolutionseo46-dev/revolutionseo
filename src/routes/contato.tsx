import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { ContactForm } from "@/components/site/ContactForm";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Revolution SEO" },
      {
        name: "description",
        content:
          "Fale com a Revolution SEO por e-mail, WhatsApp ou pelo formulário. Receba uma análise gratuita do seu cenário de SEO em até 48h.",
      },
      { property: "og:title", content: "Contato — Revolution SEO" },
      {
        property: "og:description",
        content: "E-mail, WhatsApp e formulário para falar com a equipe Revolution SEO.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/contato" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/contato" }],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="relative pt-36 pb-12 md:pt-44 md:pb-16 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand/20 via-background to-background" />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[40rem] rounded-full bg-brand/30 blur-3xl -z-10" />
          <div className="mx-auto max-w-6xl px-4 text-center">
            <span className="text-xs uppercase tracking-[0.25em] text-brand font-semibold">Contato</span>
            <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-6xl">
              Vamos começar a sua <span className="text-brand">Revolução</span>.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-muted-foreground">
              Escolha o canal que preferir ou envie sua solicitação pelo formulário.
              Respondemos em até 24h úteis.
            </p>
          </div>
        </section>

        <section className="pb-12">
          <div className="mx-auto max-w-6xl px-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href="mailto:contato@revolutionseo.com.br"
              className="glass glass-hover rounded-3xl p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">E-mail</h3>
              <p className="mt-1 text-sm text-muted-foreground">contato@revolutionseo.com.br</p>
            </a>
            <a
              href="https://api.whatsapp.com/send?phone=5511962099420&text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20Revolution%20SEO"
              target="_blank"
              rel="noopener noreferrer"
              className="glass glass-hover rounded-3xl p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-green-500/15 text-green-400 ring-1 ring-green-500/30">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">WhatsApp</h3>
              <p className="mt-1 text-sm text-muted-foreground">+55 (11) 96209-9420</p>
            </a>
            <div className="glass rounded-3xl p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">Localização</h3>
              <p className="mt-1 text-sm text-muted-foreground">São Paulo • Brasil<br />Atendimento 100% online</p>
            </div>
            <div className="glass rounded-3xl p-6">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">Horário</h3>
              <p className="mt-1 text-sm text-muted-foreground">Seg a Sex<br />09h às 19h</p>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Toaster theme="dark" position="top-center" />
    </div>
  );
}
