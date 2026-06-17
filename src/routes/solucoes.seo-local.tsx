import { createFileRoute } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { SolutionPage } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solucoes/seo-local")({
  head: () => ({
    meta: [
      { title: "LP Local & SEO Regional — Revolution SEO" },
      {
        name: "description",
        content:
          "Domine cidades, regiões e estados com Landing Pages geolocalizadas de alta conversão e estratégia hyperlocal.",
      },
      { property: "og:title", content: "LP Local & SEO Regional — Revolution SEO" },
      {
        property: "og:description",
        content:
          "Capture demanda regional com páginas únicas, CRO em tempo real e clusters de conteúdo local.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/solucoes/seo-local" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/solucoes/seo-local" }],
  }),
  component: Page,
});

function Page() {
  return (
    <SolutionPage
      eyebrow="LP Local & SEO Regional"
      icon={MapPin}
      title={
        <>
          Domine cidades, regiões e estados com{" "}
          <span className="text-brand">Landing Pages geolocalizadas</span> de alta conversão.
        </>
      }
      intro="O comportamento do consumidor mudou: quando ele precisa de uma solução urgente ou de um prestador de serviços corporativos, adiciona o nome da cidade ou região na busca orgânica — 'Consultoria de SEO em São Paulo', 'Aluguel de Caçamba em Campinas'. A estratégia de LP Local da Revolution SEO cria uma barreira de entrada intransponível para seus concorrentes. Construímos páginas de vendas únicas, hiper-focadas na conversão imediata, desenhadas especificamente para capturar a demanda de microrregiões estratégicas."
      modules={[
        {
          title: "Mapeamento de Termos Transacionais Regionais",
          body: "Análise minuciosa de mercado para identificar variações de termos com alto volume por estado ou município. Cruzamos intenção informativa (‘como resolver X’) com intenção comercial (‘empresa de X na cidade Y’) para cercar todo o comportamento regional do usuário.",
        },
        {
          title: "Conteúdo Contextualizado por Região",
          body: "Cada Landing Page Local é personalizada com gatilhos de autoridade locais, mapas embutidos, depoimentos de clientes daquela região e comunicação direta que resolve o problema do público-alvo da localidade. Sem replicação automática — relevância local legítima.",
        },
        {
          title: "Otimização de Conversão (CRO) em Tempo Real",
          body: "Tráfego sem conversão é vaidade. Interfaces com carregamento instantâneo, CTAs posicionados na dobra principal para chamadas telefônicas, formulários de qualificação integrados ao CRM e redirecionamento direto para o WhatsApp da equipe comercial regional.",
        },
        {
          title: "Clusters de Conteúdo Regional",
          body: "Fortalecemos a LP principal com conteúdos de suporte que resolvem dúvidas sobre impostos regionais, logística, prazos de entrega e regulamentações específicas de cada estado — gerando autoridade máxima para o algoritmo do Google.",
        },
      ]}
    />
  );
}
