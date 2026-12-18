import { useEffect, useRef } from 'react';
import { aboutFacts } from '../../data/company';
import { useReducedMotion } from '../../hooks/useMedia';
import Reveal from '../ui/Reveal';

const STATEMENT =
  'QuantaXore is a software studio for ambitious ideas. We pair product thinking with careful engineering, so what we ship is clear to use, fast to load and easy to grow.';

/** Words brighten one by one as the paragraph moves through the viewport. */
function ScrollLitText({ text }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const words = [...el.querySelectorAll('.lit__w')];
    if (reduced) {
      words.forEach((w) => w.classList.add('is-lit'));
      return undefined;
    }
    let raf = 0;
    let lastN = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.82 - r.top) / (r.height + vh * 0.3)));
      const n = Math.round(p * words.length);
      if (n === lastN) return;
      lastN = n;
      words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  return (
    <p ref={ref} className="lit">
      {text.split(' ').map((w, i) => (
        <span key={i} className="lit__w">
          {w}{' '}
        </span>
      ))}
    </p>
  );
}

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal className="eyebrow">
          <span className="eyebrow__index">01</span>
          <span className="eyebrow__line" aria-hidden="true" />
          <span>About us</span>
        </Reveal>

        <ScrollLitText text={STATEMENT} />

        <dl className="about__facts">
          {aboutFacts.map((f, i) => (
            <Reveal className="about__fact" key={f.label} delay={i * 90}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
