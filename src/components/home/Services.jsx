import { memo } from 'react';
import { Link } from 'react-router-dom';

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2L2 7v5c0 5.25 4.3 10.15 10 11.35C17.7 22.15 22 17.25 22 12V7L12 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

const BookIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 6h-2.18c.07-.44.18-.86.18-1.3C18 2.57 15.43 0 12.3 0 10.66 0 9.2.63 8.12 1.65L7 2.77 5.88 1.65C4.8.63 3.34 0 1.7 0H1v18h1.7c1.64 0 3.1.63 4.18 1.65L8 20.77l1.12-1.12C10.2 18.63 11.66 18 13.3 18H22V6h-2z" />
  </svg>
);

const SchoolIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
  </svg>
);

const SERVICES = [
  {
    num: '01',
    icon: ShieldIcon,
    name: 'VAPT',
    desc: 'Vulnerability Assessment & Penetration Testing across web apps, APIs, networks, mobile, and cloud. We find every gap before attackers do — OWASP Top 10, auth bypass, IDOR, SSRF, business logic flaws.',
    tags: ['Web App', 'Network', 'API', 'Mobile', 'Cloud'],
    link: { href: '#vapt', label: 'Explore VAPT →' },
  },
  {
    num: '02',
    icon: CheckIcon,
    name: 'SOC',
    desc: 'Security Operations Center — 24/7 threat monitoring, detection, and response. Real analysts. Real-time intelligence. No gap in coverage. Incident response built in.',
    tags: ['24/7 Monitoring', 'Threat Intel', 'IR'],
    link: { href: '#contact', label: 'Learn more →' },
  },
  {
    num: '03',
    icon: BookIcon,
    name: 'Consulting',
    desc: 'Security strategy, compliance (ISO 27001, SOC 2, GDPR), risk assessment, and architecture review. We translate security into business decisions — no jargon, no scare tactics.',
    tags: ['ISO 27001', 'SOC 2', 'GDPR', 'Risk'],
    link: { href: '#contact', label: 'Learn more →' },
  },
  {
    num: '04',
    icon: SchoolIcon,
    name: 'Training',
    desc: 'Hands-on cybersecurity training for teams and individuals — ethical hacking, SOC analyst programs, and security awareness. Built by a practitioner with 6+ years, not a classroom.',
    tags: ['Ethical Hacking', 'SOC Analyst', 'Awareness'],
    enroll: true,
  },
];

function Services() {
  return (
    <section className="services" id="services">
      <div className="section-header">
        <span className="section-tag">What We Do</span>
        <h2 className="section-title">Four Lines of Defence</h2>
        <p className="section-sub">
          Full-service offensive security — from code to cloud, from API to mobile. Every engagement led
          by a Certified Ethical Hacker.
        </p>
      </div>
      <div className="services-grid">
        {SERVICES.map((s) => {
          const Icon = s.icon;
          return (
            <div className="service-card" key={s.num}>
              <span className="service-num">{s.num}</span>
              <div className="service-icon">
                <Icon />
              </div>
              <div className="service-name">{s.name}</div>
              <p className="service-desc">{s.desc}</p>
              <div className="service-tags">
                {s.tags.map((tag) => (
                  <span className="service-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              {s.enroll ? (
                <Link to="/training" className="service-link enroll-btn">
                  Enroll for Online Training →
                </Link>
              ) : (
                <a href={s.link.href} className="service-link">
                  {s.link.label}
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default memo(Services);
