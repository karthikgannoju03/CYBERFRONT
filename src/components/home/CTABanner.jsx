import { memo } from 'react';
import { useBooking } from '../../context/BookingContext';

function CTABanner() {
  const { openBooking } = useBooking();

  return (
    <div className="cta-banner" id="contact">
      <h2 className="cta-title">Launch Fast. Launch Secure.</h2>
      <p className="cta-sub">
        Get your startup tested before customers, investors, or attackers find issues first. No
        obligation. No jargon. Honest findings.
      </p>
      <div className="cta-buttons">
        <button type="button" className="btn-dark" onClick={openBooking}>
          Schedule Free Consultation
        </button>
      </div>
    </div>
  );
}

export default memo(CTABanner);
