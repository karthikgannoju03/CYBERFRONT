import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo';
import '../styles/vapt.css';

const VaptAssessmentForm = lazy(() => import('../components/vapt/VaptAssessmentForm'));

function scrollToStepOne() {
  document.getElementById('testingType')?.scrollIntoView({ behavior: 'smooth' });
}

function VaptAssessmentPage() {
  return (
    <div className="vapt-page">
      <Seo
        title="VAPT Assessment Request — CyberFront"
        description="Submit your website or app for VAPT assessment. Free basic security testing for startups or full-scope advanced VAPT."
        path="/vapt-assessment"
      />

      <nav className="vapt-nav">
        <Link to="/" className="nav-logo">
          CYBERFRONT
        </Link>
        <Link to="/" className="nav-back">
          ← Back to Site
        </Link>
      </nav>

      <div className="announce-bar">
        <div className="announce-inner">
          <span className="announce-badge">🎁 Limited Offer</span>
          <div className="announce-text">
            We&apos;re now offering <em>Free Basic Security Testing</em> for startups
            <span className="announce-dot">◆</span>
            <span>No cost. No commitment. Real expert review.</span>
          </div>
          <button type="button" className="announce-cta" onClick={scrollToStepOne}>
            Claim Free Scan →
          </button>
        </div>
      </div>

      <div className="vapt-hero">
        <div className="vapt-hero-inner">
          <div className="vapt-hero-eyebrow">VAPT Assessment Request</div>
          <h1 className="vapt-hero-title">
            Submit Your Website or App
            <br />
            <span>for VAPT Assessment.</span>
          </h1>
          <p className="vapt-hero-sub">
            Tell us about your application and testing requirements. Our team reviews every submission
            personally and responds within 24 hours with a tailored scope and plan.
          </p>

          <div className="test-cards">
            <div className="test-card free-card">
              <div className="test-card-badge">🆓 Free</div>
              <div className="test-card-title">Basic Testing</div>
              <div className="test-card-desc">
                Surface-level security review covering headers, SSL, DNS, exposed files, and cookie
                flags.
              </div>
              <div className="test-card-price">₹0 — Complimentary</div>
              <div className="test-card-features">
                <span className="tcf">Security Headers Check</span>
                <span className="tcf">SSL / TLS Review</span>
                <span className="tcf">DNS Misconfiguration</span>
                <span className="tcf">Basic Exposure Report</span>
              </div>
            </div>
            <div className="test-card adv-card">
              <div className="test-card-badge">⚡ Premium</div>
              <div className="test-card-title">Advanced VAPT</div>
              <div className="test-card-desc">
                Full-scope penetration testing — authenticated, in-depth, with a detailed remediation
                report.
              </div>
              <div className="test-card-price">Custom Pricing</div>
              <div className="test-card-features">
                <span className="tcf">OWASP Top 10 Assessment</span>
                <span className="tcf">Auth & Session Testing</span>
                <span className="tcf">Business Logic Flaws</span>
                <span className="tcf">Full Deliverable Report</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Suspense fallback={<main className="vapt-main"><p className="section-sub">Loading form...</p></main>}>
        <VaptAssessmentForm />
      </Suspense>

      <footer className="vapt-footer">
        <span className="footer-copy">© 2025 CyberFront. All rights reserved.</span>
        <span className="footer-tagline">&quot;We hold the line.&quot;</span>
      </footer>
    </div>
  );
}

export default VaptAssessmentPage;
