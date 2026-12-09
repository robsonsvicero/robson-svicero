import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout/Layout.jsx";
import SEO from "../../components/seo/SEO.jsx";
import Button from "../../components/ui/Button/Button.jsx";
import Card from "../../components/ui/Card/Card.jsx";
import {
  Target,
  LayoutTemplate,
  MessageCircle,
  Smartphone,
  FileText,
  Palette,
  Globe,
  RefreshCw,
  Puzzle,
} from "lucide-react";
import { contactLinks, routes } from "../../content/siteContent.js";
import { absoluteUrl } from "../../utils/seo.js";

const useCases = [
  {
    title: "Divulgação de serviços",
    description:
      "Apresente um serviço específico, seus benefícios e as formas de contratação.",
  },
  {
    title: "Campanhas e anúncios",
    description:
      "Direcione visitantes para uma página criada especialmente para a campanha.",
  },
  {
    title: "Lançamentos",
    description:
      "Organize as informações de um produto, serviço ou novidade em um único lugar.",
  },
  {
    title: "Captação de contatos",
    description:
      "Facilite o envio de mensagens, solicitações de orçamento ou preenchimento de formulários.",
  },
  {
    title: "Ofertas específicas",
    description:
      "Concentre a comunicação em uma proposta comercial e deixe claro qual é o próximo passo.",
  },
];

const pillars = [
  {
    icon: MessageCircle,
    title: "Oferta bem apresentada",
    description:
      "Organizamos as informações para destacar o que está sendo oferecido, para quem e quais necessidades atende.",
  },
  {
    icon: FileText,
    title: "Conteúdo organizado",
    description:
      "A sequência das informações acompanha a jornada de decisão do visitante e apresenta os pontos importantes no momento certo.",
  },
  {
    icon: Palette,
    title: "Design e hierarquia visual",
    description:
      "Títulos, imagens, cores e elementos visuais trabalham juntos para facilitar a leitura e destacar o que é relevante.",
  },
  {
    icon: Target,
    title: "Chamadas para ação",
    description:
      "Botões e formulários são posicionados para facilitar o contato, a solicitação de orçamento ou outra ação definida.",
  },
  {
    icon: Smartphone,
    title: "Experiência em qualquer dispositivo",
    description:
      "A página é planejada para funcionar bem em computadores, tablets e smartphones.",
  },
];

const deliverables = [
  {
    icon: Target,
    title: "Entendimento da oferta",
    description:
      "Levantamento das informações, diferenciais, público e objetivo da página.",
  },
  {
    icon: FileText,
    title: "Estruturação da mensagem",
    description:
      "Organização das informações e apoio na construção dos textos com base no conteúdo fornecido pelo cliente.",
  },
  {
    icon: LayoutTemplate,
    title: "Arquitetura da informação e design",
    description:
      "Definição da sequência das seções e criação de uma interface alinhada à identidade visual do negócio.",
  },
  {
    icon: Smartphone,
    title: "Desenvolvimento responsivo",
    description:
      "Construção da página para diferentes dispositivos, com os recursos definidos no projeto.",
  },
  {
    icon: Globe,
    title: "Domínio e publicação",
    description:
      "Registro do domínio em nome do cliente e preparação da página para publicação.",
  },
  {
    icon: RefreshCw,
    title: "Duas etapas de revisão",
    description:
      "Duas etapas para avaliar o projeto e solicitar ajustes dentro do escopo aprovado.",
  },
];

const stages = [
  {
    number: "01",
    title: "Entendimento",
    description:
      "Conversamos sobre seu negócio, sua oferta, o público e o objetivo da página.",
  },
  {
    number: "02",
    title: "Estruturação",
    description:
      "Organizamos as informações, definimos a sequência do conteúdo e trabalhamos a mensagem que será apresentada ao visitante.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Desenvolvo a interface considerando identidade visual, hierarquia das informações e experiência de navegação.",
  },
  {
    number: "04",
    title: "Desenvolvimento",
    description:
      "A página ganha forma e é preparada para funcionar em diferentes dispositivos, com os recursos definidos no projeto.",
  },
  {
    number: "05",
    title: "Revisão e publicação",
    description:
      "Você avalia o resultado, alinhamos as duas etapas de revisão previstas e preparamos a página para publicação.",
  },
];

