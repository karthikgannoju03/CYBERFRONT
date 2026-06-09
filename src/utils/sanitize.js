const HTML_TAG_REGEX = /<[^>]*>/g;

export function sanitizeText(value, maxLength = 500) {
  if (value == null) return '';
  return String(value)
    .replace(HTML_TAG_REGEX, '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeUrl(value) {
  const cleaned = sanitizeText(value, 2048);
  if (!cleaned) return '';
  try {
    const url = new URL(cleaned.startsWith('http') ? cleaned : `https://${cleaned}`);
    if (!['http:', 'https:'].includes(url.protocol)) return '';
    return url.href;
  } catch {
    return '';
  }
}
