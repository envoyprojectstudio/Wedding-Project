"use client";

import { weddingConfig } from "../lib/weddingConfig";

export const weddingDate = new Date(weddingConfig.wedding.startsAt);

export const weddingDateLabel = new Intl.DateTimeFormat("en-US", {
  timeZone: weddingConfig.wedding.timeZone,
  month: "long",
  day: "numeric",
  year: "numeric",
}).format(weddingDate);
