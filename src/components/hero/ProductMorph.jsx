import { useEffect, useRef, useState } from 'react';
import { BLOCKS, FRAME, STAGES, LINE_COUNT, lineTop, LINE_HEIGHT } from './morphLayouts';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Turns overall progress p (0..1) into the current stage pair and an eased mix.
 * Each stage segment has a hold at both ends so finished states can be read.
 */
function resolve(p) {
  const s = clamp(p) * (STAGES.length - 1);
  const i = Math.min(STAGES.length - 2, Math.floor(s));
  const mix = easeInOut(clamp((s - i - 0.16) / 0.68));
  return { i, mix };
}

function BlockUI({ kind }) {
  switch (kind) {
    case 'nav':
      return (
        <div className="mb-nav">
          <span className="mb-nav__logo" />
          <span className="mb-nav__links">
            <i /> <i /> <i />
          </span>
        </div>
      );
    case 'title':
      return <span className="mb-title">Ideas, shipped.</span>;
    case 'text':
      return (
        <div className="mb-text">
          <i /> <i />
        </div>
      );
    case 'button':
      return <span className="mb-button">Get started</span>;
    case 'media':
      return (
        <div className="mb-media">
          <span className="mb-media__ring" />
          <span className="mb-media__dot" />
        </div>
      );
    case 'card':
      return (
        <div className="mb-card">
          <span className="mb-card__icon" />
          <i />
          <i />
        </div>
      );
    case 'side':
      return (
        <div className="mb-side">
          <span className="mb-nav__logo" />
          <i className="is-active" /> <i /> <i /> <i />
        </div>
      );
    case 'chart':
      return (
        <div className="mb-chart">
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="mbChartFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--c-primary)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--c-primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 40 C 12 36, 18 30, 28 32 S 44 22, 54 24 S 70 12, 80 14 S 94 6, 100 4 L 100 50 L 0 50 Z"
              fill="url(#mbChartFill)"
            />
            <path
              d="M0 40 C 12 36, 18 30, 28 32 S 44 22, 54 24 S 70 12, 80 14 S 94 6, 100 4"
              fill="none"
              stroke="var(--c-primary)"
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      );
    default:
      return null;
  }
}

/**
 * The hero visual. Progress comes from `targetRef.current` (0..1), set by the
 * parent from scroll position (desktop) or a timer (touch / small screens).
 * All per-frame work writes styles directly; React only re-renders when the
 * active stage label changes.
 */
