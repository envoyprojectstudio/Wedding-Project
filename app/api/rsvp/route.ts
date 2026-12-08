import { NextResponse, after } from "next/server";
import { createHash, randomBytes } from "crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";
// import { Resend } from "resend";
// import nodemailer from "nodemailer";

import { getEmailTransporter } from "@/lib/email/transporter";
import { createRsvpEmail } from "@/lib/email/rsvp-template";

async function sendConfirmationEmail({
  name,
  email,
  attending,
  updateUrl,
}: {
  name: string;
  email: string;
  attending: boolean;
  updateUrl: string;
}) {
  try {
    const { transporter, sender } = getEmailTransporter();

    const emailContent = createRsvpEmail({
      name,
      attending,
      updateUrl,
      type: "confirmation",
    });

    const info = await transporter.sendMail({
      from: `"${sender.name}" <${sender.email}>`,
      to: email,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });

    console.log("Confirmation email sent:", info.messageId);
  } catch (error) {
    console.error("Gmail confirmation email error:", error);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, attending, message } = body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof attending !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Please provide valid RSVP details." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage =
      typeof message === "string" ? message.trim() : "";

    // Validate field lengths
    if (
      cleanName.length > 100 ||
      cleanEmail.length > 254 ||
      cleanMessage.length > 1000
    ) {
      return NextResponse.json(
        { error: "One or more fields are too long." },
        { status: 400 }
      );
    }

    // Basic email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    // Check if this email already has an RSVP
    const { data: existingRsvp, error: lookupError } =
      await supabaseAdmin
        .from("rsvps")
        .select("id")
        .ilike("email", cleanEmail)
        .limit(1)
        .maybeSingle();

    if (lookupError) {
      console.error("RSVP lookup error:", lookupError);

      return NextResponse.json(
        { error: "Could not process your RSVP." },
        { status: 500 }
      );
    }

    if (existingRsvp) {
      return NextResponse.json(
        {
          error:
            "This email has already submitted an RSVP. Please use your personal update link to change your response.",
        },
        { status: 409 }
      );
    }

    // Generate a secure random token
    const updateToken = randomBytes(32).toString("hex");

    // Store only its SHA-256 hash
    const updateTokenHash = createHash("sha256")
      .update(updateToken)
      .digest("hex");

    // Save RSVP
    const { error: insertError } = await supabaseAdmin
      .from("rsvps")
      .insert({
        name: cleanName,
        email: cleanEmail,
        attending,
        message: cleanMessage || null,
        update_token_hash: updateTokenHash,
      });

    if (insertError) {
      // Handle simultaneous duplicate submissions
      if (
        insertError.code === "23505" &&
        insertError.message.includes("rsvps_email_unique")
      ) {
        return NextResponse.json(
          {
            error:
              "This email has already submitted an RSVP.",
          },
          { status: 409 }
        );
      }

      console.error("RSVP database error:", insertError);

      return NextResponse.json(
        { error: "Could not save your response." },
        { status: 500 }
      );
    }

    // Generate the personal update URL
    const origin = new URL(request.url).origin;

    const updateUrl = `${origin}/rsvp/update/${updateToken}`;

    // Send RSVP confirmation email
    let emailSent = false;

    // Send confirmation email after responding to the guest
    after(async () => {
      await sendConfirmationEmail({
        name: cleanName,
        email: cleanEmail,
        attending,
        updateUrl,
      });
    });

    return NextResponse.json(
      {
        message: "RSVP submitted successfully!",
        updateUrl,
        emailQueued: true,
      },
      { status: 201 }
    );

    return NextResponse.json(
      {
        message: "RSVP submitted successfully!",
        updateUrl,
        emailSent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("RSVP submission error:", error);

    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}