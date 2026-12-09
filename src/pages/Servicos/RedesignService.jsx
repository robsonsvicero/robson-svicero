import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import { Link } from "react-router-dom";
import CTA from "../../components/CTA/CTA.jsx";
import ClaroDiagnosticForm from "../../sections/ClaroDiagnosticForm/ClaroDiagnosticForm.jsx";
import Layout from "../../components/layout/Layout/Layout.jsx";
import SEO from "../../components/seo/SEO.jsx";
import Button from "../../components/ui/Button/Button.jsx";
import Card from "../../components/ui/Card/Card.jsx";
import Faq from "../../sections/Faq/Faq.jsx";
import {
  SearchCheck,
  LayoutTemplate,
  Route,
  Smartphone,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  Wrench,
  Hammer,
  Globe,
  RefreshCw,
  Puzzle,
} from "lucide-react";
import { contactLinks, pageCtaContent, routes } from "../../content/siteContent.js";
import { absoluteUrl } from "../../utils/seo.js";

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

const signs = [
  {
    title: "Sua empresa mudou",
    description:
      "Seus serviços, seu posicionamento ou sua forma de trabalhar evoluíram, mas o site continua apresentando uma versão antiga do negócio.",
  },
  {
    title: "As informações estão confusas",
    description:
      "O visitante tem dificuldade para entender o que você oferece e encontrar o que procura.",
  },
  {
    title: "O contato não é simples",
    description:
      "As formas de falar com sua empresa não estão claras ou são difíceis de encontrar.",
  },
  {
    title: "A experiência está ultrapassada",
    description:
      "A navegação é pouco intuitiva ou o site não funciona bem em celulares.",
  },
  {
    title: "O site não transmite confiança",
    description:
      "A apresentação não corresponde à qualidade e à experiência que sua empresa oferece.",
  },
];

const decisions = [
  {
    icon: CheckCircle2,
    title: "Manter",
    description:
      "Elementos, conteúdos e estruturas que continuam atendendo aos objetivos do negócio.",
  },
  {
    icon: Wrench,
    title: "Corrigir",
    description:
      "Pontos que geram dúvidas, dificultam a navegação ou prejudicam a experiência do visitante.",
  },
  {
    icon: Hammer,
    title: "Reconstruir",
    description:
      "Partes da estrutura que precisam ser reorganizadas para atender às necessidades atuais da empresa.",
  },
];

const claroCriteria = [
  {
    title: "Clareza",
    description:
      "O visitante entende o que sua empresa oferece, para quem e quais benefícios pode encontrar?",
  },
  {
    title: "Legitimidade",
    description:
      "As informações e evidências apresentadas ajudam a transmitir confiança e credibilidade?",
  },
  {
    title: "Acessibilidade",
    description:
      "As pessoas conseguem compreender, navegar e utilizar o site com autonomia?",
  },
  {
    title: "Relevância",
    description:
      "O conteúdo responde às dúvidas e necessidades de quem visita sua página?",
  },
  {
    title: "Orientação",
    description:
      "O site conduz o visitante de maneira clara até o próximo passo?",
  },
];

const deliverables = [
  {
    icon: SearchCheck,
    title: "Análise da experiência atual",
    description:
      "Avaliação da estrutura, da navegação, das informações e dos pontos de contato do site.",
  },
  {
    icon: Route,
    title: "Planejamento das melhorias",
    description:
      "Definição do que deve ser mantido, corrigido ou reconstruído, com prioridades claras.",
  },
  {
    icon: LayoutTemplate,
    title: "Organização das páginas",
    description:
      "Arquitetura da informação e hierarquia de conteúdo conforme as necessidades do projeto.",
  },
  {
    icon: Smartphone,
    title: "Atualização da interface",
    description:
      "Uma experiência responsiva, pensada para facilitar a navegação em celulares e computadores.",
  },
  {
    icon: ShieldCheck,
    title: "Cuidados com SEO",
    description:
      "Atenção à estrutura das páginas, aos metadados e à preservação de URLs quando aplicável.",
  },
  {
    icon: Rocket,
    title: "Implementação e publicação",
    description:
      "Desenvolvimento, testes das páginas acordadas e publicação do site atualizado.",
  },
];

