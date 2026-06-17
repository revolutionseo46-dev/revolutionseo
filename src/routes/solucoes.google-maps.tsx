import { createFileRoute } from "@tanstack/react-router";
import { Map } from "lucide-react";
import { SolutionPage } from "@/components/site/SolutionPage";

export const Route = createFileRoute("/solucoes/google-maps")({
  head: () => ({
    meta: [
      { title: "Gestão de Google Meu Negócio & Maps — Revolution SEO" },
      {
        name: "description",
        content:
          "Apareça no Pack Local do Google Maps, domine busca por proximidade e triplique seus contatos diários com gestão ativa de GMB.",
      },
      { property: "og:title", content: "Gestão de Google Meu Negócio & Maps — Revolution SEO" },
      {
        property: "og:description",
        content:
          "Categorização cirúrgica, geotagging, engenharia de reviews e postagens estratégicas para liderar o mapa.",
      },
      { property: "og:url", content: "https://revolutionseo.com.br/solucoes/google-maps" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://revolutionseo.com.br/solucoes/google-maps" }],
  }),
  component: Page,
});

function Page() {
  return (
    <SolutionPage
      eyebrow="Google Meu Negócio & Maps"
      icon={Map}
      title={
        <>
          Apareça no <span className="text-brand">Pack Local do Google Maps</span> e triplique seus contatos diários.
        </>
      }
      intro="Mais de 50% de todas as pesquisas no Google têm intenção local imediata. Se sua empresa não está entre as 3 principais posições do mapa quando alguém busca ‘perto de mim’, você está invisível. O posicionamento no Google Meu Negócio é a ferramenta mais rápida e poderosa para atrair clientes qualificados, prontos para fechamento ou visita imediata. Através de um trabalho contínuo de otimização dos fatores orgânicos locais, garantimos que sua marca se destaque das concorrentes, coletando mais cliques em rotas, visitas ao site e ligações diretas."
      modules={[
        {
          title: "Relevância e Categorização Cirúrgica",
          body: "Auditamos e configuramos categorias principais e secundárias com precisão milimétrica. Alinhamos a descrição corporativa com palavras-chave transacionais de maior peso e estruturamos a lista de produtos e serviços com preços, benefícios e diferenciais competitivos.",
        },
        {
          title: "Geolocalização Avançada (Sinais de Proximidade)",
          body: "Otimizamos metadados das imagens institucionais (geotagging) para provar aos algoritmos a presença física real da empresa na região desejada. Mapeamos áreas de cobertura para expandir o raio de visualização do seu pin no Google Maps.",
        },
        {
          title: "Reputação Ativa e Engenharia de Reviews",
          body: "Estratégias para incentivar clientes a deixarem depoimentos 5 estrelas com termos-chave estratégicos do negócio. Respondemos cada comentário aplicando inteligência semântica, aumentando drasticamente a pontuação de autoridade do perfil perante o Google.",
        },
        {
          title: "Métricas de Negócio e Postagens Estratégicas",
          body: "Perfil ativo com publicações semanais de ofertas, atualizações, fotos de bastidores e novidades. Monitoramos o painel de dados — ligações, rotas, palavras-chave de descoberta — para melhorias contínuas de posicionamento.",
        },
      ]}
    />
  );
}
