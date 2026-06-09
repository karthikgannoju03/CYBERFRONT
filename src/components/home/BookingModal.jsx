import { memo, useCallback, useEffect, useState } from 'react';
import { useBooking } from '../../context/BookingContext';
import { useToast } from '../../context/ToastContext';
import { submitConsultation, ApiError } from '../../utils/api';
import { sanitizeText, sanitizeUrl } from '../../utils/sanitize';
import { validateBookingForm } from '../../utils/validation';
import '../../styles/booking.css';

const INITIAL = { name: '', business: '', email: '', phone: '', website: '', subject: '' };

function BookingModal() {
  const { isOpen, closeBooking } = useBooking();
  const { addToast } = useToast();
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const reset = useCallback(() => {
    setFields(INITIAL);
    setErrors({});
    setSuccess(false);
    setSubmitting(false);
  }, []);

  const handleClose = useCallback(() => {
    closeBooking();
    setTimeout(reset, 450);
  }, [closeBooking, reset]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, handleClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const payload = {
      name: sanitizeText(fields.name, 120),
      business: sanitizeText(fields.business, 120),
      email: sanitizeText(fields.email, 254),
      phone: sanitizeText(fields.phone, 20),
      subject: sanitizeText(fields.subject, 300),
      website: sanitizeUrl(fields.website) || sanitizeText(fields.website, 2048),
    };

    const { valid, errors: validationErrors } = validateBookingForm(payload);
    if (!valid) {
      setErrors(validationErrors);
      addToast('Please fix the highlighted fields.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      await submitConsultation({
        name: payload.name,
        businessName: payload.business,
        email: payload.email,
        phone: payload.phone,
        subject: payload.subject,
        websiteUrl: payload.website,
      });
      setSuccess(true);
      addToast('Request submitted! We will contact you within 24 hours.', 'success');
      setTimeout(handleClose, 5000);
    } catch (err) {
      const message =
        err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
      addToast(message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen && !success) return null;

  return (
    <>
      <button
        type="button"
        className="booking-overlay"
        aria-label="Close booking form"
        onClick={handleClose}
      />
      <div
        className={`booking-form-panel${isOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <button type="button" className="booking-close" onClick={handleClose} title="Close">
          ✕
        </button>
        <div className="booking-inner">
          {!success ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="booking-header">
                <span className="booking-tag">Book Free Consultation Call</span>
                <h3 id="booking-title" className="booking-title">
                  Let&apos;s Talk and clarify your doubts.
                </h3>
                <p className="booking-desc">
                  We value your time — fill this in and we&apos;ll reach out within 24 hours to schedule
                  your free call. No obligation, no hard sell.
                </p>
              </div>
              <div className="booking-grid">
                <div className="booking-field">
                  <label htmlFor="b-name">Your Name *</label>
                  <input
                    id="b-name"
                    name="name"
                    type="text"
                    placeholder="Full name"
                    value={fields.name}
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                    required
                    autoComplete="name"
                  />
                  {errors.name && <span className="booking-error">{errors.name}</span>}
                </div>
                <div className="booking-field">
                  <label htmlFor="b-biz">Business / Startup Name *</label>
                  <input
                    id="b-biz"
                    name="business"
                    type="text"
                    placeholder="Your company or startup"
                    value={fields.business}
                    onChange={handleChange}
                    className={errors.business ? 'input-error' : ''}
                    required
                    autoComplete="organization"
                  />
                  {errors.business && <span className="booking-error">{errors.business}</span>}
                </div>
              </div>
              <div className="booking-grid">
                <div className="booking-field">
                  <label htmlFor="b-email">Email Address *</label>
                  <input
                    id="b-email"
                    name="email"
                    type="email"
                    placeholder="you@startup.com"
                    value={fields.email}
                    onChange={handleChange}
                    className={errors.email ? 'input-error' : ''}
                    required
                    autoComplete="email"
                  />
                  {errors.email && <span className="booking-error">{errors.email}</span>}
                </div>
                <div className="booking-field">
                  <label htmlFor="b-phone">Phone Number *</label>
                  <input
                    id="b-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={fields.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'input-error' : ''}
                    required
                    autoComplete="tel"
                  />
                  {errors.phone && <span className="booking-error">{errors.phone}</span>}
                </div>
                <div className="booking-field">
                  <label htmlFor="b-subject">Subject *</label>
                  <input
                    id="b-subject"
                    name="subject"
                    type="text"
                    placeholder="what do you want to discuss about? "
                    value={fields.subject}
                    onChange={handleChange}
                    className={errors.subject ? 'input-error' : ''}
                    required
                  />
                  {errors.subject && <span className="booking-error">{errors.subject}</span>}
                </div>
              </div>
              <div className="booking-field booking-field-full">
                <label htmlFor="b-url">Website / App URL *</label>
                <input
                  id="b-url"
                  name="website"
                  type="url"
                  placeholder="https://yourstartup.com"
                  value={fields.website}
                  onChange={handleChange}
                  className={errors.website ? 'input-error' : ''}
                  required
                />
                {errors.website && <span className="booking-error">{errors.website}</span>}
              </div>
              <button type="submit" className="booking-submit" disabled={submitting}>
                {submitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          ) : (
            <div className="booking-thanks">
              <div className="booking-thanks-icon">🛡️</div>
              <h3 className="booking-thanks-title">Submitted&apos; successfully.</h3>
              <p className="booking-thanks-main">
                Thanks for choosing us — we will contact you within 24 hrs. Please do respond.
              </p>
              <p className="booking-thanks-sub">
                We value your time, and we&apos;ll make every minute of our call count.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default memo(BookingModal);
