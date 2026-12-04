import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getDatabase } from "@/lib/mongodb";
import type { ContactPayload } from "@/types/portfolio";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactPayload(body: Partial<ContactPayload>): {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: ContactPayload;
} {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  } else if (name.length > 120) {
    errors.name = "Name must be 120 characters or fewer.";
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = "Please provide a valid email address.";
  } else if (email.length > 180) {
    errors.email = "Email must be 180 characters or fewer.";
  }

  if (!subject || subject.length < 2) {
    errors.subject = "Please enter a subject (at least 2 characters).";
  } else if (subject.length > 180) {
    errors.subject = "Subject must be 180 characters or fewer.";
  }

  if (!message || message.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  } else if (message.length > 4000) {
    errors.message = "Message must be 4000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: { name, email, subject, message },
  };
}

async function sendNotificationEmail(payload: ContactPayload): Promise<boolean> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();

  if (!host || !user || !pass) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || "gawaledipak109@gmail.com";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"DIPAK.DEV Portfolio" <${user}>`,
    to: toEmail,
    replyTo: payload.email,
    subject: `[Portfolio Inquiry] ${payload.subject}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\n\nMessage:\n${payload.message}`,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; padding: 20px; background: #09090B; color: #FAFAFA;">
        <h2 style="color: #6366F1; margin-bottom: 12px;">New Portfolio Contact Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
        <hr style="border-color: rgba(255,255,255,0.1); margin: 16px 0;" />
        <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(payload.message)}</p>
      </div>
    `,
  });

  return true;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    let body: Partial<ContactPayload>;
    try {
      body = (await request.json()) as Partial<ContactPayload>;
    } catch {
      return NextResponse.json(
        { success: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const validation = validateContactPayload(body);
    if (!validation.valid || !validation.sanitized) {
      return NextResponse.json(
        {
          success: false,
          message:
            Object.values(validation.errors)[0] ||
            "Please check the form fields and try again.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const { sanitized } = validation;

    const db = await getDatabase();
    const collection = db.collection("contact_submissions");

    const insertResult = await collection.insertOne({
      ...sanitized,
      status: "new",
      source: "dipak-portfolio",
      userAgent: request.headers.get("user-agent") || "unknown",
      createdAt: new Date(),
    });

    let emailSent = false;
    try {
      emailSent = await sendNotificationEmail(sanitized);
    } catch (mailError) {
      // Do not fail the user request if MongoDB saved the inquiry and optional SMTP failed
      console.warn(
        "[POST /api/contact] MongoDB saved submission, optional SMTP failed:",
        mailError
      );
    }

    console.info("[POST /api/contact] Inquiry saved", {
      submissionId: insertResult.insertedId.toString(),
      email: sanitized.email,
      subject: sanitized.subject,
      emailSent,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Message received! Your inquiry has been saved and Dipak will get back to you shortly.",
        storedInDb: true,
        emailSent,
        submissionId: insertResult.insertedId.toString(),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/contact] Server error:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while submitting your message. Please try again or email gawaledipak109@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
