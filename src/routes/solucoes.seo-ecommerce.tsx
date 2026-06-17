import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { SolutionPage } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solucoes/seo-ecommerce")({
  head: () => ({
    meta: [
      { title: "SEO para E-commerce — Revolution SEO" },
      {
        name: "description",
        content:
          "Acelere o faturamento orgânico do seu e-commerce e reduza a dependência de Ads. Arquitetura, On-Page, Schema e SEO sazonal de alta performance.",
      },
      { property: "og:title", content: "SEO para E-commerce — Revolution SEO" },
      {
        property: "og:description",
        content:
          "Engenharia de SEO para lojas virtuais: produtos, categorias e crawl budget otimizados para ROI previsível.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/solucoes/seo-ecommerce" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/solucoes/seo-ecommerce" }],
  }),
  component: Page,
});

function Page() {
  return (
    <SolutionPage
      eyebrow="SEO para E-commerce"
      icon={ShoppingBag}
      title={
        <>
          Acelere o faturamento orgânico do seu e-commerce e{" "}
          <span className="text-brand">quebre a dependência do CPC</span>.
        </>
      }
      intro="Seu e-commerce não pode depender exclusivamente de anúncios pagos para sobreviver. Enquanto o leilão do Meta Ads e do Google Ads fica mais caro a cada minuto, o tráfego orgânico estruturado constrói um ativo digital previsível, duradouro e escalável. Mais de 80% das jornadas de compra começam com uma pesquisa detalhada — se sua loja não aparece nas primeiras posições para termos comerciais e transacionais, você está entregando os clientes mais qualificados para a concorrência. Na Revolution SEO, aplicamos engenharia de dados para mapear o funil de comportamento do seu consumidor, garantindo que suas páginas de produto sejam a resposta definitiva dos algoritmos."
      modules={[
        {
          title: "Arquitetura de Informação e Linkagem Interna",
          body: "Estruturamos a árvore de categorias, subcategorias e menus institucionais para que o Googlebot rastreie e indexe todas as páginas com o menor esforço possível. Criamos uma malha de links internos que distribui a autoridade do domínio (link juice) diretamente para os produtos mais lucrativos.",
        },
        {
          title: "Otimização Semântica de Páginas de Produto (On-Page)",
          body: "Eliminamos descrições genéricas de fabricante que causam conteúdo duplicado. Desenvolvemos textos persuasivos focados em dores reais do cliente, ricos em long tail, com títulos H1/H2/H3 cirúrgicos e Schema Markup de produto exibindo preço, estoque e avaliações direto na SERP.",
        },
        {
          title: "Engenharia de Filtros e Crawl Budget",
          body: "Lojas sofrem com páginas canibalizadas por filtros de cor, tamanho e preço. Implementamos canonical tags corretas e diretivas no robots.txt para otimizar o orçamento de rastreamento, garantindo que apenas as páginas que geram faturamento real sejam indexadas.",
        },
        {
          title: "SEO Sazonal de Alta Performance",
          body: "Planejamos e indexamos páginas de categorias para Black Friday, Natal e Dia dos Namorados com meses de antecedência. Quando o tráfego dispara na data, sua loja já está consolidada na primeira posição orgânica, capturando leads sem inflação de lances no Ads.",
        },
      ]}
    />
  );
}
