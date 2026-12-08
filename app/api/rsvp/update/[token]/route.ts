import { NextResponse, after } from "next/server";
import { createHash } from "crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getEmailTransporter } from "@/lib/email/transporter";
import { createRsvpEmail } from "@/lib/email/rsvp-template";

type RouteContext = {
  params: Promise<{ token: string }>;
};

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function sendUpdateEmail({
  name,
  recipientEmail,
  attending,
  updateUrl,
}: {
  name: string;
  recipientEmail: string;
  attending: boolean;
  updateUrl: string;
}) {
  try {
    const { transporter, sender } = getEmailTransporter();

    const emailContent = createRsvpEmail({
      name,
      attending,
      updateUrl,
      type: "update",
    });

    const info = await transporter.sendMail({
      from: `"${sender.name}" <${sender.email}>`,
      to: recipientEmail,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });

    console.log("RSVP update email sent:", info.messageId);
  } catch (error) {
    console.error("RSVP update email error:", error);
  }
}

// GET: Retrieve the guest's existing RSVP
export async function GET(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { token } = await params;

    if (!/^[a-f0-9]{64}$/i.test(token)) {
      return NextResponse.json(
        { error: "Invalid update link." },
        { status: 404 }
      );
    }

    const tokenHash = hashToken(token);

    const { data, error } = await supabaseAdmin
      .from("rsvps")
      .select("name, email, attending, message")
      .eq("update_token_hash", tokenHash)
      .maybeSingle();

    if (error) {
      console.error("RSVP lookup error:", error);
      return NextResponse.json(
        { error: "Could not retrieve your RSVP." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "This update link is invalid or expired." },
        { status: 404 }
      );
    }

    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("RSVP retrieval error:", error);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}

// PATCH: Update the guest's RSVP
export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
  try {
    const { token } = await params;

    if (!/^[a-f0-9]{64}$/i.test(token)) {
      return NextResponse.json(
        { error: "Invalid update link." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { name, attending, message } = body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 100 ||
      typeof attending !== "boolean" ||
      (message !== undefined &&
        message !== null &&
        typeof message !== "string")
    ) {
      return NextResponse.json(
        { error: "Please provide valid RSVP details." },
        { status: 400 }
      );
    }

    const cleanMessage =
      typeof message === "string" ? message.trim() : "";

    if (cleanMessage.length > 1000) {
      return NextResponse.json(
        { error: "Your message is too long." },
        { status: 400 }
      );
    }

    const tokenHash = hashToken(token);

    const { data, error } = await supabaseAdmin
      .from("rsvps")
      .update({
        name: name.trim(),
        attending,
        message: cleanMessage || null,
        updated_at: new Date().toISOString(),
      })
      .eq("update_token_hash", tokenHash)
      .select("id, name, email, attending, message")
      .maybeSingle();

    if (error) {
      console.error("RSVP update error:", error);
      return NextResponse.json(
        { error: "Could not update your RSVP." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { error: "This update link is invalid or expired." },
        { status: 404 }
      );
    }

    // Send RSVP update confirmation email
    let emailSent = false;

    // Generate the personal update URL
    const origin = process.env.SITE_URL || new URL(request.url).origin;
    const updateUrl = `${origin}/rsvp/update/${token}`;

    // Send update email after responding to the guest
    after(async () => {
      await sendUpdateEmail({
        name: data.name,
        recipientEmail: data.email,
        attending: data.attending,
        updateUrl,
      });
    });

    return NextResponse.json({
      message: "Your RSVP has been updated successfully!",
      emailQueued: true,
    });

  } catch (error) {
    console.error("RSVP update error:", error);
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}