const faqs = [
  {
    question: "Qual é a diferença entre uma Landing Page e um site institucional?",
    answer:
      "A landing page concentra as informações em uma oferta ou objetivo específico, como divulgar um serviço ou captar contatos. Já o site institucional apresenta a empresa de maneira mais ampla, reunindo informações sobre o negócio, seus serviços, diferenciais e canais de contato.",
  },
  {
    question: "Preciso entregar todos os textos prontos?",
    answer:
      "Não. Você fornece as informações sobre sua oferta, seus serviços, diferenciais e demais detalhes importantes. A partir disso, ajudo a organizar a mensagem, estruturar o conteúdo e desenvolver os textos da página. O objetivo é construir uma comunicação clara e coerente com seu negócio.",
  },
  {
    question: "Posso utilizar a Landing Page em campanhas de anúncios?",
    answer:
      "Sim. A página pode ser planejada para receber visitantes de campanhas no Google, Instagram, Facebook e outros canais. A gestão dos anúncios e o investimento em mídia são atividades separadas do desenvolvimento da página.",
  },
  {
    question: "A Landing Page pode ter formulário e botão de WhatsApp?",
    answer:
      "Sim. Podemos incluir formulários, botões de WhatsApp e outros recursos de contato. As integrações necessárias são avaliadas durante o planejamento e seus custos são apresentados na proposta.",
  },
  {
    question: "A página será adaptada para celulares?",
    answer:
      "Sim. O desenvolvimento considera diferentes tamanhos de tela, para que as informações e os recursos sejam apresentados de maneira adequada em computadores, tablets e smartphones.",
  },
  {
    question: "O domínio está incluso?",
    answer:
      "Sim. O domínio é registrado em nome do cliente, que será o titular e responsável pelas renovações. A disponibilidade do nome escolhido será verificada durante o projeto.",
  },
  {
    question: "A hospedagem está incluída?",
    answer:
      "A hospedagem faz parte do serviço de manutenção, que é opcional e pode ser contratado separadamente. Assim, você pode escolher se deseja contar com meu acompanhamento contínuo após a publicação da página.",
  },
  {
    question: "Posso solicitar alterações depois da publicação?",
    answer:
      "O projeto inclui duas etapas de revisão durante o desenvolvimento, com ajustes dentro do escopo aprovado. Atualizações posteriores podem ser realizadas por meio de uma contratação de manutenção ou novo orçamento.",
  },
  {
    question: "Uma Landing Page garante mais vendas ou contatos?",
    answer:
      "Não existe garantia de resultados. O desempenho depende de fatores como qualidade da oferta, público, preço, divulgação e condições do mercado. O papel da página é apresentar a proposta com clareza e oferecer uma experiência que facilite a ação desejada.",
  },
];

