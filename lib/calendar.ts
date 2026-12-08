"use client";

type CalendarEvent = {
  title: string;
  location: string;
  description: string;
  start: Date;
  end: Date;
  now: Date;
};

function toUtcStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeText(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/[;,]/g, (char) => `\\${char}`)
    .replace(/\n/g, "\\n");
}

export function buildIcsEvent(event: CalendarEvent) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Olivia and Ethan//Wedding Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${toUtcStamp(event.start)}@wedding-invitation`,
    `DTSTAMP:${toUtcStamp(event.now)}`,
    `DTSTART:${toUtcStamp(event.start)}`,
    `DTEND:${toUtcStamp(event.end)}`,
    `SUMMARY:${escapeText(event.title)}`,
    `LOCATION:${escapeText(event.location)}`,
    `DESCRIPTION:${escapeText(event.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
