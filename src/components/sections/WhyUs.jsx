import { principles, processSteps } from '../../data/company';
import { useInView } from '../../hooks/useInView';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

function Process() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <div ref={ref} className={`process ${inView ? 'is-in' : ''}`}>
      <p className="process__label">How we work</p>
      <ol className="process__steps">
        {processSteps.map((s, i) => (
          <li key={s} style={{ '--i': i }}>
            <span className="process__node" aria-hidden="true" />
            <span className="process__num">0{i + 1}</span>
            <span className="process__name">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="why" className="section why">
      <div className="container">
        <div className="why__grid">
          <div className="why__aside">
            <Reveal className="eyebrow">
              <span className="eyebrow__index">04</span>
              <span className="eyebrow__line" aria-hidden="true" />
              <span>Why choose us</span>
            </Reveal>
            <Reveal as="h2" className="h2" delay={80}>
              Built with care.
              <br />
              <span className="muted">Delivered with pace.</span>
            </Reveal>
            <Reveal as="p" className="lead" delay={160}>
              We scope work honestly, build in short visible milestones and stay close after launch. That&rsquo;s
              the whole method.
            </Reveal>
            <Reveal delay={220}>
              <Button href="#contact" variant="ghost">
                Start a conversation
              </Button>
            </Reveal>
          </div>

          <ol className="principles">
            {principles.map((p, i) => (
              <Reveal as="li" className="principle" key={p.title} delay={i * 60}>
                <span className="principle__num">0{i + 1}</span>
                <div>
                  <h3 className="principle__title">{p.title}</h3>
                  <p className="principle__text">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Process />
      </div>
    </section>
  );
}
