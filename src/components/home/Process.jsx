import { memo } from 'react';
import { PROCESS_STEPS } from '../../data/content';

function Process() {
  return (
    <section className="process" id="process">
      <div className="section-header">
        <span className="section-tag">How We Work</span>
        <h2 className="section-title">The CyberFront Process</h2>
        <p className="section-sub">
          A structured, repeatable engagement model built for speed and clarity — designed for startups
          that can&apos;t afford delays.
        </p>
      </div>
      <div className="process-steps">
        {PROCESS_STEPS.map((step) => (
          <div className="step" key={step.num}>
            <div className="step-circle">{step.num}</div>
            <div className="step-name">{step.name}</div>
            <p className="step-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default memo(Process);
