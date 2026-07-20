/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public site origin used for canonical/OG/Twitter tags and SEO file
   *  generation (e.g. "https://example.com", no trailing slash). Falls back
   *  to window.location.origin at runtime when unset. */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
