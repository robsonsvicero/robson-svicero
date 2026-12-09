import { Quote } from "lucide-react";
import Card from "../../components/ui/Card/Card.jsx";
import Section from "../../components/ui/Section/Section.jsx";
import ScrollReveal from "../../components/ScrollReveal.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import { testimonialsContent } from "../../content/siteContent.js";

export default function Testimonials() {
  return (
    <Section className="testimonials-cta-section home-testimonials-section" id="depoimentos" aria-labelledby="sec-depoimentos" containerClassName="container stack testimonials-cta-layout">
      <SectionHeader label={testimonialsContent.eyebrow} title="A experiência de quem já trabalhou comigo." subtitle="Cada projeto é uma construção conjunta. A satisfação de quem confia no meu trabalho é uma das formas mais importantes de avaliar essa parceria." id="sec-depoimentos" align="center" />
      <div className="testimonials-proof-grid">
        {testimonialsContent.reviews.map((review) => (
          <ScrollReveal className="testimonial-proof-reveal" key={review.author}>
            <Card className="testimonial-proof-card glass-card">
              <div className="testimonial-proof-top" aria-hidden="true"><Quote /><span>Depoimento de cliente</span></div>
              <blockquote className="quote">{'“' + review.quote + '”'}</blockquote>
              <footer className="testimonial-proof-author">
                <p><strong>{review.author}</strong><span>{review.role} · {review.business}</span></p>
                <span className="testimonial-proof-segment">{review.segment}</span>
              </footer>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
