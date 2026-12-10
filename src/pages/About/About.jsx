import { Compass, Lightbulb, Music2, Search, ShieldCheck, Target, Users, Workflow } from "lucide-react";
import Layout from "../../components/layout/Layout/Layout.jsx";
import SEO from "../../components/seo/SEO.jsx";
import Button from "../../components/ui/Button/Button.jsx";
import Section from "../../components/ui/Section/Section.jsx";
import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import HeroParticles from "../../sections/Hero/HeroParticles.jsx";
import { contactLinks, routes } from "../../content/siteContent.js";

const principles = [
  {
    icon: Compass,
    title: "Clareza",
    description: "As informações precisam ser compreendidas. Um site deve orientar o visitante, e um atendimento automatizado deve facilitar a comunicação.",
  },
  {
    icon: Target,
    title: "Funcionalidade",
    description: "Cada elemento precisa ter uma razão para existir. A solução deve funcionar bem na rotina de quem utiliza.",
  },
  {
    icon: Users,
    title: "Experiência",
    description: "A tecnologia precisa respeitar as pessoas. Navegação, comunicação e atendimento devem ser simples e intuitivos.",
  },
  {
    icon: ShieldCheck,
    title: "Responsabilidade",
    description: "Cada projeto exige decisões conscientes, alinhamento de expectativas e transparência durante o desenvolvimento.",
  },
];

