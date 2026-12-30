import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const MAX_LENGTH = { name: 100, email: 200, subject: 200, message: 5000 };
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
// Per server instance only: slows down bots, but is not a global limit.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { name, email, subject, message, website } = await request.json();

    // Honeypot: people never see this field, bots tend to fill it in
    if (website) {
      return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    }

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const fields = { name, email, subject, message };
    const invalid = (Object.keys(MAX_LENGTH) as (keyof typeof MAX_LENGTH)[]).some(
      (key) => typeof fields[key] !== 'string' || fields[key].length > MAX_LENGTH[key]
    );
    if (invalid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    const safe = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      subject: escapeHtml(subject),
      message: escapeHtml(message).replace(/\n/g, '<br>'),
    };

    // Send email using Resend
    const { data, error } = await resend.emails.send({
      from: 'henrynavntoft.dk <onboarding@resend.dev>', // Use an address on henrynavntoft.dk once the domain is verified in Resend
      to: ['henrylnavntoft@gmail.com'],
      subject: `[henrynavntoft.dk] ${subject.replace(/[\r\n]+/g, ' ')}`,
      html: `
        <div style="background-color:#D8C9A6;padding:32px 16px;font-family:'EB Garamond',Garamond,Georgia,serif;color:#24572B;">
          <div style="max-width:560px;margin:0 auto;">
            <p style="margin:0 0 32px;font-size:22px;font-weight:700;">HN</p>
            <h1 style="font-family:Helvetica,Arial,sans-serif;letter-spacing:-0.02em;margin:0 0 8px;font-size:24px;line-height:1.3;font-weight:600;">${safe.subject}</h1>
            <p style="margin:0 0 24px;font-size:15px;color:#24572B;">New message from the contact form on henrynavntoft.dk</p>
            <p style="margin:0;font-size:15px;line-height:1.6;"><strong>${safe.name}</strong><br>
              <a href="mailto:${safe.email}" style="color:#24572B;text-decoration:underline;">${safe.email}</a></p>
            <p style="margin:24px 0 0;font-size:16px;line-height:1.7;word-break:break-word;">${safe.message}</p>
            <p style="margin:32px 0 0;padding-top:16px;border-top:1px solid #24572B;font-size:13px;line-height:1.6;color:#24572B;">
              Reply to this email to answer ${safe.name}.<br>
              Sent from <a href="https://www.henrynavntoft.dk" style="color:#24572B;">henrynavntoft.dk</a>
            </p>
          </div>
        </div>
      `,
      text: `New message from the contact form on henrynavntoft.dk\n\n${name} <${email}>\n${subject}\n\n${message}`,
      replyTo: email, // So you can reply directly to the sender
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Email sent successfully', id: data?.id },
      { status: 200 }
    );

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 