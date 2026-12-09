import Layout from "../../components/layout/Layout/Layout.jsx";
import SEO from "../../components/seo/SEO.jsx";
import Button from "../../components/ui/Button/Button.jsx";
import Card from "../../components/ui/Card/Card.jsx";
import CTA from "../../components/CTA/CTA.jsx";
import { Link } from "react-router-dom";
import { contactLinks, routes } from "../../content/siteContent.js";
import { absoluteUrl } from "../../utils/seo.js";
import Faq from "../../sections/Faq/Faq.jsx";
import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import HeroParticles from "../../sections/Hero/HeroParticles.jsx";
import {
  CheckCircle2,
  Compass,
  FileText,
  LayoutTemplate,
  MonitorSmartphone,
  SearchCheck,
  MessageCircle,
  Palette,
  Code2,
} from "lucide-react";

const formats = [
  {
    title: "Landing Page",
    badge: "Oferta ou campanha",
    description:
      "Uma página focada em uma oferta ou ação específica. Ideal para campanhas, divulgação de serviços, lançamentos e captação de contatos.",
    fit: "Uma oferta, uma mensagem e uma ação.",
    features: [
      "Conteúdo organizado em torno de um objetivo",
      "Apresentação clara da oferta",
      "Caminho direto para o contato",
    ],
    link: routes.landingPageService,
    linkLabel: "Conhecer o serviço de Landing Page",
  },
  {
    title: "Site One Page",
    badge: "Apresentação objetiva",
    description:
      "Um site de página única que reúne as principais informações da empresa em uma navegação contínua. Ideal para negócios com uma oferta mais objetiva e conteúdo enxuto.",
    fit: "Apresentar o essencial em uma única página.",
    features: [
      "Apresentação da empresa e dos serviços",
      "Navegação contínua e intuitiva",
      "Informações de contato em destaque",
    ],
  },
  {
    title: "Site Institucional + Blog",
    badge: "Solução principal",
    featured: true,
    description:
      "Uma presença digital mais completa, com páginas para apresentar a empresa, seus serviços e diferenciais, além de um espaço para publicar artigos e conteúdos.",
    fit: "Apresentar, informar e construir presença digital.",
    features: [
      "Páginas para empresa, serviços e contato",
      "Blog estruturado para publicação de artigos",
      "Base para ampliar a presença orgânica no Google",
    ],
  },
];

const deliverables = [
  {
    icon: Compass,
    title: "Planejamento e arquitetura da informação",
    description:
      "Organização das páginas, conteúdos e caminhos de navegação de acordo com as necessidades do negócio.",
  },
  {
    icon: Palette,
    title: "Design alinhado à sua marca",
    description:
      "Uma interface visual coerente com a identidade da empresa, valorizando sua apresentação e facilitando a leitura.",
  },
  {
    icon: MonitorSmartphone,
    title: "Experiência responsiva",
    description:
      "Navegação adaptada a celulares, tablets e computadores, considerando a facilidade de uso em cada tela.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento e desempenho",
    description:
      "Uma estrutura funcional, organizada e preparada para oferecer uma boa experiência de navegação.",
  },
  {
    icon: SearchCheck,
    title: "SEO inicial",
    description:
      "Configuração de títulos, descrições, hierarquia de conteúdo e estrutura técnica para facilitar a compreensão do site pelos mecanismos de busca.",
  },
  {
    icon: MessageCircle,
    title: "Integrações e contato",
    description:
      "WhatsApp, formulários e outros recursos necessários para aproximar visitantes e empresa.",
  },
];