const approach = [
  {
    icon: Search,
    title: "Entendimento do negócio",
    description: "Conhecer serviços, público, desafios e objetivos é o primeiro passo para tomar boas decisões.",
  },
  {
    icon: Workflow,
    title: "Estratégia e planejamento",
    description: "Organizar informações, identificar prioridades e definir como a solução deve funcionar antes de começar a desenvolver.",
  },
  {
    icon: Lightbulb,
    title: "Tecnologia com propósito",
    description: "Utilizar design, desenvolvimento e automação para resolver necessidades reais, sem adicionar complexidade desnecessária.",
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="Sobre Robson Svicero | Sites e Automações"
        description="Conheça Robson Svicero, sua trajetória em design e desenvolvimento digital e a abordagem por trás de sites profissionais e automações inteligentes."
        path="/sobre"
      />

      <Layout>
        <Section
          className="about-story-section"
          aria-labelledby="about-title"
          containerClassName="container about-story-layout"
        >
          <HeroParticles />
          <div className="stack about-story-copy">
            <p className="eyebrow">Quem está por trás do trabalho</p>
            <h1 id="about-title">Tecnologia e design fazem mais sentido quando começam pelas pessoas.</h1>
            <p className="lead">
              Sou Robson Svicero, profissional de design e desenvolvimento de soluções digitais.
              Meu trabalho é ajudar pequenos negócios a construir uma presença digital mais clara,
              profissional e preparada para atender seus clientes.
            </p>
            <div className="about-story-text">
              <p>
                Atuo no desenvolvimento de sites profissionais e na criação de automações
                inteligentes para atendimento. São soluções diferentes, mas que partem de uma
                mesma ideia: entender a realidade de cada negócio antes de definir o que precisa
                ser feito.
              </p>
              <p><strong>Não começamos pelo site. Começamos pelo seu negócio.</strong></p>
              <Button href={routes.cases} variant="secondary" title="Conheça meu trabalho">
                Conheça meu trabalho
              </Button>
            </div>
          </div>
          <div className="about-story-container">
            <figure className="about-story-portrait">
              <img
                src="/assets/images/sobre-robson.webp"
                alt="Robson Svicero, profissional de design e desenvolvimento digital"
                width="840"
                height="840"
                loading="eager"
                decoding="async"
              />
              <figcaption>
                <span>Design · UX · Soluções digitais</span>
                São Paulo, SP · Atendimento remoto em todo o Brasil
              </figcaption>
            </figure>
          </div>
        </Section>

        <Section
          className="about-approach-section"
          aria-labelledby="about-journey-title"
          containerClassName="container about-approach-layout"
        >
          <div className="about-approach-copy">
            <SectionHeader
              label="Uma trajetória construída na prática"
              title="Do design à experiência digital."
              subtitle="Uma caminhada que ampliou meu olhar sobre marcas, negócios e pessoas."
              id="about-journey-title"
              align="left"
            />
          </div>
          <div className="about-approach-list">
            <p>
              Minha trajetória começou no universo do design, com trabalhos de identidade visual
              e branding. Foi nesse período que desenvolvi meu olhar para a comunicação das marcas
              e para a maneira como elas se apresentam ao público.
            </p>
            <p>
              Depois, minha experiência passou pela área de CRM, onde tive contato mais próximo
              com processos, relacionamento com clientes e necessidades de negócio. Em seguida,
              aprofundei minha atuação no webdesign e, posteriormente, em UI/UX Design.
            </p>
            <p>
              Essa combinação de experiências ampliou minha forma de enxergar projetos digitais.
              Hoje, não penso apenas na aparência de uma interface ou na tecnologia utilizada,
              mas em como cada solução pode comunicar melhor, facilitar processos e atender às
              necessidades reais de um negócio.
            </p>
          </div>
        </Section>

        <Section
          className="about-approach-section surface-band"
          aria-labelledby="about-method-title"
          containerClassName="container about-approach-layout"
        >
          <div className="about-approach-copy">
            <SectionHeader
              label="Antes de desenvolver, entender."
              title="Cada negócio tem uma necessidade diferente. A solução precisa respeitar isso."
              subtitle="Um site não resolve todos os problemas de uma empresa. Uma automação também não faz sentido quando não existe um processo que justifique sua utilização."
              id="about-method-title"
              align="left"
            />
            <p className="about-approach-detail">
              Por isso, procuro entender o cenário antes de recomendar qualquer solução.
            </p>
          </div>
          <div className="about-approach-list">
            {approach.map(({ icon: Icon, title, description }) => (
              <ScrollReveal className="about-approach-reveal" key={title}>
                <article className="about-approach-item">
                  <span className="about-card-icon" aria-hidden="true"><Icon /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Section>

        <Section
          className="surface-band about-clients-section"
          aria-labelledby="about-principles-title"
          containerClassName="container stack about-section-layout"
        >
          <SectionHeader
            label="Minha forma de trabalhar"
            title="Mais do que entregar uma solução, quero que ela faça sentido."
            subtitle="Princípios que orientam as decisões e o cuidado em cada projeto."
            id="about-principles-title"
            align="center"
          />
          <div className="about-client-grid">
            {principles.map(({ icon: Icon, title, description }) => (
              <ScrollReveal className="about-client-reveal" key={title}>
                <article className="services_card">
                  <span className="services_card-icon" aria-hidden="true"><Icon /></span>
                  <h3 className="services_card-title">{title}</h3>
                  <p className="services_card-summary">{description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Section>

        <Section
          className="surface-band about-experience-section"
          aria-labelledby="about-experience-title"
          containerClassName="container stack about-section-layout"
        >
          <ScrollReveal className="about-section-heading stack">
            <p className="eyebrow">Experiência aplicada em projetos reais</p>
            <h2 id="about-experience-title">Ideias ganham valor quando saem do papel.</h2>
            <p>
              Ao longo da minha trajetória, participei de projetos com diferentes desafios,
              unindo design, experiência do usuário e desenvolvimento de soluções digitais.
              Cada projeto representa uma oportunidade de compreender um problema, organizar
              possibilidades e transformar necessidades em soluções.
            </p>
          </ScrollReveal>
          <div className="about-stats-grid" style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
            <ScrollReveal className="about-stat-reveal about-stat-reveal-featured">
              <article className="about-stat-card about-stat-card-featured">
                <Music2 aria-hidden="true" />
                <strong>Universal Music Store</strong>
                <span>Redesign da experiência digital</span>
                <p>
                  Atuação como responsável por UI/UX no squad da MAEZTRA, empresa selecionada
                  para conduzir o redesign da loja digital.
                </p>
              </article>
            </ScrollReveal>
          </div>
          <div>
            <Button href={routes.cases} variant="secondary" title="Conheça outros projetos">
              Conheça outros projetos
            </Button>
          </div>
        </Section>

        <Section
          className="cta-about-band about-final-cta"
          aria-labelledby="about-cta-title"
          containerClassName="container about-final-cta-layout"
        >
          <div className="stack">
            <p className="eyebrow">Vamos conversar?</p>
            <h2 id="about-cta-title">Toda boa solução começa com uma boa conversa.</h2>
            <p className="lead">
              Se você precisa apresentar melhor seu negócio na internet, melhorar a experiência
              do seu site ou organizar o atendimento aos seus clientes, podemos conversar sobre
              o que faz sentido para sua realidade. Sem soluções prontas antes de entender o problema.
            </p>
          </div>
          <div className="about-final-cta-actions">
            <Button
              href={contactLinks.whatsapp}
              variant="primary"
              target="_blank"
              rel="noreferrer noopener"
              title="Vamos conversar sobre seu negócio"
            >
              Vamos conversar sobre seu negócio
            </Button>
            <Button href={routes.services} variant="secondary" title="Conheça as soluções">
              Conheça as soluções
            </Button>
          </div>
        </Section>
      </Layout>
    </>
  );
}
