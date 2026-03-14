export type OGOptions = {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  type?: string;
};

function ensureMeta(property: string, content: string | undefined, useProperty = true) {
  if (!content) return;
  if (typeof document === 'undefined') return;

  const selector = useProperty ? `meta[property="${property}"]` : `meta[name="${property}"]`;
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    if (useProperty) el.setAttribute('property', property);
    else el.setAttribute('name', property);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function setOGTags(options: OGOptions) {
  if (typeof document === 'undefined') return;
  const { title, description, url, image, type = 'website' } = options;

  if (title) document.title = title;

  ensureMeta('og:title', title);
  ensureMeta('og:description', description);
  ensureMeta('og:type', type);
  ensureMeta('og:url', url ?? window.location.href);
  ensureMeta('og:image', image ?? '/vite.svg');

  ensureMeta('twitter:card', 'summary_large_image', false);
  ensureMeta('twitter:title', title, false);
  ensureMeta('twitter:description', description, false);
  ensureMeta('twitter:image', image ?? '/vite.svg', false);
}

export function setSchemaOrg(data: Record<string, any>) {
  if (typeof document === 'undefined') return;

  const id = 'schema-org-jsonld';
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    document.head.appendChild(el);
  }
  try {
    el.textContent = JSON.stringify(data);
  } catch (e) {
    // swallow serialization errors
  }
}

export function generateWebSiteSchema(opts?: { name?: string; url?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: opts?.name ?? document?.title ?? 'Worterblick',
    url: opts?.url ?? (typeof window !== 'undefined' ? window.location.origin : undefined),
  };
}
