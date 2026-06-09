import { memo } from 'react';
import { TRUST_ITEMS } from '../../data/content';

function Trust() {
  return (
    <section className="trust">
      <div className="trust-label">Trusted by startup founders preparing for</div>
      <div className="trust-grid">
        {TRUST_ITEMS.map((item) => (
          <div className="trust-item" key={item.title}>
            <div className="trust-icon">{item.icon}</div>
            <div className="trust-title">{item.title}</div>
            <div className="trust-sub">{item.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(Trust);
