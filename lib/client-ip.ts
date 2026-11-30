// Best-effort client identifier for rate limiting.
// Netlify sets x-nf-client-connection-ip itself, so a visitor cannot spoof it the way
// they can prepend values to x-forwarded-for. Other hosts fall back to x-forwarded-for.
export function clientIp(headers: Headers): string {
  const netlify = headers.get('x-nf-client-connection-ip')?.trim();
  if (netlify) return netlify;
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}
