type RsvpEmailOptions = {
  name: string;
  attending: boolean;
  updateUrl: string;
  type: "confirmation" | "update";
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export function createRsvpEmail({
  name,
  attending,
  updateUrl,
  type,
}: RsvpEmailOptions) {
  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(updateUrl);

  const isUpdate = type === "update";

  const heading = isUpdate
    ? "Your RSVP Has Been Updated!"
    : "Your RSVP is Confirmed!";

  const intro = isUpdate
    ? "Your changes have been saved successfully. Thank you for keeping us updated."
    : "Thank you for sharing your response with us. We're delighted that you took a moment to let us know.";

  const attendanceText = attending
    ? "Joyfully Accept"
    : "Regretfully Decline";

  const attendanceDescription = attending
    ? "We're so happy you'll be celebrating with us!"
    : "Thank you for letting us know. You'll be missed!";

  const buttonText = isUpdate
    ? "View Your RSVP"
    : "Update Your RSVP";

  const subject = isUpdate
    ? "Your Wedding RSVP Has Been Updated"
    : "Your Wedding RSVP Confirmation";

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${heading}</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #f7ede0;
  font-family: Georgia, 'Times New Roman', serif;
  color: #754d36;
">

  <table
    role="presentation"
    width="100%"
    cellspacing="0"
    cellpadding="0"
    border="0"
    style="background-color: #f7ede0; padding: 35px 12px;"
  >
    <tr>
      <td align="center">

        <table
          role="presentation"
          width="100%"
          cellspacing="0"
          cellpadding="0"
          border="0"
          style="
            max-width: 560px;
            background-color: #fffcf7;
            border: 1px solid #ead9c5;
            border-radius: 12px;
            overflow: hidden;
          "
        >

          <tr>
            <td align="center" style="padding: 38px 24px 18px;">

              <p style="
                margin: 0 0 12px;
                color: #a27a56;
                font-size: 11px;
                letter-spacing: 3px;
                text-transform: uppercase;
              ">
                With Love and Blessings
              </p>

              <h1 style="
                margin: 0;
                color: #754d36;
                font-size: 30px;
                font-weight: normal;
                font-style: italic;
                line-height: 1.3;
              ">
                Wedding Invitation
              </h1>

              <p style="
                margin: 18px 0 0;
                color: #c18a5b;
                font-size: 16px;
                letter-spacing: 5px;
              ">
                ✦ &nbsp; ─────── &nbsp; ✦
              </p>

            </td>
          </tr>

          <tr>
            <td align="center" style="padding: 18px 30px 10px;">

              <h2 style="
                margin: 0;
                color: #754d36;
                font-size: 25px;
                font-weight: normal;
                line-height: 1.4;
              ">
                ${heading}
              </h2>

            </td>
          </tr>

          <tr>
            <td style="
              padding: 12px 34px 20px;
              color: #80634f;
              font-size: 15px;
              line-height: 1.9;
              text-align: center;
            ">

              <p style="margin: 0 0 12px;">
                Dear ${safeName},
              </p>

              <p style="margin: 0;">
                ${intro}
              </p>

            </td>
          </tr>

          <tr>
            <td style="padding: 8px 28px 24px;">

              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                border="0"
                style="
                  background-color: #f7ede0;
                  border: 1px solid #ead9c5;
                  border-radius: 8px;
                "
              >
                <tr>
                  <td align="center" style="padding: 24px 16px;">

                    <p style="
                      margin: 0 0 12px;
                      color: #a27a56;
                      font-family: Arial, sans-serif;
                      font-size: 10px;
                      letter-spacing: 2px;
                      text-transform: uppercase;
                    ">
                      Your Response
                    </p>

                    <h3 style="
                      margin: 0 0 8px;
                      color: #754d36;
                      font-size: 23px;
                      font-weight: normal;
                    ">
                      ${attendanceText}
                    </h3>

                    <p style="
                      margin: 0;
                      color: #80634f;
                      font-size: 13px;
                      line-height: 1.6;
                    ">
                      ${attendanceDescription}
                    </p>

                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <tr>
            <td align="center" style="padding: 4px 30px 30px;">

              <p style="
                margin: 0 0 18px;
                color: #80634f;
                font-size: 14px;
                line-height: 1.6;
              ">
                ${
                  isUpdate
                    ? "You can revisit your personal RSVP page anytime using the link below."
                    : "Need to make a change? You can update your response anytime."
                }
              </p>

              <table
                role="presentation"
                cellspacing="0"
                cellpadding="0"
                border="0"
              >
                <tr>
                  <td
                    align="center"
                    bgcolor="#8c6048"
                    style="border-radius: 6px;"
                  >
                    <a
                      href="${safeUrl}"
                      target="_blank"
                      style="
                        display: inline-block;
                        padding: 14px 28px;
                        color: #ffffff;
                        font-family: Arial, sans-serif;
                        font-size: 13px;
                        font-weight: bold;
                        text-decoration: none;
                        letter-spacing: 0.5px;
                      "
                    >
                      ${buttonText}
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <tr>
            <td align="center" style="
              padding: 24px 20px;
              border-top: 1px solid #ead9c5;
            ">

              <p style="
                margin: 0 0 8px;
                color: #a27a56;
                font-size: 12px;
              ">
                With love,
              </p>

              <p style="
                margin: 0;
                color: #754d36;
                font-size: 21px;
                font-style: italic;
              ">
                The Wedding Couple
              </p>

              <p style="
                margin: 18px 0 0;
                color: #a27a56;
                font-family: Arial, sans-serif;
                font-size: 9px;
                letter-spacing: 2px;
              ">
                A LITTLE NOTE OF LOVE · WEDDING CELEBRATION
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;

  const text = `
${heading}

Dear ${name},

${intro}

Your response: ${attendanceText}

${attendanceDescription}

${buttonText}:
${updateUrl}

With love,
The Wedding Couple
  `;

  return { subject, html, text };
}