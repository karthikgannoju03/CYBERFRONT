import { memo } from 'react';
import { VAPT_CARDS } from '../../data/content';

function VaptDetail() {
  return (
    <section className="vapt-detail" id="vapt">
      <div className="section-header">
        <span className="section-tag">Offensive Security Services</span>
        <h2 className="section-title">Deep Dive: VAPT Coverage</h2>
        <p className="section-sub">
          Comprehensive testing across every attack surface. We go beyond automated scans — real
          exploitation-focused manual testing.
        </p>
      </div>
      <div className="vapt-grid">
        {VAPT_CARDS.map((card) => (
          <div className="vapt-card" key={card.name}>
            <div className="vapt-icon">{card.icon}</div>
            <div className="vapt-name">{card.name}</div>
            <p className="vapt-desc">{card.desc}</p>
            <ul className="vapt-bullets">
              {card.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(VaptDetail);
