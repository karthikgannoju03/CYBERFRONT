import { useEffect } from 'react';

const SITE_URL = 'https://cyberfront.io';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

function setMeta(attr, key, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({
  title = 'CyberFront — We Hold The Line',
  description = 'VAPT services for SaaS, Fintech, AI & growing startups. Certified Ethical Hacker-led security testing, SOC, consulting, and training.',
  path = '/',
  ogType = 'website',
}) {
  const url = `${SITE_URL}${path}`;

  useEffect(() => {
    document.title = title;
    setMeta('name', 'description', description);
    setLink('canonical', url);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', DEFAULT_OG_IMAGE);
    setMeta('property', 'og:site_name', 'CyberFront');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);
  }, [title, description, url, ogType]);

  return null;
}
