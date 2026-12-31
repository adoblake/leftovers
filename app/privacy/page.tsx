import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { getDataMode } from '@/lib/runtime-config';
import { contactEmail } from '@/lib/site';

export const metadata: Metadata = { title: 'Privacy & your information' };
export default function Page() {
  const live = getDataMode() === 'supabase';
  const email = contactEmail();
  return <main id="main" tabIndex={-1} className="page-main editorial"><div className="eyebrow">A THOUGHTFUL START / YOUR INFORMATION</div><h1>Your trust matters.</h1><p className="lead">Here’s how this pilot website handles the information you choose to share.</p>
    <h2>What you share</h2><p>Interest forms collect contact details, an organization or household name, a ZIP code, and information about potential food surplus. The contact form asks for your name, email, message, and permission to follow up; organization, phone, and ZIP code are optional.</p>
    <h2>Where it goes</h2>{live ? <p>Submissions are stored in the pilot’s private database and reviewed only by authorized staff. No email is sent automatically. The public demo dashboard uses separate fictional data and never shows submitted contact information. Sponsorship inquiries stay private. An optional permission checkbox allows reviewed organizational recognition after an agreement is confirmed; personal contact details and inquiry notes are never included in the public sponsor directory.</p> : <p>This site is currently a public demo. Form responses are checked for completeness but are not stored or sent to anyone, so please use fictional details. The demo dashboard uses separate fictional data.</p>}
    <h2>Why it’s collected</h2><p>Information is used to understand pilot interest, review potential partnerships, and respond to questions. Providing information does not confirm a partnership, pickup, or service. Please avoid sending financial, medical, or other sensitive information in these forms.</p>
    <h2>Who can see it</h2><p>Staff access is restricted by role. Administrators and coordinators can review contact records; analysts are restricted to non-contact operational records. Hosting and database providers process information needed to run a configured site. Public form users do not have database access.</p>
    <h2>Cookies and technical information</h2><p>A staff sign-in creates an HTTP-only session cookie. The public interest forms do not require that cookie. The application uses short-lived rate-limit records to help limit spam. Live interest forms also use Cloudflare Turnstile to verify a browser challenge; Cloudflare processes technical browser information for this check. The public demo does not load that challenge. A deployment host may also maintain request and security logs; retention and access depend on that host’s configuration.</p>
    <h2>Ask, correct, or delete</h2>{live ? <p>Use the contact form{email ? <> or email <a href={`mailto:${email}`}>{email}</a></> : null} to ask about a submission or request a correction or deletion. Use the same email address where possible and include enough context to identify the response. Don’t include passwords or unnecessary personal information. Requests are subject to identity verification.</p> : <p>Because the demo stores nothing, there is no submitted information to correct or delete.{email ? <> Questions? Email <a href={`mailto:${email}`}>{email}</a>.</> : null}</p>}
        <Link className="button" href="/contact?topic=privacy">Ask about your information <Icon name="arrow" width="18" height="18" /></Link>
  </main>;
}
