// src/utils/seo.js

/**
 * Safely encodes a single URL slug segment without double-encoding.
 */
export function encodeSlug(slug) {
  if (!slug) return '';
  try {
    return encodeURIComponent(decodeURIComponent(String(slug)));
  } catch {
    return encodeURIComponent(String(slug));
  }
}

/**
 * Normalizes and safely encodes each segment of a URL path.
 */
function normalizeCanonicalPath(canonicalPath) {
  if (!canonicalPath || canonicalPath === '/') {
    return '/';
  }

  const trimmed = String(canonicalPath).replace(/^\/+|\/+$/g, '');
  if (!trimmed) {
    return '/';
  }

  return '/' + trimmed.split('/').map(encodeSlug).join('/');
}

/**
 * Updates document title, description, robots directive, and canonical link dynamically for SPAs.
 */
export function setPageSEO({ title, description, canonicalPath, robots = 'index, follow' }) {
  if (title) {
    document.title = title;
  }

  if (description) {
    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement('meta');
      descMeta.setAttribute('name', 'description');
      document.head.appendChild(descMeta);
    }
    descMeta.setAttribute('content', description);
  }

  if (robots) {
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', robots);
  }

  if (canonicalPath !== undefined) {
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const normalizedPath = normalizeCanonicalPath(canonicalPath);
    const fullUrl = `https://yvesfoex.me${normalizedPath}`;

    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullUrl);

    // Also update og:url and twitter:url
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', fullUrl);
    }
    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (twitterUrl) {
      twitterUrl.setAttribute('content', fullUrl);
    }
  }
}
