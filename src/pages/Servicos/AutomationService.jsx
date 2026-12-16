import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import Layout from "../../components/layout/Layout/Layout.jsx";
import SEO from "../../components/seo/SEO.jsx";
import Button from "../../components/ui/Button/Button.jsx";
import Card from "../../components/ui/Card/Card.jsx";
import Faq from "../../sections/Faq/Faq.jsx";
import BinhoDemo from "../../components/BinhoDemo/BinhoDemo.jsx";
import AvaliacaoDemo from "../../components/AvaliacaoDemo/AvaliacaoDemo.jsx";
import CTA from "../../components/CTA/CTA.jsx";
import {
  MessageCircle,
  BrainCircuit,
  ListChecks,
  UserRound,
  Clock3,
  Workflow,
  ShieldCheck,
  Gauge,
} from "lucide-react";
import { contactLinks, routes } from "../../content/siteContent.js";
import { absoluteUrl } from "../../utils/seo.js";

const problems = [
  {
    title: "Mensagens que se acumulam",
    description: "O cliente chama, mas nem sempre você ou sua equipe consegue responder no momento em que ele precisa.",
  },
  {
    title: "As mesmas perguntas todos os dias",
    description: "Informações sobre serviços, horários e funcionamento ocupam boa parte do tempo de atendimento.",
  },
  {
    title: "Contatos sem continuidade",
    description: "Pessoas interessadas podem ficar sem retorno ou se perder no meio de tantas conversas.",
  },
  {
    title: "Dificuldade para identificar oportunidades",
    description: "Nem sempre é simples entender quem precisa de uma informação rápida e quem está pronto para avançar.",
  },
];

const capabilities = [
  {
    icon: MessageCircle,
    title: "Responder dúvidas frequentes",
    description: "Compartilha informações sobre serviços, funcionamento, localização e outras dúvidas recorrentes.",
  },
  {
    icon: ListChecks,
    title: "Qualificar contatos",
    description: "Faz perguntas iniciais para entender o que a pessoa procura e organizar as informações recebidas.",
  },
  {
    icon: Workflow,
    title: "Apresentar serviços",
    description: "Orienta o cliente sobre as opções disponíveis e ajuda a identificar o próximo passo.",
  },
  {
    icon: UserRound,
    title: "Encaminhar para sua equipe",
    description: "Direciona a conversa para uma pessoa quando a situação exige atenção individual ou decisão humana.",
  },
];

const stages = [
  {
    number: "01",
    title: "Entendimento do negócio",
    description: "Conheço sua empresa, seus serviços, as dúvidas mais comuns e como o atendimento funciona hoje.",
  },
  {
    number: "02",
    title: "Configuração do agente",
    description: "Organizo as informações e as orientações que serão utilizadas nas conversas, respeitando o jeito de atender da sua empresa.",
  },
  {
    number: "03",
    title: "Integração com WhatsApp",
    description: "Conectamos o atendimento por meio da integração oficial do WhatsApp e configuramos os fluxos definidos para o projeto.",
  },
  {
    number: "04",
    title: "Testes e ajustes",
    description: "Simulamos situações reais, avaliamos as respostas e ajustamos o comportamento antes de iniciar a operação.",
  },
  {
    number: "05",
    title: "Acompanhamento",
    description: "Acompanhamos o uso, observamos oportunidades de melhoria e mantemos as informações alinhadas às mudanças do negócio.",
  },
];

const faqs = [
  {
    question: "A automação utiliza o WhatsApp oficial?",
    answer: "Sim. A conexão é feita por meio da integração oficial do WhatsApp, seguindo as regras e condições de uso da plataforma.",
  },
  {
    question: "A inteligência artificial pode responder tudo corretamente?",
    answer: "Nenhuma inteligência artificial é infalível. O agente é configurado com as informações fornecidas pela empresa, passa por testes e pode ser ajustado com o acompanhamento. Situações que exigem confirmação ou análise individual devem ser encaminhadas para uma pessoa.",
  },
  {
    question: "Preciso fornecer informações sobre minha empresa?",
    answer: "Sim. Precisamos conhecer seus serviços, horários, formas de atendimento, políticas e respostas às dúvidas frequentes. Essas informações formam a base para orientar as conversas.",
  },
  {
    question: "A automação substitui meus funcionários?",
    answer: "Não. A proposta é apoiar a equipe nas primeiras etapas do atendimento, responder dúvidas recorrentes e organizar contatos. A equipe continua responsável por decisões, negociações e situações que exigem atenção humana.",
  },
  {
    question: "Posso assumir uma conversa quando necessário?",
    answer: "Sim. O fluxo pode ser configurado para encaminhar a conversa para uma pessoa quando o cliente solicitar atendimento humano ou quando o assunto exigir acompanhamento individual. A continuidade depende da disponibilidade da equipe.",
  },
  {
    question: "O atendimento pode funcionar fora do horário comercial?",
    answer: "O agente pode responder automaticamente fora do horário comercial, de acordo com as regras configuradas e a disponibilidade da integração. Casos que dependem de uma pessoa podem ficar organizados para retorno da equipe.",
  },
  {
    question: "Como funciona o limite de utilização?",
    answer: "Cada plano considera uma capacidade mensal de atendimento automatizado. O uso é acompanhado ao longo do período e, se houver necessidade de capacidade adicional, ela é combinada e contratada antecipadamente.",
  },
  {
    question: "Posso atualizar as informações depois da implantação?",
    answer: "Sim. Mudanças em serviços, horários, condições e orientações podem ser atualizadas para manter o agente alinhado ao funcionamento da empresa. O acompanhamento e os ajustes são definidos conforme o serviço contratado.",
  },
  {
    question: "Quanto custa implantar uma automação?",
    answer: "O investimento depende da complexidade do atendimento, das informações que precisam ser organizadas, dos fluxos e da capacidade mensal necessária. Após entender sua operação, apresento uma proposta com os custos envolvidos.",
  },
];

