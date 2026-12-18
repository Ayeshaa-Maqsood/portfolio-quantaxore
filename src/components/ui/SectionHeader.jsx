import Reveal from './Reveal';

export default function SectionHeader({ index, eyebrow, title, intro, align = 'split' }) {
  return (
    <header className={`section-head section-head--${align}`}>
      <Reveal className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__line" aria-hidden="true" />
        <span>{eyebrow}</span>
      </Reveal>
      <div className="section-head__body">
        <Reveal as="h2" className="h2" delay={80}>
          {title}
        </Reveal>
        {intro && (
          <Reveal as="p" className="lead" delay={160}>
            {intro}
          </Reveal>
        )}
      </div>
    </header>
  );
}
