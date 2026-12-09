import { useEffect } from "react";
import Layout from "../../components/layout/Layout/Layout.jsx";
import SEO from "../../components/seo/SEO.jsx";
import homeSchemaJson from "../../data/home-schema.jsonld?raw";
import HomeNarrative from "../../sections/HomeNarrative/HomeNarrative.jsx";
import Hero from "../../sections/Hero/Hero.jsx";
import HomeCta from "../../sections/HomeCta/HomeCta.jsx";
import Projects from "../../sections/Projects/Projects.jsx";
import Services from "../../sections/Services/Services.jsx";
import Testimonials from "../../sections/Testimonials/Testimonials.jsx";
import LatestArticles from "../../sections/LatestArticles/LatestArticles.jsx";

const homeSchema = JSON.parse(homeSchemaJson);

export default function Home() {
  useEffect(() => {
    const modelContext = navigator.modelContext;
    if (!modelContext?.registerTool) return undefined;

    return modelContext.registerTool({
      name: "get-site-services",
      description: "Apresenta as soluções de sites profissionais e automações inteligentes oferecidas por Robson Svicero.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: async () => ({
        content: [{ type: "text", text: "Criação de sites profissionais, landing pages, redesign e automações inteligentes para atendimento. Contato: ola@robsonsvicero.com.br." }],
      }),
    });
  }, []);

  return (
    <>
      <SEO
        title="Robson Svicero | Sites e Automações Inteligentes"
        description="Criação de sites profissionais e automações inteligentes para pequenos negócios. Soluções digitais pensadas para melhorar sua presença e seu atendimento."
        path="/"
        structuredData={homeSchema}
      />
      <Layout mainProps={{ id: "inicio" }}>
        <Hero />
        <Services />
        <HomeNarrative />
        <Projects />
        <Testimonials />
        <LatestArticles />
        <HomeCta />
      </Layout>
    </>
  );
}
