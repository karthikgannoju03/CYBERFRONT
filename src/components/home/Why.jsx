import { memo } from 'react';
import { WHY_POINTS, METRICS } from '../../data/content';

function Why() {
  return (
    <section className="why" id="why">
      <div className="why-inner">
        <div className="why-left">
          <span className="section-tag section-tag--left">Why CyberFront</span>
          <h2 className="why-title">
            Born From The
            <br />
            Front Line.
          </h2>
          <p className="why-text">
            CyberFront was built by a Certified Ethical Hacker with over 6 years of experience studying
            every major attack in history — from the Morris Worm to SolarWinds. We don&apos;t theorise
            about threats. We&apos;ve spent years thinking like attackers so you never have to face one
            unprepared.
            <br />
            <br />
            For startups, we offer founder-level communication, startup-friendly pricing, and honest
            reporting — no scare tactics, no jargon, just clear findings and a clear path to resolution.
          </p>
          <div className="why-points">
            {WHY_POINTS.map((point) => (
              <div className="why-point" key={point.strong}>
                <div className="why-point-dot" />
                <div className="why-point-text">
                  <strong>{point.strong}</strong>
                  {point.text}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="why-right">
          {METRICS.map((m) => (
            <div className="metric-box" key={m.num}>
              <span className="metric-num">{m.num}</span>
              <div className="metric-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(Why);
