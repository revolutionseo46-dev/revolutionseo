import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { LogoCloud } from "@/components/site/LogoCloud";
import { GeoSection } from "@/components/site/GeoSection";
import { Solutions } from "@/components/site/Solutions";
import { Methodology } from "@/components/site/Methodology";
import { Results } from "@/components/site/Results";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Revolution SEO — A revolução do tráfego orgânico" },
      { name: "description", content: "Agência de SEO e GEO focada em ROI. Coloque sua empresa no topo do Google e na resposta das IAs (ChatGPT, Gemini, Claude)." },
      { property: "og:title", content: "Revolution SEO — A revolução do tráfego orgânico" },
      { property: "og:description", content: "Estratégia de SEO focada em ROI e faturamento previsível. SEO + GEO para Google e IAs generativas." },
      { property: "og:url", content: "https://revolutionseo.com.br/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <LogoCloud />
      <GeoSection />
      <Solutions />
      <Methodology />
      <Results />
      <ContactForm />
      <Footer />
      <WhatsAppFloat />
      <Toaster theme="dark" position="top-center" />
    </main>
  );
}
