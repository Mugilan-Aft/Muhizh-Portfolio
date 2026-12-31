import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { getSiteSettings } from '@/lib/keystatic';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  company: z.string().trim().max(120).optional().default(''),
  phone: z.string().trim().max(40).optional().default(''),
  email: z.string().trim().email('Please enter a valid email'),
  message: z.string().trim().min(5, 'Please write a short message').max(4000),
  website: z.string().optional().default(''), // honeypot
});

const rateWindowMs = 60_000;
const maxPerWindow = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((ts) => now - ts < rateWindowMs);
  if (recent.length >= maxPerWindow) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Please wait a minute.' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstErr = parsed.error.issues[0]?.message ?? 'Invalid form input.';
    return NextResponse.json({ ok: false, error: firstErr }, { status: 400 });
  }

  // Honeypot check: silently succeed without sending
  if (parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const settings = await getSiteSettings();
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'portfolio@example.com';

  if (!apiKey) {
    console.info('[contact-dev-stub]', {
      to: settings.formRecipient,
      from: parsed.data.email,
      name: parsed.data.name,
    });
    return NextResponse.json({ ok: true, devStub: true });
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: fromEmail,
      to: settings.formRecipient,
      replyTo: parsed.data.email,
      subject: `Portfolio inquiry from ${parsed.data.name}`,
      text: [
        `Name: ${parsed.data.name}`,
        `Company: ${parsed.data.company || '-'}`,
        `Phone: ${parsed.data.phone || '-'}`,
        `Email: ${parsed.data.email}`,
        '',
        parsed.data.message,
      ].join('\n'),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: 'Failed to send email.' }, { status: 500 });
  }
}
