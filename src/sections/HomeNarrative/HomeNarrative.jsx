import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button/Button.jsx";
import Section from "../../components/ui/Section/Section.jsx";
import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import { contactLinks, routes } from "../../content/siteContent.js";

const steps = [
  { number: "01", title: "Entendimento", description: "Conheço seu negócio, seus objetivos e os desafios que precisam de atenção." },
  { number: "02", title: "Planejamento", description: "Organizo as informações e defino a solução mais adequada à necessidade identificada." },
  { number: "03", title: "Desenvolvimento", description: "Transformo o planejamento em uma solução funcional, clara e adequada à realidade da empresa." },
  { number: "04", title: "Entrega e acompanhamento", description: "Apresento a solução, realizamos os ajustes previstos e oriento sua utilização." },
];

export default function HomeNarrative() {
  return (
    <>
      <Section className="home-context-section" aria-labelledby="home-context-title" containerClassName="container home-context-layout">
        <ScrollReveal className="home-context-intro">
          <p className="eyebrow">Presença digital e atendimento</p>
          <h2 id="home-context-title">Estar na internet é importante. Fazer isso funcionar para o seu negócio é ainda mais.</h2>
        </ScrollReveal>
        <ScrollReveal className="home-context-copy">
          <p>Seu site é, muitas vezes, o primeiro contato de um potencial cliente com sua empresa. E a experiência não termina quando ele encontra o que procura. É preciso facilitar o contato, responder às dúvidas e conduzir cada oportunidade.</p>
          <p>Um site que não comunica bem pode gerar dúvidas. Um atendimento desorganizado pode fazer contatos importantes se perderem.</p>
          <p className="home-context-emphasis">Por isso, presença digital e atendimento precisam trabalhar em conjunto.</p>
        </ScrollReveal>
      </Section>

      <Section className="home-connection-section" aria-labelledby="home-connection-title" containerClassName="container home-connection-layout">
        <div className="home-connection-copy">
          <p className="eyebrow">Uma experiência conectada</p>
          <h2 id="home-connection-title">Da primeira visita ao atendimento: uma experiência mais simples para seus clientes.</h2>
          <p>Imagine alguém encontrando sua empresa na internet, conhecendo seus serviços pelo site e iniciando uma conversa pelo WhatsApp.</p>
          <p>O site apresenta. A automação recebe, orienta e organiza o contato.</p>
          <p>Quando essas soluções trabalham juntas, seu negócio oferece uma experiência mais clara desde a descoberta até o atendimento.</p>
          <p className="home-connection-note">E não é necessário contratar tudo de uma vez. Podemos começar pelo que sua empresa realmente precisa.</p>
          <Button href={contactLinks.whatsapp} target="_blank" rel="noreferrer noopener" className="home-connection-cta">Melhorar a experiência dos clientes</Button>
        </div>
        <div className="home-connection-visual" aria-label="Jornada do cliente: descoberta, informação e atendimento">
          <div className="home-journey-step"><span>01</span><strong>Descoberta</strong><small>Seu cliente encontra sua empresa</small></div>
          <div className="home-journey-arrow" aria-hidden="true">↓</div>
          <div className="home-journey-step"><span>02</span><strong>Informação</strong><small>Conhece seus serviços e diferenciais</small></div>
          <div className="home-journey-arrow" aria-hidden="true">↓</div>
          <div className="home-journey-step"><span>03</span><strong>Atendimento</strong><small>Encontra orientação e o próximo passo</small></div>
        </div>
      </Section>

      <Section className="home-process-section" aria-labelledby="home-process-title" containerClassName="container home-process-layout">
        <SectionHeader label="Como trabalho" title="Não começamos pelo site. Começamos pelo seu negócio." subtitle="Antes de pensar em páginas, funcionalidades ou automações, precisamos entender o contexto da sua empresa." id="home-process-title" align="left" />
        <div className="home-process-intro">
          <p>O que você oferece? Quem são seus clientes? Como acontece o atendimento? Quais dificuldades precisam ser resolvidas?</p>
          <p>A partir dessas respostas, definimos o caminho mais adequado.</p>
        </div>
        <ol className="home-process-list">
          {steps.map((step) => (
            <li key={step.number}>
              <span className="home-process-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="home-about-section" aria-labelledby="home-about-title" containerClassName="container home-about-layout">
        <div className="home-about-image"><img src="/assets/images/sobre-robson.webp" alt="Robson Svicero" loading="lazy" /></div>
        <div className="home-about-copy">
          <p className="eyebrow">Quem está por trás do trabalho</p>
          <h2 id="home-about-title">Por trás de cada solução, existe alguém que procura entender o negócio.</h2>
          <p>Sou Robson Svicero. Minha trajetória reúne experiências em administração, implantação de sistemas, design e desenvolvimento de soluções digitais.</p>
          <p>Gosto de entender como as coisas funcionam, identificar dificuldades e encontrar maneiras de tornar processos e experiências mais simples.</p>
          <p>Hoje, concentro meu trabalho na criação de sites profissionais e automações inteligentes para pequenos negócios, sempre buscando unir clareza, funcionalidade e uma boa experiência para quem utiliza cada solução.</p>
          <Link className="home-about-link" to={routes.about}>Conheça minha trajetória <ArrowUpRight size={18} /></Link>
        </div>
      </Section>
    </>
  );
}
