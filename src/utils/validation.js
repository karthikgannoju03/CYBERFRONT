const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s+\-()]{7,15}$/;

export function isRequired(value) {
  return Boolean(sanitizeRequired(value));
}

function sanitizeRequired(value) {
  return typeof value === 'string' ? value.trim() : String(value ?? '').trim();
}

export function isValidEmail(email) {
  const value = sanitizeRequired(email);
  return value.length > 0 && EMAIL_REGEX.test(value);
}

export function isValidPhone(phone) {
  const value = sanitizeRequired(phone);
  return PHONE_REGEX.test(value);
}

export function isValidUrl(url) {
  const value = sanitizeRequired(url);
  if (!value) return false;
  try {
    const parsed = new URL(value.startsWith('http') ? value : `https://${value}`);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function validateBookingForm(fields) {
  const errors = {};
  if (!isRequired(fields.name)) errors.name = 'Please enter your name.';
  if (!isRequired(fields.business)) errors.business = 'Please enter your business name.';
  if (!isValidEmail(fields.email)) errors.email = 'Please enter a valid email address.';
  if (!isValidPhone(fields.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!isValidUrl(fields.website)) errors.website = 'Please enter a valid website URL.';
  if (!isRequired(fields.subject)) errors.subject = 'Please enter a subject.';
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateTrainingForm(fields) {
  const errors = {};
  if (!isRequired(fields.fullName)) errors.fullName = 'Please enter your full name.';
  if (!isValidPhone(fields.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!isValidEmail(fields.email)) errors.email = 'Please enter a valid email address.';
  if (!isRequired(fields.status)) errors.status = 'Please select your current status.';
  if (fields.status === 'student') {
    if (!isRequired(fields.course)) errors.course = 'Please enter your course name.';
    if (!isRequired(fields.year)) errors.year = 'Please select your current year.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateVaptStep(step, fields) {
  const errors = {};

  if (step === 1) {
    if (!fields.selectedTesting) {
      errors.testingType = 'Please select a testing type to proceed.';
    }
    if (!isRequired(fields.companyName)) errors.companyName = 'Company name is required.';
    if (!isRequired(fields.contactName)) errors.contactName = 'Contact name is required.';
    if (!isRequired(fields.designation)) errors.designation = 'Please select your designation.';
    if (!isValidEmail(fields.businessEmail)) errors.bizEmail = 'Enter a valid email address.';
    if (!isValidPhone(fields.phoneNumber)) errors.phone = 'Enter a valid phone number.';
    if (!isValidUrl(fields.companyWebsite)) {
      errors.companyWebsite = 'Enter a valid URL (include https://).';
    }
  }

  if (step === 2) {
    if (!isRequired(fields.assetType)) errors.assetType = 'Please select an asset type.';
    if (!isRequired(fields.environmentType)) errors.envType = 'Please select the environment type.';
  }

  if (step === 3) {
    if (!(fields.auth1 && fields.auth2)) {
      errors.auth = 'Both authorization checkboxes must be confirmed to proceed.';
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