const featuredProjects = [
  {
    eyebrow: "Universal Music · UX Design · 2023",
    title: "Redesign Universal Music Store",
    summary:
      "Em parceria com a agência MAEZTRA, Robson atuou como UX Designer no redesign da experiência digital da Universal Music.",
    detail:
      "O trabalho reorganizou a descoberta de lançamentos, produtos e categorias, revisou fluxos de navegação e compra e definiu padrões reutilizáveis para dar mais consistência à plataforma.",
    path: "/cases/redesign-universal-music-store",
  },
  {
    eyebrow: "Instituto Sublim · Site institucional · 2026",
    title: "Um site para apresentar a causa e facilitar doações",
    summary:
      "O Instituto Sublim precisava apresentar seus projetos sociais com clareza e facilitar a aproximação de novos apoiadores.",
    detail:
      "O projeto incluiu arquitetura de conteúdo, interface responsiva e doações via PIX com QR Code dinâmico, conectando a apresentação da organização a um caminho simples para contribuir.",
    path: "/cases/instituto-sublim",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Entendimento do negócio",
    description:
      "Conversamos sobre sua empresa, seus serviços, seu público e os objetivos que deseja alcançar.",
  },
  {
    number: "02",
    title: "Estruturação do projeto",
    description:
      "Organizamos as informações, definimos as páginas e planejamos a experiência de navegação.",
  },
  {
    number: "03",
    title: "Design da interface",
    description:
      "Desenvolvemos a proposta visual considerando sua marca, seu público e a forma como as informações serão apresentadas.",
  },
  {
    number: "04",
    title: "Desenvolvimento",
    description:
      "Transformamos o planejamento e o design em um site funcional, responsivo e preparado para publicação.",
  },
  {
    number: "05",
    title: "Revisão e entrega",
    description:
      "Revisamos o funcionamento, realizamos os ajustes previstos e organizamos a publicação e a entrega do projeto.",
  },
];

const siteCreationFaqContent = {
  eyebrow: "Dúvidas frequentes",
  title: "O que você precisa saber antes de criar seu site",
  lead:
    "Entenda como funciona o projeto, o que fica sob sua responsabilidade e quais pontos são definidos na proposta.",
  questions: [
    {
      question: "Qual é a diferença entre Landing Page, Site One Page e Site Institucional?",
      answer:
        "A Landing Page é desenvolvida para uma oferta ou ação específica. O Site One Page reúne as principais informações da empresa em uma única página. Já o Site Institucional possui páginas independentes para apresentar a empresa, seus serviços e outras informações, além de um blog para publicação de conteúdos.",
    },
    {
      question: "Preciso ter textos e imagens prontos?",
      answer:
        "Sim, os conteúdos e materiais da empresa são fornecidos pelo cliente. Durante o planejamento, ajudo a organizar as informações e definir como elas serão distribuídas nas páginas. Materiais existentes, como logotipo, fotos e apresentações, também ajudam no desenvolvimento.",
    },
    {
      question: "O site já vem preparado para aparecer no Google?",
      answer:
        "O projeto contempla uma estrutura inicial de SEO, com organização de títulos, descrições, conteúdo e aspectos técnicos importantes para os mecanismos de busca. O posicionamento depende também da concorrência, relevância do conteúdo, histórico do domínio e evolução do site.",
    },
    {
      question: "O blog está incluído no Site Institucional?",
      answer:
        "Sim. O formato Site Institucional + Blog contempla a estrutura do blog preparada para publicação de artigos. A produção dos textos, o cadastro dos artigos e a gestão contínua de conteúdo ficam sob responsabilidade do cliente, podendo ser combinados separadamente.",
    },
    {
      question: "Posso atualizar os conteúdos do meu site depois da entrega?",
      answer:
        "A possibilidade de atualização depende da estrutura definida para o projeto. Quando existe necessidade de publicar artigos ou atualizar conteúdos com frequência, podemos prever um painel administrativo adequado.",
    },
    {
      question: "O site funciona em celulares?",
      answer:
        "Sim. Todos os projetos são desenvolvidos considerando diferentes tamanhos de tela, para que as informações, a navegação e os recursos de contato funcionem adequadamente em celulares, tablets e computadores.",
    },
    {
      question: "Quanto tempo leva para desenvolver um site?",
      answer:
        "O prazo depende do formato escolhido, da quantidade de páginas, das funcionalidades e da disponibilidade dos materiais necessários. O cronograma é definido e alinhado antes do início do desenvolvimento.",
    },
    {
      question: "Posso ampliar meu site no futuro?",
      answer:
        "Sim. O planejamento considera as necessidades atuais e as possibilidades de evolução do negócio. Novas páginas, conteúdos e funcionalidades podem ser adicionados conforme o escopo e a estrutura técnica permitirem.",
    },
    {
      question: "Você atende apenas empresas de São Paulo?",
      answer:
        "Não. O atendimento é realizado online para empresas e profissionais de qualquer região do Brasil.",
    },
    {
      question: "Como funciona a manutenção depois da entrega?",
      answer:
        "A manutenção pode ser contratada opcionalmente, de acordo com as necessidades do site. Ela pode envolver atualizações, acompanhamento técnico, correções e outros cuidados para manter a estrutura funcionando adequadamente.",
    },
  ],
};

