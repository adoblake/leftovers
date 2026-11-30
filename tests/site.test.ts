import { afterEach, expect, it, vi } from 'vitest';
import { clientIp } from '@/lib/client-ip';
import { contactEmail, siteOrigin } from '@/lib/site';

afterEach(() => vi.unstubAllEnvs());

it('prefers the Netlify client address over a spoofable forwarded header', () => {
  expect(clientIp(new Headers({ 'x-nf-client-connection-ip': '203.0.113.9', 'x-forwarded-for': '198.51.100.1, 203.0.113.9' }))).toBe('203.0.113.9');
  expect(clientIp(new Headers({ 'x-forwarded-for': '198.51.100.1, 10.0.0.1' }))).toBe('198.51.100.1');
  expect(clientIp(new Headers())).toBe('local');
});

it('shows only a well-formed public contact email', () => {
  vi.stubEnv('NEXT_PUBLIC_CONTACT_EMAIL', ' team@example.org ');
  expect(contactEmail()).toBe('team@example.org');
  vi.stubEnv('NEXT_PUBLIC_CONTACT_EMAIL', 'not an email');
  expect(contactEmail()).toBeNull();
});

it('uses only an HTTPS origin for canonical links', () => {
  vi.stubEnv('APP_ORIGIN', 'http://localhost:3000'); vi.stubEnv('URL', '');
  expect(siteOrigin()).toBe('https://theleftovers.netlify.app');
  vi.stubEnv('APP_ORIGIN', 'https://leftovers.example.org/');
  expect(siteOrigin()).toBe('https://leftovers.example.org');
});
