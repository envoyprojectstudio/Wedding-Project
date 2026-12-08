"use client";

export const weddingConfig = {
  couple: {
    first: "Priyanka",
    second: "Shane",
  },
  wedding: {
    // ISO 8601 with offset so the countdown and calendar use the correct instant.
    startsAt: "2027-03-13T13:00:00+08:00",
    timeZone: "Australia/Perth",
  },
  venue: {
    name: "19 Essence Bend",
    address: "19 Essence Bend, Atwell, WA, Australia",
    latitude: -32.15,
    longitude: 115.87,
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=19+Essence+Bend,+Atwell+WA+6164,+Australia",
  },
  events: [
    {
      label: "Ceremony",
      time: "1:00 PM",
      description: "Vows, rings, and the moment we say yes.",
    },
    {
      label: "Dinner",
      time: "6:00 PM",
      description: "A seated dinner with dishes from the people we love.",
    },
    {
      label: "Celebration",
      time: "8:00 PM",
      description: "Our first dance, then the floor is all yours.",
    },
  ],
  rsvpDeadline: "2027-02-13",
  footer: {
    message: "We can't wait to celebrate with you.",
    contactEmail: "hello@example.com",
  },
} as const;