import Button from "../../components/ui/Button/Button.jsx";
import Section from "../../components/ui/Section/Section.jsx";
import ScrollReveal from "../../components/ScrollReveal.jsx";
import { contactLinks } from "../../content/siteContent.js";

export default function HomeCta() {
  return (
    <Section id="contato" className="home-cta-section cta-home-band" aria-labelledby="home-cta-title" containerClassName="container home-cta-layout">
      <ScrollReveal className="stack home-cta-copy">
        <p className="eyebrow">Vamos conversar</p>
        <h2 id="home-cta-title">Seu negócio pode dar o próximo passo.</h2>
        <p className="lead">Seja para criar um site, melhorar uma presença digital existente ou organizar o atendimento com automações, podemos começar entendendo o que sua empresa precisa.</p>
        <p className="home-cta-note">Sem soluções prontas para problemas diferentes. Primeiro, conversamos. Depois, definimos o melhor caminho.</p>
      </ScrollReveal>
      <ScrollReveal className="home-cta-actions">
        <Button href={contactLinks.whatsapp} target="_blank" rel="noreferrer noopener" title="Conversar pelo WhatsApp">Conversar pelo WhatsApp</Button>
        <Button href={contactLinks.whatsapp} variant="secondary" title="Enviar uma mensagem">Enviar uma mensagem</Button>
      </ScrollReveal>
    </Section>
  );
}
