const DEFAULT_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw-CqrAVhvJO16RsviVssTXYadTUm7ja7wQN4lG6KGIFHmIIKmnRb8t6N6p8yIMg3fM/exec';

export const FORM_TYPES = {
  CONSULTATION: 'consultation',
  TRAINING: 'training',
  VAPT: 'vapt',
};

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function getEndpointUrl() {
  return (import.meta.env.VITE_GOOGLE_SCRIPT_URL || DEFAULT_SCRIPT_URL).trim();
}

function parseGasResponse(text) {
  const trimmed = text.trim();

  if (!trimmed.startsWith('{')) {
    if (trimmed.includes('TypeError') || trimmed.includes('ReferenceError')) {
      throw new ApiError(
        'The submission server returned an error. Check your Google Apps Script code and sheet tab names, then redeploy.',
        500,
      );
    }
    throw new ApiError('Unexpected server response. Please try again later.', 500);
  }

  let data;
  try {
    data = JSON.parse(trimmed);
  } catch {
    throw new ApiError('Invalid server response. Please try again later.', 500);
  }

  if (data.success === false) {
    throw new ApiError(data.message || 'Submission failed. Please try again.', 400);
  }

  if (data.success !== true) {
    throw new ApiError('Submission could not be confirmed. Please try again.', 500);
  }
}

/**
 * Google Apps Script web apps reject browser CORS preflights for
 * application/json. text/plain sends a "simple" POST that GAS accepts.
 */
export async function submitForm(payload) {
  const endpoint = getEndpointUrl();

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    const text = await response.text();
    parseGasResponse(text);

    if (!response.ok) {
      throw new ApiError('Submission failed. Please try again later.', response.status);
    }

    return response;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }
    throw new ApiError(
      'Unable to reach the submission server. Check your connection and Apps Script deployment ("Who has access: Anyone").',
      0,
    );
  }
}

/** Consultation / booking modal */
export async function submitConsultation(data) {
  return submitForm({
    formType: FORM_TYPES.CONSULTATION,
    name: data.name,
    businessName: data.businessName,
    email: data.email ?? '',
    phone: data.phone,
    subject: data.subject,
    websiteUrl: data.websiteUrl,
  });
}

/** @deprecated Use submitConsultation */
export const submitBooking = submitConsultation;

/** Training enrollment */
export async function submitTraining(data) {
  return submitForm({
    formType: FORM_TYPES.TRAINING,
    fullName: data.fullName,
    phone: data.phone,
    email: data.email,
    course: data.course ?? '',
    year: data.year ?? '',
  });
}

/** VAPT assessment request */
export async function submitVapt(data) {
  return submitForm({
    formType: FORM_TYPES.VAPT,
    testingType: data.testingType,
    companyName: data.companyName,
    contactPerson: data.contactPerson,
    designation: data.designation,
    businessEmail: data.businessEmail,
    phoneNumber: data.phoneNumber,
    companyWebsite: data.companyWebsite,
    industryType: data.industryType ?? '',
    assetType: data.assetType,
    environmentType: data.environmentType,
    authorizationConfirmation: data.authorizationConfirmation,
  });
}
