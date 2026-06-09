import { memo, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { submitVapt, ApiError } from '../../utils/api';
import { sanitizeText, sanitizeUrl } from '../../utils/sanitize';
import { validateVaptStep } from '../../utils/validation';
import { useToast } from '../../context/ToastContext';

const INITIAL = {
  companyName: '',
  contactName: '',
  designation: '',
  bizEmail: '',
  phone: '',
  companyWebsite: '',
  industry: '',
  assetType: '',
  envType: '',
  auth1: false,
  auth2: false,
};

const DESIGNATIONS = ['Founder', 'CEO', 'CTO', 'Engineering Manager', 'Security Lead', 'Other'];
const INDUSTRIES = [
  'FinTech',
  'Healthcare',
  'E-commerce',
  'SaaS',
  'EdTech',
  'Logistics',
  'Manufacturing',
  'Other',
];
const ASSET_TYPES = [
  'Web Application',
  'Mobile Application (Android)',
  'Mobile Application (iOS)',
];
const ENV_TYPES = ['Development / Staging', 'Production (Live)'];

function generateRef() {
  return `CF-${Date.now().toString(36).toUpperCase().slice(-8)}`;
}

function VaptAssessmentForm() {
  const { addToast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTesting, setSelectedTesting] = useState('');
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [refId, setRefId] = useState('');
  const [thankYouEmail, setThankYouEmail] = useState('');
  const [thankYouIcon, setThankYouIcon] = useState('🛡️');

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const selectTesting = (type) => {
    setSelectedTesting(type);
    setErrors((prev) => ({ ...prev, testingType: undefined }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFields((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: undefined, auth: undefined }));
  };

  const getPayload = useCallback(() => {
    const isFree = selectedTesting === 'basic';
    return {
      testingType: isFree ? 'Basic Testing (Free)' : 'Advanced VAPT (Paid)',
      companyName: sanitizeText(fields.companyName, 120),
      contactName: sanitizeText(fields.contactName, 120),
      designation: sanitizeText(fields.designation, 80),
      businessEmail: sanitizeText(fields.bizEmail, 254),
      phoneNumber: sanitizeText(fields.phone, 20),
      companyWebsite: sanitizeUrl(fields.companyWebsite) || sanitizeText(fields.companyWebsite, 2048),
      industryType: sanitizeText(fields.industry, 80),
      assetType: sanitizeText(fields.assetType, 120),
      environmentType: sanitizeText(fields.envType, 80),
      authorizationConfirmation: fields.auth1 && fields.auth2,
    };
  }, [fields, selectedTesting]);

  const runStepValidation = (step) => {
    const payload = getPayload();
    const { valid, errors: stepErrors } = validateVaptStep(step, {
      ...payload,
      selectedTesting,
      auth1: fields.auth1,
      auth2: fields.auth2,
    });
    setErrors(stepErrors);
    return valid;
  };

  const goToStep = (n) => {
    if (n > currentStep) return;
    setCurrentStep(n);
    scrollTop();
  };

  const nextStep = (from) => {
    if (!runStepValidation(from)) {
      addToast('Please fix the highlighted fields.', 'error');
      return;
    }
    setCurrentStep(from + 1);
    scrollTop();
  };

  const prevStep = (from) => {
    setCurrentStep(from - 1);
    scrollTop();
  };

  const handleSubmit = async () => {
    if (!runStepValidation(3) || submitting) return;

    const ref = generateRef();

    setSubmitting(true);
    try {
      const payload = getPayload();
      await submitVapt({
        testingType: payload.testingType,
        companyName: payload.companyName,
        contactPerson: payload.contactName,
        designation: payload.designation,
        businessEmail: payload.businessEmail,
        phoneNumber: payload.phoneNumber,
        companyWebsite: payload.companyWebsite,
        industryType: payload.industryType,
        assetType: payload.assetType,
        environmentType: payload.environmentType,
        authorizationConfirmation: payload.authorizationConfirmation,
      });
      setRefId(ref);
      setThankYouEmail(payload.businessEmail);
      setThankYouIcon(selectedTesting === 'basic' ? '🎁' : '🛡️');
      setSuccess(true);
      addToast('VAPT assessment request submitted successfully!', 'success');
      scrollTop();
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
      addToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFields(INITIAL);
    setErrors({});
    setSelectedTesting('');
    setCurrentStep(1);
    setSuccess(false);
    setRefId('');
    setThankYouEmail('');
    scrollTop();
  };

  const stepClass = (n) => {
    if (n < currentStep) return 'progress-step done';
    if (n === currentStep) return 'progress-step active';
    return 'progress-step';
  };

  const errClass = (key) => (errors[key] ? 'has-err' : '');

  if (success) {
    return (
      <main className="vapt-main">
        <div className="form-shell">
          <div className="vapt-thank-you">
        <div className="ty-icon">{thankYouIcon}</div>
        <div className="ty-line" />
        <div className="ty-title">Request Submitted.</div>
        <p className="ty-main">Your VAPT assessment request has been received by CyberFront.</p>
        <p className="ty-sub">
          Our team will review your scope details and contact you at{' '}
          <strong style={{ color: 'var(--white)' }}>{thankYouEmail}</strong> within 24 hours.
        </p>
        <div className="ty-ref">REF #{refId}</div>
        <div className="ty-actions">
          <Link to="/" className="ty-btn ty-btn-primary">
            ← Back to Home
          </Link>
          <button type="button" className="ty-btn ty-btn-ghost" onClick={resetForm}>
            Submit Another Request
          </button>
        </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <div className="progress-wrap">
        <div className="progress-steps">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              className={stepClass(n)}
              id={`prog-${n}`}
              onClick={() => goToStep(n)}
            >
              <div className="step-num">{n}</div>
              <span className="step-label">
                {n === 1 ? 'Company' : n === 2 ? 'Scope' : 'Authorization'}
              </span>
            </button>
          ))}
        </div>
      </div>

      <main className="vapt-main">
        <div className="form-shell">
          <div className={`form-section${currentStep === 1 ? ' active' : ''}`} id="step-1">
            <div className="section-header">
              <div className="section-label">Step 1 of 3</div>
              <div className="section-title">Company Information</div>
              <p className="section-sub">
                Tell us about your organisation and who we&apos;ll be working with.
              </p>
            </div>

            <div className="vapt-field" id="testingType">
              <span className="vapt-field-label">Testing Type *</span>
              <div className="testing-selector">
                <div
                  className={`testing-option${selectedTesting === 'basic' ? ' selected-free' : ''}`}
                  id="opt-basic"
                  role="button"
                  tabIndex={0}
                  onClick={() => selectTesting('basic')}
                  onKeyDown={(e) => e.key === 'Enter' && selectTesting('basic')}
                >
                  <input type="radio" name="testingType" readOnly checked={selectedTesting === 'basic'} />
                  <div className="to-badge free">🆓 Free</div>
                  <div className="to-title">Basic Testing</div>
                  <div className="to-desc">
                    Surface-level scan. Headers, SSL, DNS, and basic exposure checks.
                  </div>
                  <div className="to-price free">₹0 — Complimentary</div>
                  <div className="to-check">✓</div>
                </div>
                <div
                  className={`testing-option${selectedTesting === 'advanced' ? ' selected-adv' : ''}`}
                  id="opt-advanced"
                  role="button"
                  tabIndex={0}
                  onClick={() => selectTesting('advanced')}
                  onKeyDown={(e) => e.key === 'Enter' && selectTesting('advanced')}
                >
                  <input type="radio" name="testingType" readOnly checked={selectedTesting === 'advanced'} />
                  <div className="to-badge paid">⚡ Premium</div>
                  <div className="to-title">Advanced VAPT</div>
                  <div className="to-desc">
                    Full penetration test with authenticated testing and detailed report.
                  </div>
                  <div className="to-price paid">Custom Pricing</div>
                  <div className="to-check">✓</div>
                </div>
              </div>
              {errors.testingType && <div className="vapt-field-err">{errors.testingType}</div>}
            </div>

            <div className="vapt-field">
              <label className="vapt-field-label" htmlFor="companyName">
                Company Name *
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                placeholder="Your legal company name"
                value={fields.companyName}
                onChange={handleChange}
                className={errClass('companyName')}
              />
              {errors.companyName && <div className="vapt-field-err">{errors.companyName}</div>}
            </div>

            <div className="vapt-two-col">
              <div className="vapt-field">
                <label className="vapt-field-label" htmlFor="contactName">
                  Contact Person *
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="contactName"
                  placeholder="Full name"
                  value={fields.contactName}
                  onChange={handleChange}
                  className={errClass('contactName')}
                />
                {errors.contactName && <div className="vapt-field-err">{errors.contactName}</div>}
              </div>
              <div className="vapt-field">
                <label className="vapt-field-label" htmlFor="designation">
                  Designation *
                </label>
                <select
                  id="designation"
                  name="designation"
                  value={fields.designation}
                  onChange={handleChange}
                  className={errClass('designation')}
                >
                  <option value="">— Select role —</option>
                  {DESIGNATIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {errors.designation && <div className="vapt-field-err">{errors.designation}</div>}
              </div>
            </div>

            <div className="vapt-two-col">
              <div className="vapt-field">
                <label className="vapt-field-label" htmlFor="bizEmail">
                  Business Email *
                </label>
                <input
                  type="email"
                  id="bizEmail"
                  name="bizEmail"
                  placeholder="you@company.com"
                  autoComplete="email"
                  value={fields.bizEmail}
                  onChange={handleChange}
                  className={errClass('bizEmail')}
                />
                <div className="vapt-field-hint">Report will be delivered to this email.</div>
                {errors.bizEmail && <div className="vapt-field-err">{errors.bizEmail}</div>}
              </div>
              <div className="vapt-field">
                <label className="vapt-field-label" htmlFor="phone">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  autoComplete="tel"
                  value={fields.phone}
                  onChange={handleChange}
                  className={errClass('phone')}
                />
                {errors.phone && <div className="vapt-field-err">{errors.phone}</div>}
              </div>
            </div>

            <div className="vapt-field">
              <label className="vapt-field-label" htmlFor="companyWebsite">
                Company Website *
              </label>
              <input
                type="url"
                id="companyWebsite"
                name="companyWebsite"
                placeholder="https://yourcompany.com"
                value={fields.companyWebsite}
                onChange={handleChange}
                className={errClass('companyWebsite')}
              />
              {errors.companyWebsite && <div className="vapt-field-err">{errors.companyWebsite}</div>}
            </div>

            <div className="vapt-field">
              <label className="vapt-field-label" htmlFor="industry">
                Industry
              </label>
              <select id="industry" name="industry" value={fields.industry} onChange={handleChange}>
                <option value="">— Select your industry —</option>
                {INDUSTRIES.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>

            <div className="nav-btns">
              <span className="step-counter">Step 1 of 3</span>
              <button type="button" className="btn-next" onClick={() => nextStep(1)}>
                Next — Security Scope →
              </button>
            </div>
          </div>

          <div className={`form-section${currentStep === 2 ? ' active' : ''}`} id="step-2">
            <div className="section-header">
              <div className="section-label">Step 2 of 3</div>
              <div className="section-title">Security Assessment Scope</div>
              <p className="section-sub">
                Define what asset and environment is in scope for this engagement.
              </p>
            </div>

            <div className="vapt-field">
              <label className="vapt-field-label" htmlFor="assetType">
                Asset Type *
              </label>
              <select
                id="assetType"
                name="assetType"
                value={fields.assetType}
                onChange={handleChange}
                className={errClass('assetType')}
              >
                <option value="">— Select asset type —</option>
                {ASSET_TYPES.map((a) => (
                  <option key={a} value={a}>
                    {a === 'Mobile Application (Android)'
                      ? 'Mobile Application — Android'
                      : a === 'Mobile Application (iOS)'
                        ? 'Mobile Application — iOS'
                        : a}
                  </option>
                ))}
              </select>
              <div className="vapt-field-hint">
                Select the primary asset you want assessed. For multiple assets, submit a separate
                request or mention in additional info.
              </div>
              {errors.assetType && <div className="vapt-field-err">{errors.assetType}</div>}
            </div>

            <div className="vapt-field">
              <label className="vapt-field-label" htmlFor="envType">
                Environment Type *
              </label>
              <select
                id="envType"
                name="envType"
                value={fields.envType}
                onChange={handleChange}
                className={errClass('envType')}
              >
                <option value="">— Select environment —</option>
                {ENV_TYPES.map((e) => (
                  <option key={e} value={e}>
                    {e === 'Development / Staging'
                      ? 'Development / Staging — Not yet live'
                      : 'Production — Already live and serving users'}
                  </option>
                ))}
              </select>
              <div className="vapt-field-hint">
                If production, we take extra precautions to avoid disruption.
              </div>
              {errors.envType && <div className="vapt-field-err">{errors.envType}</div>}
            </div>

            <div className="nav-btns">
              <button type="button" className="btn-prev" onClick={() => prevStep(2)}>
                ← Back
              </button>
              <div className="nav-btns-right">
                <span className="step-counter">Step 2 of 3</span>
                <button type="button" className="btn-next" onClick={() => nextStep(2)}>
                  Next — Authorization →
                </button>
              </div>
            </div>
          </div>

          <div className={`form-section${currentStep === 3 ? ' active' : ''}`} id="step-3">
            <div className="section-header">
              <div className="section-label">Step 3 of 3</div>
              <div className="section-title">Authorization & Legal</div>
              <p className="section-sub">
                Security testing without explicit authorization is illegal. These confirmations are
                mandatory before any engagement can proceed.
              </p>
            </div>

            <div className="auth-box">
              <div className="auth-box-title">⚠️ Legal Authorization Required</div>
              <p className="auth-box-body">
                CyberFront will not perform any security testing without explicit written authorization
                from the asset owner. By checking the boxes below you are providing that authorization
                under your legal capacity as an officer of the organization.
              </p>
            </div>

            <div className="vapt-field">
              <span className="vapt-field-label">Authorization Confirmations *</span>
              <div className="check-group" id="authGroup">
                <label className={`check-item auth-item${fields.auth1 ? ' selected' : ''}`}>
                  <input
                    type="checkbox"
                    id="auth1"
                    name="auth1"
                    checked={fields.auth1}
                    onChange={handleChange}
                  />
                  <span className="check-item-label">
                    <strong>I confirm asset ownership / written authorization</strong>
                    My organization owns, or has explicit written permission from the owner to
                    authorize security testing on, all assets listed in this submission.
                  </span>
                </label>
                <label className={`check-item auth-item${fields.auth2 ? ' selected' : ''}`}>
                  <input
                    type="checkbox"
                    id="auth2"
                    name="auth2"
                    checked={fields.auth2}
                    onChange={handleChange}
                  />
                  <span className="check-item-label">
                    <strong>I authorize CyberFront to perform security assessment activities</strong>
                    I authorize CyberFront and its personnel to conduct vulnerability assessment and
                    penetration testing activities within the approved scope defined in this submission.
                  </span>
                </label>
              </div>
              {errors.auth && <div className="vapt-field-err">{errors.auth}</div>}
            </div>

            <div className="nav-btns">
              <button type="button" className="btn-prev" onClick={() => prevStep(3)}>
                ← Back
              </button>
              <div className="nav-btns-right">
                <span className="step-counter">Step 3 of 3</span>
                <button
                  type="button"
                  className="btn-submit-final"
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? 'Submitting...' : '🔐 Submit Assessment Request'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default memo(VaptAssessmentForm);