const stages = [
  {
    number: "01",
    title: "Entendimento",
    description:
      "Conversamos sobre sua empresa, o momento atual do negócio e o que você espera melhorar com o site.",
  },
  {
    number: "02",
    title: "Diagnóstico",
    description:
      "Analisamos a presença digital existente com base nos princípios do método C.L.A.R.O.",
  },
  {
    number: "03",
    title: "Planejamento",
    description:
      "Definimos o que será mantido, corrigido ou reconstruído e organizamos as prioridades do projeto.",
  },
  {
    number: "04",
    title: "Design e desenvolvimento",
    description:
      "As melhorias planejadas são transformadas em uma nova experiência, com interface responsiva e implementação.",
  },
  {
    number: "05",
    title: "Publicação",
    description:
      "Após a aprovação, o novo site é publicado e passa a representar a evolução da sua presença digital.",
  },
];

const faqs = [
  {
    question: "Quando devo considerar um redesign?",
    answer:
      "Quando o site deixa de representar a empresa, apresenta informações desatualizadas, dificulta a navegação ou não oferece uma experiência adequada aos visitantes.",
  },
  {
    question: "Preciso reconstruir meu site inteiro?",
    answer:
      "Não necessariamente. A análise inicial ajuda a identificar o que pode ser mantido, o que precisa de ajustes e quais partes precisam ser reconstruídas.",
  },
  {
    question: "O redesign ajuda no SEO?",
    answer:
      "O projeto considera a organização das páginas, a estrutura do conteúdo e aspectos essenciais de SEO. Essas melhorias contribuem para uma presença mais organizada nos mecanismos de busca, mas não garantem posições específicas.",
  },
  {
    question: "Meu domínio será mantido?",
    answer:
      "Sempre que possível, o domínio existente será preservado. O registro fica em nome do cliente, que permanece responsável pelas renovações.",
  },
  {
    question: "A hospedagem está incluída?",
    answer:
      "A hospedagem faz parte do serviço opcional de manutenção, que pode ser contratado separadamente.",
  },
  {
    question: "Quantas revisões estão incluídas?",
    answer:
      "O projeto contempla duas rodadas de revisão, conforme o escopo aprovado.",
  },
  {
    question: "As integrações estão incluídas?",
    answer:
      "As integrações necessárias são identificadas durante o planejamento e apresentadas na proposta com seus respectivos custos.",
  },
  {
    question: "Quanto custa um redesign?",
    answer:
      "O investimento depende das condições do site atual, das melhorias necessárias e do escopo definido. Após entender o projeto, apresento uma proposta com os serviços e custos envolvidos.",
  },
  {
    question: "Qual é o prazo para concluir o projeto?",
    answer:
      "O prazo depende da quantidade de páginas, das melhorias previstas e da agilidade nas aprovações. Ele é definido na proposta, depois da análise do site atual.",
  },
];

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

function whatsappLink(message) {
  try {
    const url = new URL(contactLinks.whatsapp);
    url.searchParams.set("text", message);
    return url.toString();
  } catch {
    return contactLinks.whatsapp;
  }
}

