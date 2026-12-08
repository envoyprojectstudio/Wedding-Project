import nodemailer from "nodemailer";

export function getEmailTransporter() {
  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailAppPassword) {
    throw new Error("Gmail environment variables are missing.");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  return {
    transporter,
    sender: {
      name: process.env.GMAIL_FROM_NAME || "Wedding RSVP",
      email: gmailUser,
    },
  };
}