function whatsappLink(message) {
  try {
    const url = new URL(contactLinks.whatsapp);
    url.searchParams.set("text", message);
    return url.toString();
  } catch {
    return contactLinks.whatsapp;
  }
}

function createAutomationSchema() {
  const pageUrl = absoluteUrl(routes.automationService);
  const providerId = `${absoluteUrl("/")}#professional-service`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Automação com IA para WhatsApp",
        serviceType: "Implantação de automação inteligente para atendimento no WhatsApp",
        description: "Configuração e acompanhamento de agentes de inteligência artificial para responder dúvidas, qualificar contatos e organizar as primeiras etapas do atendimento.",
        provider: { "@id": providerId },
        areaServed: ["São Paulo", "Brasil"],
        url: pageUrl,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Automação com IA para WhatsApp | Robson Svicero",
        description: "Automação inteligente para WhatsApp: responda dúvidas, qualifique contatos e organize o atendimento da sua empresa com apoio da inteligência artificial.",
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

export default function AutomationService() {
  return (
    <>
      <SEO
        title="Automação com IA para WhatsApp | Robson Svicero"
        description="Automação inteligente para WhatsApp: responda dúvidas, qualifique contatos e organize o atendimento da sua empresa com apoio da inteligência artificial."
        keywords="automação com IA para WhatsApp, atendimento automatizado no WhatsApp, agente de IA para WhatsApp, automação de atendimento"
        path={routes.automationService}
        structuredData={createAutomationSchema()}
      />

      <Layout>
        <ScrollReveal as="section" className="section service-hero" aria-labelledby="automation-title">
          <div className="container service-landing-hero-grid">
            <div className="stack" style={{ gap: "var(--space-5)" }}>
              <p className="eyebrow">Serviços • Automação com IA</p>
              <h1 id="automation-title">Seu atendimento mais organizado, mesmo quando você não consegue responder.</h1>
              <p className="lead">
                Seus clientes têm dúvidas, procuram informações e precisam de orientação. Nem sempre você ou sua equipe consegue responder na hora.
              </p>
              <p>
                Uma automação inteligente no WhatsApp pode responder Dúvidas frequentes, identificar oportunidades e organizar os primeiros passos do atendimento.
              </p>
              <div className="hero-cta">
                <Button href={whatsappLink("Olá! Quero conversar sobre automação com IA para o WhatsApp da minha empresa.")} target="_blank" rel="noreferrer noopener">
                  Organizar meu atendimento
                </Button>
                <Button href="#como-funciona" variant="secondary">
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
                  <span className="service-landing-url">Atendimento no WhatsApp</span>
                </div>
                <div className="service-landing-screen">
                  <div className="service-landing-main">
                    <span className="service-landing-kicker">Atendimento inteligente</span>
                    <div className="service-landing-line service-landing-line--xl" />
                    <div className="service-landing-line service-landing-line--lg" />
                    <div className="service-landing-actions">
                      <span className="service-landing-pill" />
                      <span className="service-landing-pill service-landing-pill--ghost" />
                    </div>
                    <div className="service-landing-metrics">
                      <span>Entender</span>
                      <span>Orientar</span>
                      <span>Encaminhar</span>
                    </div>
                  </div>
                  <div className="service-landing-side">
                    <div className="service-landing-card service-landing-card--accent">
                      <span>Primeiro contato</span>
                      <strong>Recebido</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Dúvida</span>
                      <strong>Respondida</strong>
                    </div>
                    <div className="service-landing-card">
                      <span>Próximo passo</span>
                      <strong>Organizado</strong>
                    </div>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-includes-section" aria-labelledby="automation-problems-title">
          <div className="container stack landing-includes-container" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="O desafio do atendimento"
              title="Quando cada mensagem depende de alguém parar tudo para responder"
              subtitle="Pequenas dificuldades no atendimento se acumulam e podem fazer bons contatos esperarem mais do que deveriam."
              id="automation-problems-title"
              align="center"
              className="landing-includes-header"
            />
            <ul className="grid-3 landing-includes-grid" role="list" style={{ listStyle: "none", padding: 0 }}>
              {problems.map((item) => (
                <li key={item.title}>
                  <Card className="feature landing-includes-card" style={{ height: "100%" }}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-deliverables-section" id="como-funciona" aria-labelledby="automation-flow-title">
          <div className="container stack" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="Como funciona"
              title="Da primeira mensagem ao próximo passo"
              subtitle="O agente acompanha as etapas iniciais da conversa e organiza o caminho para que o atendimento continue."
              id="automation-flow-title"
              align="center"
            />
            <div className="grid-3 landing-includes-grid">
              {[
                { icon: MessageCircle, title: "1. Recebe", description: "O cliente inicia uma conversa pelo WhatsApp e apresenta o que precisa." },
                { icon: BrainCircuit, title: "2. Entende e orienta", description: "A inteligência artificial interpreta a solicitação e responde com base nas informações configuradas." },
                { icon: UserRound, title: "3. Organiza e encaminha", description: "O contato recebe orientação ou é direcionado para uma pessoa quando necessário." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Card className="feature landing-includes-card" key={item.title}>
                    <Icon size={24} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-includes-section" aria-labelledby="automation-capabilities-title">
          <div className="container stack landing-includes-container" style={{ gap: "var(--space-8)" }}>
            <SectionHeader
              label="O que pode fazer"
              title="Mais organização nas primeiras etapas do atendimento"
              subtitle="A automação é configurada de acordo com as informações, os serviços e as necessidades da sua empresa."
              id="automation-capabilities-title"
              align="center"
              className="landing-includes-header"
            />
            <ul className="grid-3 landing-includes-grid" role="list" style={{ listStyle: "none", padding: 0 }}>
              {capabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <Card className="feature landing-includes-card" style={{ height: "100%" }}>
                      <Icon size={24} aria-hidden="true" />
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-deliverables-section" aria-labelledby="automation-human-title">
          <div className="container stack" style={{ gap: "var(--space-6)" }}>
            <SectionHeader
              label="IA e pessoas trabalhando juntas"
              title="A automação apoia sua equipe. Não substitui o atendimento humano."
              subtitle="O agente cuida das perguntas recorrentes e da organização inicial. Conversas que exigem contexto, negociação ou decisão podem seguir para uma pessoa."
              id="automation-human-title"
              align="center"
            />
            <div className="grid-3 landing-includes-grid">
              <Card className="feature landing-includes-card">
                <BrainCircuit size={24} aria-hidden="true" />
                <h3>Respostas iniciais</h3>
                <p>Informações frequentes ficam disponíveis sem depender de uma resposta manual a cada mensagem.</p>
              </Card>
              <Card className="feature landing-includes-card">
                <UserRound size={24} aria-hidden="true" />
                <h3>Transferência para pessoas</h3>
                <p>Quando necessário, a conversa pode ser encaminhada para alguém da equipe continuar o atendimento.</p>
              </Card>
              <Card className="feature landing-includes-card">
                <ShieldCheck size={24} aria-hidden="true" />
                <h3>Regras definidas com você</h3>
                <p>As orientações, os limites e os momentos de encaminhamento são definidos durante a implantação.</p>
              </Card>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section process-section--creation landing-how-it-works-section" aria-labelledby="automation-setup-title">
          <div className="container grid-1-2">
            <SectionHeader
              label="Implantação e acompanhamento"
              title="A automação começa entendendo como sua empresa atende"
              subtitle="Cada implantação considera a realidade do negócio, as informações disponíveis e o tipo de conversa que precisa ser organizado."
              id="automation-setup-title"
              align="left"
              style={{ marginBottom: 0 }}
            />
            <ol className="process-list" aria-label="Etapas da implantação">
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

        <ScrollReveal as="section" className="section landing-deliverables-section" aria-labelledby="automation-capacity-title">
          <div className="container stack" style={{ gap: "var(--space-6)" }}>
            <SectionHeader
              label="Capacidade de atendimento"
              title="Previsibilidade para acompanhar o uso"
              subtitle="Cada contratação considera uma capacidade mensal de atendimento automatizado, dimensionada de acordo com o volume esperado da sua operação."
              id="automation-capacity-title"
              align="center"
            />
            <div className="grid-3 landing-includes-grid">
              <Card className="feature landing-includes-card">
                <Gauge size={24} aria-hidden="true" />
                <h3>Capacidade definida</h3>
                <p>Você sabe qual capacidade está incluída no serviço contratado para o período.</p>
              </Card>
              <Card className="feature landing-includes-card">
                <Clock3 size={24} aria-hidden="true" />
                <h3>Uso acompanhado</h3>
                <p>O consumo é monitorado para que a necessidade de ampliar a capacidade seja identificada com antecedência.</p>
              </Card>
              <Card className="feature landing-includes-card">
                <ShieldCheck size={24} aria-hidden="true" />
                <h3>Adicionais combinados</h3>
                <p>Se precisar de capacidade extra, o adicional é alinhado e contratado antecipadamente, sem cobrança surpresa.</p>
              </Card>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-includes-section" id="demonstracao" aria-labelledby="automation-demo-title">
          <div className="container binho-demo-layout">
            <div className="binho-demo-copy">
              <SectionHeader
                label="Demonstração"
                title="Teste aqui como funciona"
                id="automation-demo-title"
                align="left"
                style={{ marginBottom: 0 }}
              />
              <p>
                Este é o Binho, o atendente virtual do Robson. Converse com ele como seus clientes conversariam com a automação do seu negócio: veja o menu, peça o diagnóstico gratuito e sinta como a qualificação organiza o primeiro contato.
              </p>
              <p className="binho-demo-aviso">
                É uma demonstração aqui mesmo na página: o menu e a qualificação seguem um roteiro, e as perguntas livres são respondidas pela inteligência artificial do Binho, com um limite por conversa. Não envie dados pessoais ou sensíveis — nada aqui é guardado. Na automação de verdade, a conversa acontece no WhatsApp do seu negócio, com passagem para uma pessoa quando precisa.
              </p>
              <Button href={whatsappLink("Olá! Testei a demonstração do Binho no site e quero conversar sobre automação para o meu negócio.")} target="_blank" rel="noreferrer noopener" variant="whatsapp">
                Falar no WhatsApp
              </Button>
            </div>
            <BinhoDemo />
          </div>
        </ScrollReveal>

        <ScrollReveal as="section" className="section landing-includes-section" id="avaliacao-google" aria-labelledby="automation-review-title">
          <div className="container binho-demo-layout">
            <div className="binho-demo-copy">
              <SectionHeader
                label="Depois do atendimento"
                title="O pedido de avaliação também pode ser automático"
                id="automation-review-title"
                align="left"
                style={{ marginBottom: 0 }}
              />
              <p>
                Atendimento concluído, a automação envia uma mensagem no WhatsApp com o link direto para avaliar no Google — e, na mesma conversa, um caminho aberto para o cliente responder se algo não saiu como esperado.
              </p>
              <p>
                O convite é o mesmo para todo cliente, sem filtro por nota. O pedido fica registrado para não repetir para o mesmo telefone, e quem não responde recebe um único lembrete alguns dias depois.
              </p>
              <p className="binho-demo-aviso">
                Teste a simulação ao lado: nada é enviado, nada é guardado e o botão de avaliação não pede uma avaliação de verdade. Na automação real, a mensagem chega no WhatsApp do cliente, com o link do perfil do seu negócio.
              </p>
              <Button href={whatsappLink("Olá! Quero uma análise gratuita do meu atendimento e entender a automação de pedido de avaliação no Google.")} target="_blank" rel="noreferrer noopener" variant="whatsapp">
                Analisar meu atendimento
              </Button>
            </div>
            <AvaliacaoDemo />
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <Faq
            content={{
              eyebrow: "Dúvidas frequentes",
              title: "O que você precisa saber sobre automação com IA.",
              lead: "Respostas diretas sobre WhatsApp, funcionamento, acompanhamento e capacidade de atendimento.",
              questions: faqs,
            }}
            id="automation-faq"
            titleId="automation-faq-title"
          />
        </ScrollReveal>

        <CTA content={{
          eyebrow: "Vamos conversar",
          title: "Seu atendimento pode funcionar de uma maneira mais organizada.",
          lead: "Conte como sua empresa recebe mensagens hoje e vamos entender onde uma automação inteligente pode ajudar.",
          bandClass: "landing-page-cta-light",
          primaryAction: {
            label: "Conversar sobre automação",
            href: whatsappLink("Olá! Quero conversar sobre automação com IA para o WhatsApp da minha empresa."),
            newTab: true,
          },
          secondaryAction: {
            label: "Ver soluções para sites",
            to: routes.siteCreation,
          },
        }} />
      </Layout>
    </>
  );
}