function createRedesignSchema() {
  const pageUrl = absoluteUrl(routes.redesignService);
  const providerId = `${absoluteUrl("/")}#professional-service`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Redesign de sites",
        serviceType: "Redesign de sites institucionais e landing pages",
        description:
          "Análise, planejamento e atualização de sites existentes para melhorar a apresentação do negócio e a experiência dos visitantes.",
        provider: { "@id": providerId },
        areaServed: ["São Paulo", "Brasil"],
        url: pageUrl,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Redesign de Sites | Robson Svicero",
        description:
          "Redesign de sites para empresas que precisam atualizar sua presença digital, melhorar a experiência dos visitantes e facilitar o contato.",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function RedesignService() {
  return (
    <>
      <SEO
        title="Redesign de Sites Profissionais | Robson Svicero"
        description="Redesign de sites para empresas que precisam atualizar sua presença digital, melhorar a experiência dos visitantes e facilitar o contato."
        keywords="redesign de sites, reformulação de sites, atualização de sites, redesign de site empresarial"
        path={routes.redesignService}
        structuredData={createRedesignSchema()}
      />

      <Layout>
        {/* 1. Hero */}
        <ScrollReveal as="section" className="section service-hero" aria-labelledby="redesign-title">
          <div className="container service-landing-hero-grid">
            <div className="stack" style={{ gap: "var(--space-5)" }}>
              <p className="eyebrow">Serviços • Redesign</p>
              <h1 id="redesign-title">Seu site ainda representa o valor do seu negócio?</h1>
              <p className="lead">
                Seu negócio evoluiu, mas seu site continua apresentando uma imagem antiga? Um site
                que não acompanha essa evolução pode transmitir uma percepção diferente daquela
                que você deseja construir.
              </p>
              <p>
                O redesign começa entendendo o que precisa melhorar para que sua presença digital
                represente melhor sua empresa e facilite o contato com seus clientes.
              </p>
              <div className="hero-cta">
                <Button
                  href={whatsappLink("Olá! Quero conversar sobre o redesign do meu site.")}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Vamos conversar sobre meu site
                </Button>
                <Button as={Link} to="#metodo-claro" variant="secondary">
                  Entenda como funciona
                </Button>
              </div>
            </div>

            <figure className="service-landing-visual" aria-hidden="true">
              <div className="service-landing-window">
                <div className="service-landing-window-bar">
                  <span className="service-landing-dot service-landing-dot--red" />
                  <span className="service-landing-dot service-landing-dot--yellow" />
                  <span className="service-landing-dot service-landing-dot--green" />
                  <span className="service-landing-url">seusite.com.br</span>
                </div>
                <div className="service-landing-screen">
                  <div className="service-landing-main">
                    <span className="service-landing-kicker">Redesign</span>
                    <div className="service-landing-line service-landing-line--xl" />
                    <div className="service-landing-line service-landing-line--lg" />
                    <div className="service-landing-actions">
                      <span className="service-landing-pill" />
                      <span className="service-landing-pill service-landing-pill--ghost" />
                    </div>
                    <div className="service-landing-metrics">
                      <span>Clareza</span>
                      <span>Experiência</span>
                      <span>Orientação</span>
                    </div>
                  </div>
                  <div className="service-landing-side">
                    <div className="service-landing-card service-landing-card--accent">
                      <span>Manter</span>
                      <strong>O que funciona</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Corrigir</span>
                      <strong>O que precisa melhorar</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Reconstruir</span>
                      <strong>O que precisa evoluir</strong>
                    </div>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </ScrollReveal>

        {/* 2. Quando faz sentido */}
        <ScrollReveal as="section" className="section landing-includes-section" aria-labelledby="redesign-signs-title">
          <div className="container stack landing-includes-container" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="Quando faz sentido"
              title="Seu site pode estar precisando de mais do que uma mudança visual"
              subtitle="Alguns sinais mostram que chegou a hora de rever sua presença digital."
              id="redesign-signs-title"
              align="center"
              className="landing-includes-header"
            />
            <ul className="grid-3 landing-includes-grid" role="list" style={{ listStyle: "none", padding: 0 }}>
              {signs.map((sign) => (
                <li key={sign.title}>
                  <Card className="feature landing-includes-card" style={{ height: "100%" }}>
                    <h3>{sign.title}</h3>
                    <p>{sign.description}</p>
                  </Card>
                </li>
              ))}
            </ul>
            <p className="page-description" style={{ textAlign: "center" }}>
              Nem sempre é necessário começar do zero. O primeiro passo é entender o que realmente
              precisa mudar.
            </p>
          </div>
        </ScrollReveal>

        {/* 3. Método C.L.A.R.O. */}
        <ScrollReveal as="section" id="metodo-claro" className="section landing-deliverables-section" aria-labelledby="redesign-claro-title">
          <div className="container stack" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="Diagnóstico estratégico"
              title="Antes de reconstruir, precisamos entender o que melhorar"
              subtitle="O redesign começa com uma análise da experiência atual. Utilizo o método C.L.A.R.O. para avaliar cinco aspectos fundamentais da presença digital."
              id="redesign-claro-title"
              align="center"
            />
            <div className="grid-3 landing-includes-grid" role="list">
              {claroCriteria.map((item) => (
                <Card className="feature landing-includes-card" key={item.title} role="listitem">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </Card>
              ))}
            </div>
            <p className="page-description" style={{ textAlign: "center" }}>
              A confiança aumenta na mesma proporção em que as dúvidas diminuem. Essa
              análise ajuda a identificar oportunidades e definir prioridades para a
              evolução do site.{" "}
              <Link to="#diagnostico-claro">Solicite o diagnóstico C.L.A.R.O.</Link>
            </p>
          </div>
        </ScrollReveal>

        {/* 4. Manter, corrigir ou reconstruir */}
        <ScrollReveal as="section" className="section landing-deliverables-section" aria-labelledby="redesign-decisions-title">
          <div className="container landing-deliverables-layout">
            <SectionHeader
              label="Plano de evolução"
              title="O que deve ser mantido, corrigido ou reconstruído?"
              subtitle="Um redesign bem planejado não significa mudar tudo. Significa entender o que funciona, reconhecer o que está prejudicando a experiência e direcionar os esforços para as melhorias necessárias."
              id="redesign-decisions-title"
              align="left"
              className="landing-deliverables-header"
              style={{ marginBottom: 0 }}
            />
            <div className="landing-deliverables-grid" role="list" aria-label="Critérios de decisão do redesign">
              {decisions.map((item) => {
                const Icon = item.icon;
                return (
                  <Card className="landing-deliverable-card" key={item.title} role="listitem">
                    <div className="landing-deliverable-topline">
                      <span className="landing-deliverable-icon" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.8} />
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* 5. Entregáveis */}
        <ScrollReveal as="section" className="section landing-includes-section" aria-labelledby="redesign-deliverables-title">
          <div className="container stack landing-includes-container" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="O que pode fazer parte"
              title="Um projeto direcionado às necessidades do seu negócio"
              subtitle="O escopo é definido conforme a análise do site e os objetivos do negócio. Entre as melhorias que podem ser contempladas estão:"
              id="redesign-deliverables-title"
              align="center"
              className="landing-includes-header"
            />
            <div className="grid-3 landing-includes-grid" role="list">
              {deliverables.map((item) => {
                const Icon = item.icon;
                return (
                  <Card className="feature landing-includes-card" key={item.title} role="listitem">
                    <span className="landing-includes-icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* 6. Processo */}
        <ScrollReveal as="section" className="section process-section--creation landing-how-it-works-section" aria-labelledby="redesign-stages-title">
          <div className="container grid-1-2">
            <SectionHeader
              label="Como funciona"
              title="Um processo organizado, do diagnóstico à publicação."
              subtitle="Cada etapa é alinhada com você para transformar a análise em melhorias concretas para seu site."
              id="redesign-stages-title"
              align="left"
              style={{ marginBottom: 0 }}
            />
            <ol className="process-list" aria-label="Etapas do redesign de sites">
              {stages.map((stage) => (
                <li className="process-item" key={stage.number}>
                  <span className="num" aria-hidden="true">{stage.number}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </ScrollReveal>

        {/* 7. Condições e transparência */}
        <ScrollReveal as="section" className="section landing-deliverables-section redesign-transparency-section" aria-labelledby="redesign-conditions-title">
          <div className="container stack landing-transparency-container" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="Transparência"
              title="Condições claras desde o início"
              subtitle="O escopo e as condições são apresentados antes do início do trabalho, para que você saiba o que está previsto no projeto."
              id="redesign-conditions-title"
              align="center"
            />
            <div className="grid-3 landing-includes-grid" role="list">
              <Card className="feature landing-includes-card" role="listitem">
                <Globe size={24} strokeWidth={1.8} aria-hidden="true" />
                <h3>Domínio em seu nome</h3>
                <p>
                  O domínio é registrado em nome do cliente, que permanece como titular e
                  responsável pelas renovações.
                </p>
              </Card>
              <Card className="feature landing-includes-card" role="listitem">
                <RefreshCw size={24} strokeWidth={1.8} aria-hidden="true" />
                <h3>Duas rodadas de revisão</h3>
                <p>O projeto contempla duas rodadas de revisão, conforme o escopo aprovado.</p>
              </Card>
              <Card className="feature landing-includes-card" role="listitem">
                <Puzzle size={24} strokeWidth={1.8} aria-hidden="true" />
                <h3>Integrações sob orçamento</h3>
                <p>
                  As integrações necessárias são identificadas e apresentadas na proposta com
                  seus respectivos custos.
                </p>
              </Card>
            </div>
            <p className="page-description" style={{ textAlign: "center" }}>
              A hospedagem faz parte do serviço opcional de manutenção, que pode ser contratado
              separadamente.
            </p>
          </div>
        </ScrollReveal>

        {/* 8. Dúvidas frequentes: mantém o componente e o padrão visual do projeto */}
        <ScrollReveal id="redesign-faq">
          <Faq
            content={{
              eyebrow: "Dúvidas frequentes",
              title: "Perguntas sobre o redesign",
              lead: "Informações importantes sobre diagnóstico, escopo, domínio, hospedagem e funcionamento do projeto.",
              questions: faqs,
            }}
            id="redesign-faq"
            titleId="redesign-faq-title"
          />
        </ScrollReveal>

        {/* 9. Diagnóstico C.L.A.R.O. */}
        <ScrollReveal>
          <ClaroDiagnosticForm />
        </ScrollReveal>

        <ScrollReveal>
          <CTA content={pageCtaContent.redesignService} titleId="redesign-service-cta-title" />
        </ScrollReveal>
      </Layout>
    </>
  );
}
