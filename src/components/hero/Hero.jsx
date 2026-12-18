import { useCallback, useEffect, useRef } from 'react';
import { company, rotatingWords } from '../../data/company';
import { useDesktopMotion, useReducedMotion } from '../../hooks/useMedia';
import Button from '../ui/Button';
import ProductMorph from './ProductMorph';
import { KineticHeadline, WordRotator } from './KineticHeadline';
import { STAGES } from './morphLayouts';
import '../../styles/hero.css';

const LAST = STAGES.length - 1;
const AUTO_STEP_MS = 3800;

export default function Hero() {
  const reduced = useReducedMotion();
  const desktop = useDesktopMotion();
  const scrollMode = desktop && !reduced;

  const sectionRef = useRef(null);
  const targetRef = useRef(0);
  const autoRef = useRef({ step: 0, pausedUntil: 0 });

  /* Desktop: the morph follows normal page scroll through a tall section with a sticky stage. */
  useEffect(() => {
    if (!scrollMode) return undefined;
    const section = sectionRef.current;
    let ticking = false;

    const update = () => {
      ticking = false;
      const r = section.getBoundingClientRect();
      const range = section.offsetHeight - window.innerHeight;
      const p = range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0;
      targetRef.current = p;
      section.style.setProperty('--hero-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollMode]);

  /* Touch / small screens: the sequence plays on its own, gently, and loops. */
  useEffect(() => {
    if (scrollMode || reduced) {
      if (!scrollMode) targetRef.current = 0;
      return undefined;
    }
    targetRef.current = 0;
    autoRef.current.step = 0;
    const id = setInterval(() => {
      const a = autoRef.current;
      if (Date.now() < a.pausedUntil) return;
      a.step = (a.step + 1) % (LAST + 1);
      targetRef.current = a.step / LAST;
    }, AUTO_STEP_MS);
    return () => clearInterval(id);
  }, [scrollMode, reduced]);

  const onSelect = useCallback(
    (n) => {
      if (scrollMode) {
        const section = sectionRef.current;
        const top = section.getBoundingClientRect().top + window.scrollY;
        const range = section.offsetHeight - window.innerHeight;
        window.scrollTo({ top: top + (n / LAST) * range, behavior: 'smooth' });
      } else {
        autoRef.current.step = n;
        autoRef.current.pausedUntil = Date.now() + 12000;
        targetRef.current = n / LAST;
      }
    },
    [scrollMode],
  );

  return (
    <section id="top" ref={sectionRef} className={`hero ${scrollMode ? 'hero--scroll' : ''}`}>
      <div className="hero__sticky">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow">
              <span className="pulse-dot" aria-hidden="true" />
              {company.tagline}
            </p>

            <KineticHeadline
              label="We turn ideas into digital experiences."
              lines={[
                ['We', 'turn', 'ideas'],
                ['into', { em: 'digital' }],
                [{ em: 'experiences.' }],
              ]}
            />

            <WordRotator prefix="Built to" words={rotatingWords} reduced={reduced} />

            <p className="hero__intro">
              We design and engineer websites, mobile apps, AI automation and business software for
              founders and growing companies, from first sketch to production.
            </p>

            <div className="hero__ctas">
              <Button href="#contact" magnetic>
                Start a project
              </Button>
              <Button href="#work" variant="ghost" arrow={false}>
                View our work
              </Button>
            </div>
          </div>

          <div className="hero__visual">
            <ProductMorph
              targetRef={targetRef}
              reduced={reduced}
              pointer={desktop}
              onSelect={onSelect}
            />
          </div>
        </div>

        {scrollMode && (
          <div className="hero__cue" aria-hidden="true">
            <span>Scroll to build</span>
            <span className="hero__cue-track">
              <span className="hero__cue-fill" />
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
