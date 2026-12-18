import { useState } from 'react';
import { HiArrowUpRight } from 'react-icons/hi2';
import { company } from '../../data/company';
import Reveal from '../ui/Reveal';

const TOPICS = ['Website', 'Mobile app', 'AI & automation', 'Custom software', 'Not sure yet'];

export default function Contact() {
  const [topics, setTopics] = useState([]);

  const toggle = (t) => setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  // No backend yet: the form composes an email in the visitor's mail app.
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `New project inquiry from ${data.get('name')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      topics.length ? `Interested in: ${topics.join(', ')}` : null,
      '',
      data.get('message'),
    ]
      .filter((l) => l !== null)
      .join('\n');
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="eyebrow">
          <span className="eyebrow__index">05</span>
          <span className="eyebrow__line" aria-hidden="true" />
          <span>Contact</span>
        </Reveal>

        <Reveal as="h2" className="contact__title" delay={80}>
          Have an idea?
          <br />
          <span className="contact__title-accent">Let&rsquo;s build it.</span>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__direct" delay={140}>
            <p className="lead">
              Tell us what you&rsquo;re working on. We&rsquo;ll come back with honest next steps,
              even if we&rsquo;re not the right fit.
            </p>
            <a className="contact__email" href={`mailto:${company.email}`}>
              {company.email}
              <HiArrowUpRight aria-hidden="true" />
            </a>
            <ul className="contact__meta">
              <li>
                <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="link-arrow">
                  Chat on WhatsApp <HiArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={`tel:+${company.whatsapp}`} className="link-arrow">
                  {company.phone}
                </a>
              </li>
              <li>{company.location}</li>
            </ul>
          </Reveal>

          <Reveal as="form" className="form" delay={200} onSubmit={onSubmit}>
            <fieldset className="form__topics">
              <legend>What do you need?</legend>
              <div className="chips">
                {TOPICS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={`chip ${topics.includes(t) ? 'is-on' : ''}`}
                    aria-pressed={topics.includes(t)}
                    onClick={() => toggle(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="form__row">
              <div className="field">
                <input id="f-name" name="name" type="text" placeholder=" " autoComplete="name" required />
                <label htmlFor="f-name">Your name</label>
              </div>
              <div className="field">
                <input id="f-email" name="email" type="email" placeholder=" " autoComplete="email" required />
                <label htmlFor="f-email">Email</label>
              </div>
            </div>
            <div className="field">
              <textarea id="f-msg" name="message" rows="4" placeholder=" " required />
              <label htmlFor="f-msg">Tell us about the project</label>
            </div>

            <div className="form__submit">
              <button type="submit" className="btn btn--primary">
                <span className="btn__label">Send message</span>
                <span className="btn__icon" aria-hidden="true">
                  <HiArrowUpRight />
                </span>
              </button>
              <p className="form__note">Opens your email app with everything filled in.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