function createLandingPageSchema() {
  const pageUrl = absoluteUrl(routes.landingPageService);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Criação de Landing Page",
        serviceType: "Criação e desenvolvimento de landing pages",
        description:
          "Planejamento, estruturação de conteúdo, design e desenvolvimento de landing pages para campanhas, serviços e ofertas específicas.",
        provider: {
          "@type": "ProfessionalService",
          name: "Robson Svicero",
          url: absoluteUrl("/"),
        },
        areaServed: "Brasil",
        url: pageUrl,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Criação de Landing Page | Robson Svicero",
        description:
          "Criação de landing pages para campanhas, serviços e ofertas específicas. Páginas planejadas para apresentar sua proposta e facilitar o contato.",
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default function LandingPage() {
  return (
    <>
      <SEO
        title="Criação de Landing Page | Robson Svicero"
        description="Criação de landing pages para campanhas, serviços e ofertas específicas. Páginas planejadas para apresentar sua proposta e facilitar o contato."
        keywords="criação de landing page, landing page para campanhas, página de conversão, landing page para serviços, página para captar contatos"
        path={routes.landingPageService}
        structuredData={createLandingPageSchema()}
      />

      <Layout>
        <ScrollReveal as="section" className="section service-hero" aria-labelledby="landing-page-title">
          <div className="container service-landing-hero-grid">
            <div className="stack" style={{ gap: "var(--space-5)" }}>
              <p className="eyebrow">Serviços • Landing Page</p>
              <h1 id="landing-page-title">Uma página, uma oferta, um objetivo.</h1>
              <p className="lead">
                Uma landing page bem planejada apresenta sua oferta com clareza, destaca o que
                realmente importa e facilita o próximo passo do seu cliente.
              </p>
              <p>
                Desenvolvo páginas para campanhas, serviços e ofertas específicas, combinando
                organização da informação, design e experiência do usuário.
              </p>
              <div className="hero-cta">
                <Button href={contactLinks.whatsapp} target="_blank" rel="noreferrer noopener">
                  Vamos conversar sobre sua landing page
                </Button>
                <Button as={Link} to={routes.siteCreation} variant="secondary">
                  Conheça a criação de sites
                </Button>
              </div>
            </div>

            <figure className="service-landing-visual" aria-hidden="true">
              <div className="service-landing-window">
                <div className="service-landing-window-bar">
                  <span className="service-landing-dot service-landing-dot--red" />
                  <span className="service-landing-dot service-landing-dot--yellow" />
                  <span className="service-landing-dot service-landing-dot--green" />
                  <span className="service-landing-url">sua-oferta.com.br</span>
                </div>
                <div className="service-landing-screen">
                  <div className="service-landing-main">
                    <span className="service-landing-kicker">Sua oferta em destaque</span>
                    <div className="service-landing-line service-landing-line--xl" />
                    <div className="service-landing-line service-landing-line--lg" />
                    <div className="service-landing-actions">
                      <span className="service-landing-pill" />
                      <span className="service-landing-pill service-landing-pill--ghost" />
                    </div>
                    <div className="service-landing-metrics">
                      <span>Oferta</span>
                      <span>Informação</span>
                      <span>Ação</span>
                    </div>
                  </div>
                  <div className="service-landing-side">
                    <div className="service-landing-card service-landing-card--accent">
                      <span>Mensagem</span>
                      <strong>Clareza</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Experiência</span>
                      <strong>Organizada</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Próximo passo</span>
                      <strong>Contato</strong>
                    </div>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-includes-section" aria-labelledby="landing-use-cases-title">
          <div className="container stack landing-includes-container" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="Quando utilizar"
              title="Uma comunicação focada naquilo que você deseja apresentar."
              subtitle="Nem toda necessidade exige um site completo. Quando o objetivo é divulgar uma oferta específica, apresentar um serviço ou captar contatos, uma landing page pode ser o formato mais adequado."
              id="landing-use-cases-title"
              align="center"
              className="landing-includes-header"
            />
            <div className="grid-3 landing-includes-grid" role="list">
              {useCases.map((item) => (
                <Card className="feature landing-includes-card" key={item.title} role="listitem">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-deliverables-section" aria-labelledby="landing-pillars-title">
          <div className="container stack" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="Planejamento e experiência"
              title="O que faz uma boa Landing Page?"
              subtitle="Uma landing page não é apenas uma página bonita. Sua estrutura precisa organizar as informações, responder às dúvidas do visitante e tornar a ação desejada fácil de encontrar."
              id="landing-pillars-title"
              align="center"
            />
            <div className="grid-3 landing-includes-grid" role="list">
              {pillars.map((item) => {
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

        <ScrollReveal as="section" className="section landing-deliverables-section" aria-labelledby="landing-deliverables-title">
          <div className="container landing-deliverables-layout">
            <SectionHeader
              label="O que está contemplado"
              title="Da compreensão da oferta à página publicada."
              subtitle="Cada projeto é desenvolvido considerando o objetivo da página, as características do negócio e o público que ela precisa alcançar."
              id="landing-deliverables-title"
              align="left"
              className="landing-deliverables-header"
              style={{ marginBottom: 0 }}
            />
            <div className="landing-deliverables-grid" role="list" aria-label="Itens contemplados no projeto">
              {deliverables.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card className="landing-deliverable-card" key={item.title} role="listitem">
                    <div className="landing-deliverable-topline">
                      <span className="landing-deliverable-icon" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.8} />
                      </span>
                      <span className="landing-deliverable-number">0{index + 1}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Card>
                );
              })}
            </div>
            <div className="grid-3">
              <Card className="feature">
                <Globe size={22} aria-hidden="true" />
                <h3>Domínio em seu nome</h3>
                <p>O domínio é registrado em nome do cliente, que será o titular e responsável pelas renovações.</p>
              </Card>
              <Card className="feature">
                <RefreshCw size={22} aria-hidden="true" />
                <h3>Duas etapas de revisão</h3>
                <p>O projeto inclui duas etapas de revisão, com ajustes dentro do escopo aprovado.</p>
              </Card>
              <Card className="feature">
                <Puzzle size={22} aria-hidden="true" />
                <h3>Integrações sob orçamento</h3>
                <p>As integrações necessárias são avaliadas e seus respectivos custos são apresentados na proposta.</p>
              </Card>
            </div>
            <p className="page-description">
              A hospedagem faz parte do serviço de manutenção, que é opcional e contratado
              separadamente. A gestão de campanhas e o investimento em anúncios também não fazem
              parte do desenvolvimento da página.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section process-section--creation landing-how-it-works-section" aria-labelledby="landing-stages-title">
          <div className="container grid-1-2">
            <SectionHeader
              label="Como funciona"
              title="Um processo organizado, do briefing à publicação."
              subtitle="Cada etapa é alinhada com você para transformar as informações da oferta em uma página clara e funcional."
              id="landing-stages-title"
              align="left"
              style={{ marginBottom: 0 }}
            />
            <ol className="process-list" aria-label="Etapas do desenvolvimento da Landing Page">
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

        <ScrollReveal as="section" className="section surface-band" aria-labelledby="landing-faq-title">
          <div className="container stack" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="Perguntas frequentes"
              title="O que você precisa saber antes de começar."
              subtitle="Informações importantes sobre conteúdo, divulgação, domínio, hospedagem e funcionamento da página."
              id="landing-faq-title"
              align="center"
            />
            <div className="grid-2" role="list">
              {faqs.map((item) => (
                <Card className="feature" key={item.question} role="listitem">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-page-cta-light" aria-labelledby="landing-page-cta-title">
          <div className="container stack" style={{ alignItems: "center", textAlign: "center" }}>
            <p className="eyebrow">Próximo passo</p>
            <h2 id="landing-page-cta-title">Sua oferta merece ser bem apresentada.</h2>
            <p className="lead" style={{ maxWidth: "760px" }}>
              Vamos entender o que você deseja divulgar e construir uma página que organize sua
              mensagem, valorize sua proposta e facilite o contato com seus clientes.
            </p>
            <div className="hero-cta">
              <Button href={contactLinks.whatsapp} target="_blank" rel="noreferrer noopener">
                Vamos conversar sobre seu projeto
              </Button>
              <Button as={Link} to={routes.siteCreation} variant="secondary">
                Conheça a criação de sites
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Layout>
    </>
  );
}
