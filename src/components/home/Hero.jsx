import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { HERO_MICRO, HERO_STATS } from '../../data/content';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-scanline" />
      <div className="hero-content">
        <div className="hero-tag">Certified Ethical Hacker · 6+ Years · India</div>
        <h1 className="hero-title">
          Secure Your Startup,
          <br />
          <span>Prevent the Data Breach.</span>
        </h1>
        <p className="hero-sub">
          VAPT services for SaaS, Fintech, AI & growing startups. We identify vulnerabilities in your
          web app, APIs, cloud, and mobile apps — before attackers exploit them.
        </p>
        <div className="hero-micro">
          {HERO_MICRO.map((item) => (
            <span key={item} className="hero-micro-item">
              {item}
            </span>
          ))}
        </div>
        <div className="hero-buttons">
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate('/vapt-assessment')}
          >
            Submit Your Website or App for VAPT Assessment
          </button>
          <a href="#process" className="btn-ghost">
            Download Sample Report
          </a>
        </div>
      </div>
      <div className="hero-illustration" aria-hidden="true">
        <img src="/assets/png2.png" alt="" />
      </div>
      <div className="hero-stats">
        {HERO_STATS.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-num">{s.num}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(Hero);
