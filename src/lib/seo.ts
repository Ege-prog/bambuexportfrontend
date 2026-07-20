// Resolves the public site's canonical origin for SEO tags (canonical link,
// og:url, og:image, twitter:image). No domain is hardcoded — until a real
// domain is bought and VITE_SITE_URL is set at build time, this falls back
// to whatever origin the page is actually being served from.
export function getSiteUrl(): string {
  const configured = import.meta.env.VITE_SITE_URL;
  return (configured || window.location.origin).replace(/\/$/, '');
}

function setMetaContent(id: string, content: string) {
  const el = document.getElementById(id);
  if (el) el.setAttribute('content', content);
}

// Injects the domain-dependent tags left empty in index.html. Call once on
// mount of the public site — admin is noindex and doesn't need these.
export function syncSiteUrlTags() {
  const siteUrl = getSiteUrl();

  const canonical = document.getElementById('seo-canonical');
  if (canonical) canonical.setAttribute('href', `${siteUrl}/`);

  setMetaContent('seo-og-url', `${siteUrl}/`);
  setMetaContent('seo-og-image', `${siteUrl}/og-image.jpg`);
  setMetaContent('seo-twitter-image', `${siteUrl}/og-image.jpg`);
}
