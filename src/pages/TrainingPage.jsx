import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/layout/Seo';
import '../styles/training.css';

const TrainingForm = lazy(() => import('../components/training/TrainingForm'));

function TrainingPage() {
  return (
    <div className="training-page">
      <Seo
        title="Online Training Enrollment — CyberFront"
        description="Hands-on cybersecurity training in ethical hacking, SOC operations, and security fundamentals — taught by a Certified Ethical Hacker."
        path="/training"
      />
      <nav className="training-nav">
        <Link to="/" className="nav-logo">
          CYBERFRONT
        </Link>
        <Link to="/" className="nav-back">
          ← Back to Site
        </Link>
      </nav>

      <div className="page-hero">
        <div className="page-hero-layout">
          <div className="page-hero-inner">
            <div className="page-tag">Online Training Enrollment</div>
            <h1 className="page-title">
              Start Your <span>Cyber Career</span>
              <br />
              The Right Way.
            </h1>
            <p className="page-sub">
              Hands-on training in ethical hacking, SOC operations, and security fundamentals — taught by
              a Certified Ethical Hacker with 6+ years of real-world experience. Fill in the form below to
              get started.
            </p>
          </div>
          <div className="page-hero-illustration" aria-hidden="true">
            <img src="/assets/png3.png" alt="" />
          </div>
        </div>
      </div>

      <main className="training-main">
        <div className="form-wrapper">
          <Suspense fallback={<p className="page-sub">Loading form...</p>}>
            <TrainingForm />
          </Suspense>
        </div>
      </main>

      <footer className="training-footer">
        <span className="footer-copy">© 2025 CyberFront. All rights reserved.</span>
        <span className="footer-tagline">&quot;We hold the line.&quot;</span>
      </footer>
    </div>
  );
}

export default TrainingPage;
