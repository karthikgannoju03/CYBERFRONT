import { memo, useCallback, useState } from 'react';
import { submitTraining, ApiError } from '../../utils/api';
import { sanitizeText } from '../../utils/sanitize';
import { validateTrainingForm } from '../../utils/validation';
import { useToast } from '../../context/ToastContext';

const INITIAL = {
  fullName: '',
  phone: '',
  email: '',
  status: '',
  course: '',
  year: '',
};

const YEAR_OPTIONS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Final Year',
  'Post Graduate',
];

function TrainingForm() {
  const { addToast } = useToast();
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showGlobalError, setShowGlobalError] = useState(false);

  const isStudent = fields.status === 'student';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'status' && value !== 'student') {
        next.course = '';
        next.year = '';
      }
      return next;
    });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setShowGlobalError(false);
  };

  const resetForm = useCallback(() => {
    setFields(INITIAL);
    setErrors({});
    setSuccess(false);
    setShowGlobalError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const payload = {
      fullName: sanitizeText(fields.fullName, 120),
      phone: sanitizeText(fields.phone, 20),
      email: sanitizeText(fields.email, 254),
      status: sanitizeText(fields.status, 40),
      course: isStudent ? sanitizeText(fields.course, 120) : '',
      year: isStudent ? sanitizeText(fields.year, 40) : '',
    };

    const { valid, errors: validationErrors } = validateTrainingForm(payload);
    if (!valid) {
      setErrors(validationErrors);
      setShowGlobalError(true);
      addToast('Please fill in all required fields correctly.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await submitTraining(payload);
      setSuccess(true);
      addToast('Enrollment submitted! We will contact you within 24 hours.', 'success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
      addToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="thank-you">
        <div className="ty-icon">🎯</div>
        <div className="ty-divider" />
        <div className="ty-title">You&apos;re In!</div>
        <p className="ty-main">
          Thanks for choosing us — we will contact you within 24 hrs. Please do respond.
        </p>
        <p className="ty-sub">
          We value your time, and our team will ensure your training journey starts on the right foot.
          Keep an eye on your inbox and phone — we&apos;ll be in touch soon.
        </p>
        <button type="button" className="ty-back" onClick={resetForm}>
          Submit Another Enrollment
        </button>
      </div>
    );
  }

  return (
    <form id="enrollForm" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h2>Enrollment Form</h2>
        <p>
          All fields are mandatory. We&apos;ll review your details and reach out within 24 hours to
          confirm your enrollment and next steps.
        </p>
      </div>

      <div className="two-col">
        <div className="field-group">
          <label htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Your full name"
            value={fields.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'input-error' : ''}
            autoComplete="name"
          />
          {errors.fullName && <div className="field-error">{errors.fullName}</div>}
        </div>
        <div className="field-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            value={fields.phone}
            onChange={handleChange}
            className={errors.phone ? 'input-error' : ''}
            autoComplete="tel"
          />
          {errors.phone && <div className="field-error">{errors.phone}</div>}
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="email">Email Address *</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@email.com"
          value={fields.email}
          onChange={handleChange}
          className={errors.email ? 'input-error' : ''}
          autoComplete="email"
        />
        {errors.email && <div className="field-error">{errors.email}</div>}
      </div>

      <div className="field-group">
        <label htmlFor="status">Current Status *</label>
        <select
          id="status"
          name="status"
          value={fields.status}
          onChange={handleChange}
          className={errors.status ? 'input-error' : ''}
        >
          <option value="">— Select your current status —</option>
          <option value="student">Student</option>
          <option value="employee">Employee / Working Professional</option>
        </select>
        {errors.status && <div className="field-error">{errors.status}</div>}

        <div className={`student-fields${isStudent ? ' visible' : ''}`}>
          <span className="student-label">📚 Student Details</span>
          <div className="two-col">
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="course">Course / Degree *</label>
              <input
                id="course"
                name="course"
                type="text"
                placeholder="e.g. B.Tech Computer Science"
                value={fields.course}
                onChange={handleChange}
                className={errors.course ? 'input-error' : ''}
              />
              {errors.course && <div className="field-error">{errors.course}</div>}
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="year">Current Year *</label>
              <select
                id="year"
                name="year"
                value={fields.year}
                onChange={handleChange}
                className={errors.year ? 'input-error' : ''}
              >
                <option value="">— Select year —</option>
                {YEAR_OPTIONS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              {errors.year && <div className="field-error">{errors.year}</div>}
            </div>
          </div>
        </div>
      </div>

      <div className="submit-area">
        <button type="submit" className="btn-submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Enrollment'}
        </button>
        {showGlobalError && (
          <span className="form-error-global">Please fill in all required fields correctly.</span>
        )}
      </div>
    </form>
  );
}

export default memo(TrainingForm);
