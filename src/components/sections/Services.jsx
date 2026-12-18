import {
  HiOutlineCommandLine,
  HiOutlineGlobeAlt,
  HiOutlineDevicePhoneMobile,
  HiOutlineSparkles,
  HiOutlinePaintBrush,
  HiOutlineRocketLaunch,
} from 'react-icons/hi2';
import { services } from '../../data/services';
import SectionHeader from '../ui/SectionHeader';
import Reveal from '../ui/Reveal';

const ICONS = {
  software: HiOutlineCommandLine,
  web: HiOutlineGlobeAlt,
  mobile: HiOutlineDevicePhoneMobile,
  ai: HiOutlineSparkles,
  design: HiOutlinePaintBrush,
  saas: HiOutlineRocketLaunch,
};

// A soft light follows the cursor inside each card.
const trackSpotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHeader
          index="02"
          eyebrow="Services"
          title="Everything it takes to ship a digital product."
          intro="One team for strategy, design and engineering, so nothing gets lost between handoffs."
        />

        <ul className="services__grid">
          {services.map((s, i) => {
            const Icon = ICONS[s.id];
            return (
              <Reveal as="li" key={s.id} delay={(i % 3) * 90} className="service" onMouseMove={trackSpotlight}>
                <div className="service__top">
                  <span className="service__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="service__num">0{i + 1}</span>
                </div>
                <h3 className="service__title">{s.title}</h3>
                <p className="service__text">{s.text}</p>
                <ul className="service__tags" aria-label={`${s.title} focus areas`}>
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