const siteCreationCtaContent = {
  eyebrow: "Próximo passo",
  title: "Vamos construir uma presença digital que represente bem seu negócio?",
  lead:
    "Conte um pouco sobre sua empresa e o que você precisa. Vamos conversar sobre a estrutura mais adequada para seu momento.",
  bandClass: "cta-home-band",
  primaryAction: {
    label: "Conversar sobre meu projeto",
    href: contactLinks.whatsapp,
    newTab: true,
  },
};

function createSiteCreationSchema() {
  const pageUrl = absoluteUrl(routes.siteCreation);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${absoluteUrl("/")}#professional-service`,
        name: "Robson Svicero",
        url: absoluteUrl("/"),
        image: absoluteUrl("/assets/images/og-image.webp"),
        telephone: "+55 11 96493-2007",
        email: "ola@robsonsvicero.com.br",
        areaServed: ["São Paulo", "Brasil"],
        sameAs: [
          "https://www.linkedin.com/in/robsonsvicero/",
          "https://www.behance.net/robsonsvicero",
          "https://github.com/robsonsvicero",
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Criação de sites profissionais",
        description:
          "Criação de sites profissionais para pequenos negócios, incluindo sites institucionais com blog, sites One Page e Landing Pages.",
        serviceType: "Criação de sites profissionais",
        provider: {
          "@id": `${absoluteUrl("/")}#professional-service`,
        },
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
        url: pageUrl,
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: siteCreationFaqContent.questions.map((item) => ({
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

export default function CriacaoDeSites() {
  return (
    <>
      <SEO
        title="Criação de Sites Profissionais | Robson Svicero"
        description="Criação de sites profissionais para pequenos negócios. Sites institucionais com blog, One Page e Landing Pages planejados para apresentar sua empresa."
        path={routes.siteCreation}
        keywords="criação de sites profissionais, criação de site para empresas, site institucional, site institucional com blog, desenvolvimento de sites profissionais, criação de site para pequenos negócios"
        structuredData={createSiteCreationSchema()}
      />

      <Layout>
        <section
          className="section service-creation-hero"
          aria-labelledby="site-creation-title"
        >
          <div className="container service-landing-hero-grid">
            <div className="stack" style={{ gap: "1.25rem" }}>
              <p className="eyebrow">Criação de sites profissionais</p>
              <h1 id="site-creation-title">
                Seu negócio merece um site que represente o valor do que você oferece.
              </h1>
              <p className="lead">
                Desenvolvo sites profissionais para pequenos negócios que querem apresentar
                seus serviços com clareza, transmitir confiança e facilitar o contato com
                novos clientes.
              </p>
              <p className="page-description">
                Cada projeto começa pelo entendimento da sua empresa, do seu público e dos
                objetivos que o site precisa atender.
              </p>
              <div className="hero_buttons">
                <Button href={contactLinks.whatsapp} target="_blank" rel="noreferrer noopener">
                  Vamos conversar sobre meu projeto
                </Button>
                <Button href="#formatos-de-sites" variant="secondary">
                  Conheça os formatos de sites
                </Button>
              </div>
            </div>

            <figure
              className="service-landing-visual"
              aria-label="Representação visual de um site institucional com páginas e blog"
            >
              <div className="service-landing-window">
                <div className="service-landing-window-bar">
                  <span className="service-landing-dot service-landing-dot--red" />
                  <span className="service-landing-dot service-landing-dot--yellow" />
                  <span className="service-landing-dot service-landing-dot--green" />
                  <span className="service-landing-url">site-da-sua-empresa.com.br</span>
                </div>
                <div className="service-landing-screen">
                  <div className="service-landing-main">
                    <span className="service-landing-kicker">SUA EMPRESA</span>
                    <div className="service-landing-line service-landing-line--xl" />
                    <div className="service-landing-line service-landing-line--lg" />
                    <div className="service-landing-actions">
                      <span className="service-landing-pill" />
                      <span className="service-landing-pill service-landing-pill--ghost" />
                    </div>
                    <div className="service-landing-metrics">
                      <span>Empresa</span>
                      <span>Serviços</span>
                      <span>Conteúdos</span>
                    </div>
                  </div>
                  <div className="service-landing-side">
                    <div className="service-landing-card service-landing-card--accent">
                      <span>Apresentação</span>
                      <strong>Seu negócio</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Serviços</span>
                      <strong>O que você oferece</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Conteúdo</span>
                      <strong>Blog</strong>
                    </div>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <section className="section surface-band" aria-labelledby="site-value-title">
          <div className="container stack" style={{ gap: "2.5rem" }}>
            <SectionHeader
              label="Mais que uma presença digital"
              title="Seu site precisa ajudar as pessoas a entenderem por que escolher sua empresa."
              subtitle="Quando alguém encontra seu negócio no Google, recebe uma indicação ou acessa um link compartilhado, o site pode ser o primeiro contato mais completo com sua empresa. Por isso, ele precisa apresentar as informações certas, organizar seus serviços e ajudar o visitante a encontrar o que procura."
              id="site-value-title"
              align="center"
            />
            <div className="pillars-trajectory-grid site-value-grid">
              {[
                {
                  title: "Apresente melhor seu negócio",
                  description:
                    "Mostre quem você é, o que oferece e como pode ajudar seus clientes.",
                },
                {
                  title: "Transmita confiança",
                  description:
                    "Uma presença digital bem estruturada reforça a credibilidade e o profissionalismo da sua empresa.",
                },
                {
                  title: "Facilite o contato",
                  description:
                    "Deixe seus canais de atendimento acessíveis e oriente o visitante sobre como dar o próximo passo.",
                },
                {
                  title: "Construa sua presença no Google",
                  description:
                    "Tenha uma estrutura preparada para ser encontrada nos mecanismos de busca e evoluir com novos conteúdos.",
                },
              ].map((item) => (
                <ScrollReveal key={item.title}>
                  <Card className="feature">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section"
          id="formatos-de-sites"
          aria-labelledby="site-formats-title"
        >
          <div className="container stack" style={{ gap: "2.5rem" }}>
            <SectionHeader
              label="Soluções para diferentes necessidades"
              title="Qual formato de site faz sentido para seu negócio?"
              subtitle="Cada empresa tem um momento, uma estrutura e objetivos diferentes. Por isso, o projeto é planejado de acordo com o que você precisa comunicar e alcançar."
              id="site-formats-title"
              align="center"
            />
            <div className="solutions-cards-grid">
              {formats.map((format) => (
                <ScrollReveal key={format.title}>
                  <Card
                    className={format.featured ? "solution-trajectory-card solution-trajectory-card--featured" : "solution-trajectory-card"}
                  >
                    <span
                      className={`solution-trajectory-badge ${format.featured ? "solution-trajectory-badge--featured" : "solution-trajectory-badge--standard"}`}
                    >
                      {format.badge}
                    </span>
                    <h3 className="solution-trajectory-title">{format.title}</h3>
                    <p className="solution-trajectory-desc">{format.description}</p>
                    <p><strong>Foco:</strong> {format.fit}</p>
                    <ul className="solution-trajectory-list">
                      {format.features.map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={16} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="solution-trajectory-footer">
                      {format.link ? (
                        <Button as={Link} to={format.link} variant="secondary">
                          {format.linkLabel}
                        </Button>
                      ) : (
                        <Button href={contactLinks.whatsapp} target="_blank" rel="noreferrer noopener" variant={format.featured ? "primary" : "secondary"}>
                          Conversar sobre este formato
                        </Button>
                      )}
                    </div>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
            <p style={{ textAlign: "center", color: "var(--ink-500)" }}>
              Não sabe qual formato escolher? Conversamos sobre seu negócio e identificamos
              juntos a estrutura mais adequada, sem incluir recursos que não fazem sentido
              para sua necessidade.
            </p>
            <div style={{ textAlign: "center" }}>
              <Button href={contactLinks.whatsapp} target="_blank" rel="noreferrer noopener">
                Quero descobrir qual site preciso
              </Button>
            </div>
          </div>
        </section>

        <section className="section surface-band" aria-labelledby="site-deliverables-title">
          <div className="container stack" style={{ gap: "2.5rem" }}>
            <SectionHeader
              label="Planejamento, design e funcionalidade"
              title="Cada detalhe precisa ter um propósito."
              subtitle="Um site profissional não deve ser apenas bonito. Sua estrutura precisa facilitar a compreensão, organizar as informações e oferecer uma experiência agradável em qualquer dispositivo."
              id="site-deliverables-title"
              align="center"
            />
            <div className="pillars-trajectory-grid site-deliverables-grid">
              {deliverables.map((item) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title}>
                    <Card className="feature">
                      <span className="pillar-icon-box" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </Card>
                  </ScrollReveal>
                );
              })}
            </div>
            <div>
              <p className="page-description">
                No Site Institucional + Blog, o projeto contempla a estrutura do blog preparada
                para publicação de artigos. A produção dos textos e o cadastro dos conteúdos
                ficam sob responsabilidade do cliente, salvo contratação específica.
              </p>
              <p className="page-description">
                Recursos como painel administrativo, integrações adicionais e funcionalidades
                personalizadas são definidos conforme o escopo de cada projeto.
              </p>
            </div>

          </div>
        </section>

        <section
          className="section section_testimonial--navy"
          id="projetos"
          aria-labelledby="featured-projects-title"
        >
          <div className="container stack" style={{ gap: "2.5rem" }}>
            <SectionHeader
              label="Experiência na prática"
              title="Projetos que transformam necessidades em soluções digitais."
              subtitle="Cada projeto parte de um contexto diferente. Conheça alguns trabalhos em que planejamento, experiência e desenvolvimento foram utilizados para resolver necessidades reais."
              id="featured-projects-title"
              align="center"
            />
            <div className="grid-2">
              {featuredProjects.map((project) => (
                <ScrollReveal className="featured-project-reveal" key={project.path}>
                  <Card className="feature feature-projects-card info-card">
                    <span className="info-card-chip">{project.eyebrow}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <p>{project.detail}</p>
                    <div className="featured-projects-btn">
                      <Button as={Link} to={project.path} variant="outline">
                        Ler o estudo do projeto
                      </Button>
                    </div>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "1rem" }}>
              <Button as={Link} to={routes.cases} variant="outline">
                Conhecer todos os projetos
              </Button>
            </div>
          </div>
        </section>

        <section
          className="section surface-band process-section--creation"
          aria-labelledby="site-process-title"
        >
          <div className="container grid-1-2">
            <SectionHeader
              label="Como funciona"
              title="Não começamos pelo site. Começamos pelo seu negócio."
              subtitle="Antes de pensar na aparência ou nas funcionalidades, precisamos entender o que sua empresa oferece, quem deseja alcançar e qual papel o site deve desempenhar."
              id="site-process-title"
              align="left"
              style={{ marginBottom: 0 }}
            />
            <ol className="process-list" aria-label="Etapas do desenvolvimento do site">
              {processSteps.map((step) => (
                <li className="process-item" key={step.number}>
                  <span className="num" aria-hidden="true">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="section surface-band service-area-home-background"
          aria-labelledby="service-area-title"
        >
          <HeroParticles />
          <div className="container">
            <SectionHeader
              label="Atendimento em todo o Brasil"
              title="Seu projeto pode acontecer de onde você estiver."
              subtitle="Atendo pequenos negócios, profissionais e empresas de São Paulo e de outras regiões do Brasil. Todo o processo pode ser realizado online, desde a primeira conversa até a apresentação, aprovação e entrega do site, com acompanhamento direto durante o desenvolvimento."
              id="service-area-title"
              align="center"
              isDark
              className="service-area-header"
            />
          </div>
        </section>

        <Faq content={siteCreationFaqContent} className="dark-band" />

        <CTA content={siteCreationCtaContent} titleId="site-creation-cta-title" />
      </Layout>
    </>
  );
}
