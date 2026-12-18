import { HiArrowUpRight } from 'react-icons/hi2';
import { projects } from '../../data/projects';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

// Gentle 3D tilt toward the cursor; CSS only applies it on hover-capable devices.
const tilt = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--tx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  el.style.setProperty('--ty', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
};
const untilt = (e) => {
  e.currentTarget.style.setProperty('--tx', 0);
  e.currentTarget.style.setProperty('--ty', 0);
};

function Project({ project, index, total }) {
  const flipped = index % 2 === 1;
  return (
    <article className={`project ${flipped ? 'project--flipped' : ''}`} aria-labelledby={`${project.id}-title`}>
      <Reveal className="project__media-wrap">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project__media"
          onMouseMove={tilt}
          onMouseLeave={untilt}
          aria-label={`Open ${project.title} live site (opens in a new tab)`}
        >
          <span className="project__bar" aria-hidden="true">
            <span className="project__dots">
              <i /> <i /> <i />
            </span>
            <span className="project__url">{project.displayUrl}</span>
          </span>
          <span className="project__img">
            <img
              src={project.image}
              alt={project.imageAlt}
              width="1344"
              height="756"
              loading="lazy"
              decoding="async"
            />
          </span>
          <span className="project__visit" aria-hidden="true">
            Visit live site <HiArrowUpRight />
          </span>
        </a>
      </Reveal>

      <div className="project__info">
        <Reveal className="project__count">
          {String(index + 1).padStart(2, '0')} <span>/ {String(total).padStart(2, '0')}</span>
        </Reveal>
        <Reveal as="p" className="project__meta" delay={60}>
          {project.region} · {project.category} · {project.year}
        </Reveal>
        <Reveal as="h3" id={`${project.id}-title`} className="project__title" delay={120}>
          {project.title}
        </Reveal>
        <Reveal as="p" className="project__summary" delay={180}>
          {project.summary}
        </Reveal>
        <Reveal as="ul" className="project__scope" delay={240}>
          {project.scope.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </Reveal>
        <Reveal className="project__foot" delay={300}>
          <ul className="tags" aria-label="Project type">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a className="link-arrow" href={project.url} target="_blank" rel="noopener noreferrer">
            {project.displayUrl} <HiArrowUpRight aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Reveal>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <SectionHeader
          index="03"
          eyebrow="Selected work"
          title="Live products, used by real customers."
          intro="A few recent launches across real estate and education, in the United States and Pakistan."
        />
        <div className="work__list">
          {projects.map((p, i) => (
            <Project key={p.id} project={p} index={i} total={projects.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