export default function ProductMorph({ targetRef, reduced, pointer, onSelect }) {
  const rootRef = useRef(null);
  const tiltRef = useRef(null);
  const frameRef = useRef(null);
  const blockRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    let p = targetRef.current ?? 0;
    let raf = 0;
    let visible = true;
    let lastActive = -1;
    const mouse = { x: 0, y: 0, cx: 0, cy: 0 };
    let first = true;

    const onMouse = (e) => {
      const r = root.getBoundingClientRect();
      mouse.x = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1.5, 1.5);
      mouse.y = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1.5, 1.5);
    };
    if (pointer && !reduced) window.addEventListener('mousemove', onMouse, { passive: true });

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;

      const target = clamp(targetRef.current ?? 0);
      const prevP = p;
      p = reduced ? target : p + (target - p) * 0.085;
      if (Math.abs(target - p) < 0.0004) p = target;

      mouse.cx += (mouse.x - mouse.cx) * 0.06;
      mouse.cy += (mouse.y - mouse.cy) * 0.06;

      const moved = first || p !== prevP;
      const mouseMoving = Math.abs(mouse.x - mouse.cx) + Math.abs(mouse.y - mouse.cy) > 0.0005;
      if (!moved && !mouseMoving) return;
      first = false;

      if (tiltRef.current && pointer && !reduced) {
        tiltRef.current.style.transform = `rotateX(${(-mouse.cy * 4).toFixed(3)}deg) rotateY(${(mouse.cx * 6).toFixed(3)}deg)`;
        root.style.setProperty('--px', mouse.cx.toFixed(4));
        root.style.setProperty('--py', mouse.cy.toFixed(4));
      }
      if (!moved) return;

      const { i, mix } = resolve(p);
      const ui = i === 0 ? mix : 1;
      const mobile = i === STAGES.length - 2 ? mix : 0;
      root.style.setProperty('--ui', ui.toFixed(4));
      root.style.setProperty('--mobile', mobile.toFixed(4));

      const fa = FRAME[i];
      const fb = FRAME[i + 1];
      const f = frameRef.current.style;
      f.left = `${lerp(fa[0], fb[0], mix)}%`;
      f.top = `${lerp(fa[1], fb[1], mix)}%`;
      f.width = `${lerp(fa[2], fb[2], mix)}%`;
      f.height = `${lerp(fa[3], fb[3], mix)}%`;
      f.borderRadius = `${lerp(fa[4], fb[4], mix)}px`;

      BLOCKS.forEach((b, k) => {
        const el = blockRefs.current[k];
        if (!el) return;
        const a = b.rects[i];
        const c = b.rects[i + 1];
        const s = el.style;
        s.left = `${lerp(a[0], c[0], mix)}%`;
        s.top = `${lerp(a[1], c[1], mix)}%`;
        s.width = `${lerp(a[2], c[2], mix)}%`;
        s.height = `${lerp(a[3], c[3], mix)}%`;
        s.opacity = lerp(b.opacity[i], b.opacity[i + 1], mix).toFixed(3);
      });

      const now = Math.round(i + mix);
      if (now !== lastActive) {
        lastActive = now;
        setActive(now);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(root);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('mousemove', onMouse);
    };
  }, [targetRef, reduced, pointer]);

  return (
    <div className="morph" ref={rootRef}>
      <div className="morph__box">
        <svg className="morph__orbit" viewBox="0 0 600 480" aria-hidden="true">
          <ellipse id="morphOrbitPath" cx="300" cy="240" rx="290" ry="118" />
          <path
            id="morphOrbitMotion"
            d="M 10 240 A 290 118 0 1 1 590 240 A 290 118 0 1 1 10 240"
            fill="none"
            stroke="none"
          />
          <circle r="4" className="morph__orbit-dot" cx={reduced ? 590 : 0} cy={reduced ? 240 : 0}>
            {!reduced && (
              <animateMotion dur="22s" repeatCount="indefinite">
                <mpath href="#morphOrbitMotion" />
              </animateMotion>
            )}
          </circle>
        </svg>

        <div className="morph__tilt" ref={tiltRef}>
          <div className="morph__frame" ref={frameRef} aria-hidden="true">
            <div className="morph__chrome">
              <div className="morph__browser">
                <span className="morph__dots">
                  <i /> <i /> <i />
                </span>
                <span className="morph__url" key={active}>
                  {STAGES[active].id === 'mobile' ? STAGES[2].chrome : STAGES[active].chrome}
                </span>
              </div>
              <div className="morph__status">
                <span>9:41</span>
                <span className="morph__notch" />
                <span className="morph__signal">
                  <i /> <i /> <i />
                </span>
              </div>
            </div>

            <div className="morph__gutter">
              {Array.from({ length: LINE_COUNT }, (_, n) => (
                <span key={n} style={{ top: `${lineTop(n)}%`, height: `${LINE_HEIGHT}%` }}>
                  {n + 1}
                </span>
              ))}
            </div>

            {BLOCKS.map((b, k) => (
              <div
                key={b.id}
                ref={(el) => (blockRefs.current[k] = el)}
                className={`mb mb--${b.kind} mb--${b.id}`}
              >
                <code className="mb__code" style={{ '--line': b.line }}>
                  {b.code.map(([cls, text], n) => (
                    <span key={n} className={`tk-${cls}`}>
                      {text}
                    </span>
                  ))}
                </code>
                <div className="mb__ui">
                  <BlockUI kind={b.kind} />
                </div>
              </div>
            ))}
          </div>

          <div className="morph__chip morph__chip--a" aria-hidden="true">
            <span className="morph__chip-dot" /> Live in production
          </div>
          <div className="morph__chip morph__chip--b" aria-hidden="true">
            Web · iOS · Android
          </div>
        </div>
      </div>

      <div className="morph__stages" role="group" aria-label="Show product stage">
        {STAGES.map((s, n) => (
          <button
            key={s.id}
            type="button"

            aria-pressed={active === n}
            className={`morph__stage ${active === n ? 'is-active' : ''}`}
            onClick={() => onSelect(n)}
          >
            <span className="morph__stage-num">0{n + 1}</span>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
