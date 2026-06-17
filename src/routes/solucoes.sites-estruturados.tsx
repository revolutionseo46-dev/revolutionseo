import { createFileRoute } from "@tanstack/react-router";
import { Code2 } from "lucide-react";
import { SolutionPage } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solucoes/sites-estruturados")({
  head: () => ({
    meta: [
      { title: "Criação de Sites Estruturados — Revolution SEO" },
      {
        name: "description",
        content:
          "Web design premium, código limpo e SEO técnico. Sites rápidos, responsivos e prontos para o topo do Google e das IAs.",
      },
      { property: "og:title", content: "Criação de Sites Estruturados — Revolution SEO" },
      {
        property: "og:description",
        content:
          "Core Web Vitals, estrutura semântica para GEO e UI/UX premium em cada linha de código.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/solucoes/sites-estruturados" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/solucoes/sites-estruturados" }],
  }),
  component: Page,
});

function Page() {
  return (
    <SolutionPage
      eyebrow="Sites Estruturados"
      icon={Code2}
      title={
        <>
          Ecossistemas digitais de elite:{" "}
          <span className="text-brand">código limpo, design impecável</span> e estrutura pronta para o topo.
        </>
      }
      intro="Um site profissional moderno cumpre duas missões obrigatórias: encantar o usuário humano com uma experiência de navegação memorável e ser facilmente decifrado pelas inteligências artificiais — ChatGPT, Gemini, Perplexity — e pelo robô clássico do Google. Na Revolution SEO, não desenvolvemos apenas layouts: criamos ferramentas robustas de captação de negócios. Cada linha de código é revisada, cada elemento de design é testado e a performance é otimizada para passar nos testes de velocidade mais rigorosos do mercado."
      modules={[
        {
          title: "Web Design Responsivo & UI/UX Avançado",
          body: "Designs exclusivos focados no comportamento do usuário. A interface se adapta perfeitamente a mobile, tablet e telas retina, mantendo consistência visual, legibilidade das fontes e posicionamento de CTAs para maximizar conversão.",
        },
        {
          title: "Otimização de Core Web Vitals",
          body: "O Google pune sites lentos. Priorizamos LCP, FID e CLS com compactação de imagens em WebP/AVIF, minificação de CSS/JS, carregamento assíncrono e cache de servidor — velocidade extrema do primeiro paint ao último script.",
        },
        {
          title: "Estruturação Semântica para IA e GEO",
          body: "Seu site nasce preparado para a nova era da internet. Estruturamos textos com dados semânticos organizados, permitindo que LLMs leiam, processem, citem e sugiram sua empresa como a melhor recomendação em conversas de IA generativa.",
        },
        {
          title: "Segurança, Indexação e Redirecionamentos",
          body: "Protocolos rígidos de SSL (HTTPS), sitemaps XML dinâmicos, arquivos de instrução de rastreamento personalizados e blindagem contra erros 404 — garantindo transição fluida mesmo na reformulação de um site legado.",
        },
      ]}
    />
  );
}
