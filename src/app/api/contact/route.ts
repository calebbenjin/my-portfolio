import { Resend } from "resend";

// Fallbacks when CONTACT_FROM_EMAIL / CONTACT_TO_EMAIL are unset. The sender
// domain must be verified at https://resend.com/domains (calebbenjamin.com is).
const DEFAULT_FROM = "Caleb Benjamin <hello@calebbenjamin.com>";
const DEFAULT_TO = "calebbenjin@gmail.com";

const LIMITS = { name: 100, email: 254, message: 2000 } as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const GENERIC_ERROR = "Your message couldn’t be sent. Try again or email me directly.";

function field(input: unknown, key: string): string {
  const value = (input as Record<string, unknown> | null)?.[key];
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "Open the contact form on the portfolio." }, { status: 403 });
  }

  const input = await request.json().catch(() => null);

  // Honeypot: real users never fill this hidden field. Pretend success so bots move on.
  const honeypot = field(input, "extra_notes");
  if (honeypot) {
    console.warn("Contact form honeypot triggered; message not sent", { honeypot });
    return Response.json({ ok: true });
  }

  const name = field(input, "name");
  const email = field(input, "email");
  const message = field(input, "message");

  if (!name || name.length > LIMITS.name) {
    return Response.json({ error: "Enter your name (up to 100 characters)." }, { status: 400 });
  }
  if (!email || email.length > LIMITS.email || !EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "Enter a valid email address so I can reply." }, { status: 400 });
  }
  if (!message || message.length > LIMITS.message) {
    return Response.json({ error: "Enter a message between 1 and 2,000 characters." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return Response.json({ error: "The contact form is offline. You can still email me directly." }, { status: 503 });
  }

  const from = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;
  const to = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO;
  const resend = new Resend(apiKey);

  const subject = `Portfolio message from ${name}`;
  const text = `From: ${name} <${email}>\n\n${message}`;
  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.6;color:#18181b">
      <p style="margin:0 0 4px"><strong>From:</strong> ${escapeHtml(name)} &lt;<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>&gt;</p>
      <hr style="border:0;border-top:1px solid #e4e4e7;margin:16px 0" />
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
    </div>`;

  try {
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error("Contact email rejected by Resend", { name: error.name, message: error.message });
      return Response.json({ error: GENERIC_ERROR }, { status: 502 });
    }

    return Response.json({ ok: true, id: data?.id });
  } catch (error) {
    console.error("Contact email could not reach Resend", error);
    return Response.json({ error: GENERIC_ERROR }, { status: 502 });
  }
}
