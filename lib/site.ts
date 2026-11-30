// Public site details. Only non-secret values belong here.
const fallbackOrigin = 'https://theleftovers.netlify.app';

export function siteOrigin(): string {
  for (const value of [process.env.APP_ORIGIN, process.env.URL]) {
    if (!value) continue;
    try {
      const url = new URL(value);
      if (url.protocol === 'https:') return url.origin;
    } catch { /* Ignore malformed values. */ }
  }
  return fallbackOrigin;
}

// Optional public contact address, e.g. NEXT_PUBLIC_CONTACT_EMAIL=hello@example.org.
export function contactEmail(): string | null {
  const value = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  return value && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(value) && value.length <= 254 ? value : null;
}

export const publicRoutes = ['/', '/mission', '/how-it-works', '/partners', '/get-involved', '/crew', '/register', '/survey', '/pickup', '/sponsors', '/contact', '/privacy', '/accessibility'];
