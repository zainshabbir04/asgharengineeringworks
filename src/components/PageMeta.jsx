import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { company } from '../data/company.js';

const DEFAULT_DESCRIPTION =
  'Asghar Engineering Works (Est. 2009, Lahore Punjab, Pakistan) manufactures precision CNC machined components, threaded parts, turned pins, port blocks, and custom fittings.';
const DEFAULT_KEYWORDS =
  'Asghar Engineering Works, CNC machining Lahore, precision engineering components Pakistan, custom CNC parts, turned parts, threaded fittings, port blocks';
const DEFAULT_OG_IMAGE = `${company.url}/images/hero-manufacturing.png`;

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(rel, href) {
  let link = document.head.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function PageMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  image,
  type = 'website',
  noIndex = false,
  jsonLd = null,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} | ${company.name}` : `${company.name} | Precision CNC Machining & Components`;
    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${company.url}${normalizedPath}`;
    const absoluteImage = image
      ? image.startsWith('http')
        ? image
        : `${company.url}/${image.replace(/^\/+/, '')}`
      : DEFAULT_OG_IMAGE;

    document.title = fullTitle;

    upsertMeta('meta[name="description"]', { name: 'description', content: description });
    upsertMeta('meta[name="keywords"]', { name: 'keywords', content: keywords });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    });

    upsertLink('canonical', canonicalUrl);

    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: absoluteImage });

    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: absoluteImage });

    const existingScript = document.getElementById('page-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (jsonLd) {
      const script = document.createElement('script');
      script.id = 'page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById('page-jsonld');
      if (cleanupScript) {
        cleanupScript.remove();
      }
    };
  }, [title, description, keywords, image, type, noIndex, jsonLd, pathname]);

  return null;
}
