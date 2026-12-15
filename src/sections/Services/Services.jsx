import { ArrowUpRight, Bot, Globe2 } from "lucide-react";
import { Link } from "react-router-dom";
import Section from "../../components/ui/Section/Section.jsx";
import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import Button from "../../components/ui/Button/Button.jsx";
import { routes } from "../../content/siteContent.js";

const solutions = [
  { icon: Globe2, eyebrow: "Presença digital", title: "Sites profissionais", description: "Uma presença digital que representa bem o seu negócio, explica o que você oferece, transmite confiança e facilita o contato.", items: ["Sites institucionais", "Landing pages", "Redesign de sites"], link: routes.siteCreation, linkLabel: "Conheça a criação de sites" },
  { icon: Bot, eyebrow: "Atendimento inteligente", title: "Automações inteligentes", description: "Mais agilidade para responder dúvidas, receber novos contatos e organizar as primeiras etapas do atendimento, com encaminhamento para uma pessoa quando necessário.", items: ["Respostas a Dúvidas frequentes", "Qualificação de contatos", "Encaminhamento para atendimento humano"], link: routes.automationService, linkLabel: "Conheça a automação com IA" },
];

export default function Services() {
  return (
    <Section className="home-solutions-section" id="solucoes" aria-labelledby="home-solutions-title" containerClassName="container home-solutions-container">
      <SectionHeader label="Como posso ajudar" title="Duas soluções para necessidades reais do seu negócio." subtitle="Cada empresa tem seus próprios desafios. Meu trabalho é entender o que precisa melhorar e desenvolver uma solução adequada à sua realidade." id="home-solutions-title" align="center" />
      <div className="home-solutions-grid">
        {solutions.map((solution) => {
          const Icon = solution.icon;
          return (
            <ScrollReveal key={solution.title} className="home-solution-reveal">
              <article className="home-solution-card">
                <div className="home-solution-icon" aria-hidden="true"><Icon size={26} /></div>
                <p className="eyebrow">{solution.eyebrow}</p>
                <h3>{solution.title}</h3>
                <p className="home-solution-description">{solution.description}</p>
                <ul>{solution.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link className="home-solution-link" to={solution.link}>{solution.linkLabel}<ArrowUpRight size={18} aria-hidden="true" /></Link>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
      <ScrollReveal>
        <div className="home-binho-callout">
          <img className="home-binho-callout-icone" src="/assets/images/binho-acenando.svg" alt="" width="72" height="72" loading="lazy" />
          <div className="home-binho-callout-texto">
            <h3>Conheça o Binho, meu atendente virtual</h3>
            <p>Em vez de só ler sobre automação, converse com uma: teste a demonstração e veja como seus clientes seriam atendidos.</p>
          </div>
          <Button to={routes.automationDemo}>Testar a demonstração</Button>
        </div>
      </ScrollReveal>
    </Section>
  );
}
