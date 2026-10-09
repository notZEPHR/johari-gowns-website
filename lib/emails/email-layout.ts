// Shared layout + helpers for all Johari Gowns emails.
// Table-based on purpose: Outlook ignores flexbox, so tables render the same everywhere.

export const brand = {
    name: "Johari Gowns",
    tagline: "Bridal Boutique",
    main: "#e0d0c1", // header band, soft panels
    accent: "#a8834e", // buttons, bullets, highlights
    ink: "#3a2e24", // headings and body text
    muted: "#7a6b5d", // secondary text
    page: "#f6f0e9", // page background
    card: "#fffdfa", // email body background
    line: "#ece2d6", // dividers
};

const ESCAPES: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
};

/** Escape user-supplied text before putting it in HTML. */
export const esc = (value: unknown): string =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ESCAPES[c]);

/** Collapse whitespace/newlines, for subjects and names. */
export const oneLine = (value: unknown): string =>
    String(value ?? "").replace(/\s+/g, " ").trim();

/** Escape, then keep line breaks. */
export const multiline = (value: unknown): string =>
    esc(value).replace(/\r?\n/g, "<br>");

export const fullName = (first: string, last: string): string =>
    oneLine(`${first} ${last}`);

export const truncate = (value: string, max: number): string =>
    value.length > max ? value.slice(0, max - 1) + "…" : value;

type DetailRow = { label: string; value: string; href?: string };

/** Key/value panel. Values are escaped here, pass plain text. */
export const detailsCard = (rows: DetailRow[]): string => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: ${brand.page}; border: 1px solid ${brand.line}; border-radius: 12px; margin-bottom: 28px;">
  <tr>
    <td style="padding: 8px 24px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${rows
    .map(
        (row, i) => `
        <tr>
          <td style="padding: 14px 0; ${i > 0 ? `border-top: 1px solid ${brand.line};` : ""} width: 100px; color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; vertical-align: top;">${esc(row.label)}</td>
          <td style="padding: 14px 0; ${i > 0 ? `border-top: 1px solid ${brand.line};` : ""} color: ${brand.ink}; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.5; vertical-align: top;">${
            row.href
                ? `<a href="${esc(row.href)}" style="color: ${brand.accent}; text-decoration: none;">${multiline(row.value)}</a>`
                : multiline(row.value)
        }</td>
        </tr>`,
    )
    .join("")}
      </table>
    </td>
  </tr>
</table>`;

/** Panel with a small heading and bullet points. */
export const bulletCard = (title: string, items: string[]): string => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: ${brand.page}; border: 1px solid ${brand.line}; border-radius: 12px; margin-bottom: 28px;">
  <tr>
    <td style="padding: 20px 24px;">
      <p style="color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 12px 0;">${esc(title)}</p>
      <table role="presentation" cellpadding="0" cellspacing="0">
        ${items
    .map(
        (item) => `
        <tr>
          <td style="color: ${brand.accent}; font-family: Arial, sans-serif; font-size: 16px; line-height: 1.4; padding: 3px 10px 3px 0; vertical-align: top;">&bull;</td>
          <td style="color: ${brand.ink}; font-family: Arial, sans-serif; font-size: 13px; line-height: 1.6; padding: 3px 0;">${esc(item)}</td>
        </tr>`,
    )
    .join("")}
      </table>
    </td>
  </tr>
</table>`;

export const button = (href: string, label: string): string => `
<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin: 0 auto 28px auto;">
  <tr>
    <td style="background-color: ${brand.accent}; border-radius: 10px;">
      <a href="${esc(href)}" style="display: inline-block; padding: 14px 32px; color: #ffffff; font-family: Arial, sans-serif; font-weight: bold; font-size: 14px; letter-spacing: 0.5px; text-decoration: none;">${esc(label)}</a>
    </td>
  </tr>
</table>`;

export const customerFooter = `
<p style="color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 12px; line-height: 1.6; margin: 0;">
  Warm regards,<br>
  <span style="color: ${brand.accent};">The ${brand.name} Team</span>
</p>`;

export const adminFooter = `
<p style="color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 12px; line-height: 1.6; margin: 0;">
  Automated notification from the <span style="color: ${brand.accent};">${brand.name}</span> system.
</p>`;

export const emailLayout = ({
                                preheader,
                                content,
                                footer,
                            }: {
    preheader: string;
    content: string;
    footer: string;
}): string => `
<div style="background-color: ${brand.page}; padding: 32px 12px;">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; color: transparent;">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: ${brand.card}; border-radius: 16px; overflow: hidden;">
    <tr>
      <td style="background-color: ${brand.main}; padding: 32px; text-align: center;">
        <h1 style="color: ${brand.ink}; font-family: Georgia, 'Times New Roman', serif; font-size: 24px; font-weight: normal; margin: 0; letter-spacing: 5px; text-transform: uppercase;">${brand.name}</h1>
        <p style="color: ${brand.accent}; font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; margin: 8px 0 0 0;">${brand.tagline}</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 40px 32px 32px 32px;">
        ${content}
      </td>
    </tr>
    <tr>
      <td style="border-top: 1px solid ${brand.line}; padding: 24px 32px;">
        ${footer}
      </td>
    </tr>
  </table>
</div>`;

export const heading = (text: string): string =>
    `<h2 style="color: ${brand.ink}; font-family: Georgia, 'Times New Roman', serif; font-size: 22px; font-weight: normal; margin: 0 0 8px 0;">${esc(text)}</h2>`;

export const paragraph = (text: string): string =>
    `<p style="color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6; margin: 0 0 28px 0;">${esc(text)}</p>`;