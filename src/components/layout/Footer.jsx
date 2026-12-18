import { company, navLinks } from '../../data/company';
import Logo from '../ui/Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>Software, web &amp; AI studio. We turn ideas into digital experiences.</p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h3>Studio</h3>
            <ul>
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:+${company.whatsapp}`}>{company.phone}</a>
              </li>
              <li className="footer__muted">{company.location}</li>
            </ul>
          </div>
        </div>

        <div className="footer__word" aria-hidden="true">
          QuantaXore
        </div>

        <div className="footer__bottom">
          <span>&copy; {company.year} QuantaXore. All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
