// Contact form endpoint used by the chat widget's "Send a custom message" form.
// Emails the message to the site owner through Gmail. The addresses and the app
// password live in environment variables (never in the page):
//   GMAIL_USER          Gmail address that sends the mail
//   GMAIL_APP_PASSWORD  16-character Google app password for that account
//   CONTACT_TO          where messages go (optional, defaults to GMAIL_USER)
import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

export const prerender = false;

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Best-effort limit per visitor: 5 messages per 10 minutes on each function instance.
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > 5;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const user = process.env.GMAIL_USER ?? import.meta.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD ?? import.meta.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO ?? import.meta.env.CONTACT_TO ?? user;

  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ error: 'invalid' }, 400);
  }
  const str = (k: string) => (typeof data[k] === 'string' ? (data[k] as string).trim() : '');
  const email = str('email'), contact = str('contact'), message = str('message');

  // Hidden field only bots fill in: pretend it worked.
  if (str('website')) return json({ ok: true });

  if (!EMAIL.test(email) || email.length > 200) return json({ error: 'email' }, 400);
  if (!/^\+?\d{7,15}$/.test(contact)) return json({ error: 'contact' }, 400);
  if (message.length < 2 || message.length > 5000) return json({ error: 'message' }, 400);
  if (tooMany(request.headers.get('x-forwarded-for')?.split(',')[0].trim() || clientAddress || 'unknown')) {
    return json({ error: 'rate' }, 429);
  }
  if (!user || !pass) return json({ error: 'unavailable' }, 503);

  try {
    const mailer = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } });
    await mailer.sendMail({
      from: { name: 'FAST Peshawar website', address: user },
      to,
      replyTo: email,
      subject: `New message from ${email}`,
      text: `${message}\n\n---\nEmail: ${email}\nContact number: ${contact}\nSent from the Mahir chat on fast-pwr-mahir.vercel.app`,
      html: `<p style="white-space:pre-wrap">${esc(message)}</p><hr><p>Email: <a href="mailto:${esc(email)}">${esc(email)}</a><br>Contact number: ${esc(contact)}<br><small>Sent from the Mahir chat on fast-pwr-mahir.vercel.app. Reply to this email to answer.</small></p>`,
    });
    return json({ ok: true });
  } catch (err) {
    console.error('contact: send failed', err);
    return json({ error: 'send' }, 502);
  }
};
