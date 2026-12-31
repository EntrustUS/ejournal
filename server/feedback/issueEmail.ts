import fs from 'node:fs';
import type { FeedbackRow } from './store.ts';

const SITE = 'https://epaperjournal.com';
/** The support team's time zone. */
const TIME_ZONE = 'Asia/Kolkata';
/** One plain address. Anything else gets no reply link. */
const SINGLE_ADDRESS = /^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+$/;
/** The logo travels inside the email, because Zoho and others block pictures that load from a website. */
const LOGO = {
  filename: 'logo.png',
  content: fs.readFileSync(new URL('./email-logo.png', import.meta.url)),
  contentType: 'image/png',
  contentDisposition: 'inline' as const,
  cid: 'logo@epaperjournal.com',
};
const DISCLAIMER_EMAIL = 'support@epaperjournal.com';
const DISCLAIMER =
  'The information contained herein, including attachments, is proprietary and confidential and is intended for the exclusive use of the addressee. ' +
  'It also may contain privileged information and/or personal information subject to privacy legislation. ' +
  'The authorized addressee of this information, by its retention and use, agrees to protect the information contained herein from loss, theft, or compromise with at least the same care it employs to protect its own confidential information. ' +
  'Any dissemination or use of this information by a person other than the intended recipient is unauthorized and may be illegal. ' +
  `If you have received this email in error, please notify the sender immediately by reply email or email ${DISCLAIMER_EMAIL} and destroy all copies.`;
const RATING_COLOURS: Record<string, string> = { Great: '#00836C', Good: '#4FAE97', Okay: '#C08A12', Poor: '#D4552C' };

const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "Figtree,'Segoe UI',Helvetica,Arial,sans-serif";

/** Visitors write this text, so it must never be read as HTML. */
const escape = (value: string) =>
  value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim();

function fieldRow(label: string, value: string, isLast = false) {
  const line = isLast ? '' : 'border-bottom:1px solid #E3EAE6;';
  return `<tr>
<td width="110" valign="top" style="${line}padding:12px 12px 12px 0;font:15px/22px ${SANS};color:#52665F;">${label}</td>
<td valign="top" style="${line}padding:12px 0;font:600 15px/22px ${SANS};color:#10231E;word-break:break-word;">${value}</td>
</tr>`;
}

/** The padding is on the cell as well as the link, so Outlook shows a full button. */
function button(label: string, href: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" class="button"><tr>
<td align="center" bgcolor="#0E6B5E" style="border-radius:10px;"><a href="${escape(href)}" target="_blank" style="display:block;padding:13px 22px;font:600 15px/20px ${SANS};color:#FFFFFF;text-decoration:none;">${label}</a></td>
</tr></table>`;
}

/**
 * The email for one reported issue, as HTML and as plain text for mail apps that show no HTML.
 * Mail apps ignore most modern CSS, so the layout uses tables and inline styles.
 */
export function issueEmail(row: FeedbackRow) {
  const title = oneLine(row['Short Title']);
  const notGiven = '<span style="font-weight:400;color:#6B7D77;">Not given</span>';
  const show = (value: string) => (value ? escape(value) : notGiven);
  const time = new Date(row.Timestamp).toLocaleString('en-GB', {
    timeZone: TIME_ZONE, day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
  }) + ' IST';
  const canReply = SINGLE_ADDRESS.test(row.Email);
  const reply = `mailto:${encodeURIComponent(row.Email)}?subject=${encodeURIComponent(`Re: ${title} (${row.ID})`)}`;
  const rating = row.Rating
    ? `<span style="color:${RATING_COLOURS[row.Rating] ?? '#52665F'};">&#9679;</span>&nbsp; ${escape(row.Rating)}`
    : notGiven;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>New issue</title>
<style>
@media (max-width:620px) {
  .outer { padding: 0 !important; }
  .card { border-radius: 0 !important; }
  .pad { padding-left: 20px !important; padding-right: 20px !important; }
  .title { font-size: 25px !important; line-height: 32px !important; }
  .button { width: 100% !important; }
}
</style>
</head>
<body style="margin:0;padding:0;background:#E9F0EC;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#E9F0EC;">${escape(oneLine(row.Details).slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#E9F0EC"><tr>
<td align="center" class="outer" style="padding:32px 16px;">
<table role="presentation" class="card" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="width:100%;max-width:600px;border-radius:18px;overflow:hidden;">

<tr><td bgcolor="#0A3B34" class="pad" style="padding:20px 32px;background:#0A3B34;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="52"><img src="cid:${LOGO.cid}" width="40" height="40" alt="" style="display:block;border:0;border-radius:10px;"></td>
<td style="font:600 17px/24px ${SANS};color:#FAF4EC;">ePaper Journal</td>
<td align="right" style="font:14px/20px ${SANS};color:#B4D3CB;">Feedback</td>
</tr></table>
</td></tr>

<tr><td bgcolor="#FAF4EC" class="pad" style="padding:32px 32px 28px;background:#FAF4EC;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td bgcolor="#D4552C" style="padding:4px 12px;border-radius:20px;font:600 14px/20px ${SANS};color:#FFFFFF;">New issue</td>
</tr></table>
<h1 class="title" style="margin:16px 0 8px;font:600 30px/38px ${SERIF};color:#10231E;word-break:break-word;">${escape(title)}</h1>
<p style="margin:0;font:15px/22px ${SANS};color:#52665F;">${escape(time)}</p>
</td></tr>

<tr><td class="pad" style="padding:28px 32px 8px;">
<h2 style="margin:0 0 8px;font:600 16px/24px ${SANS};color:#10231E;">What happened</h2>
<p style="margin:0;font:17px/27px ${SANS};color:#10231E;word-break:break-word;">${escape(row.Details).replace(/\r?\n/g, '<br>')}</p>
</td></tr>

<tr><td class="pad" style="padding:20px 32px 8px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E3EAE6;">
${fieldRow('App area', show(row.Area))}
${fieldRow('Device', show(row.Device))}
${fieldRow('Rating', rating)}
${fieldRow('Email', canReply ? `<a href="${escape(reply)}" style="color:#0E6B5E;">${escape(row.Email)}</a>` : show(row.Email))}
${fieldRow('Reference', escape(row.ID), true)}
</table>
</td></tr>

<tr><td class="pad" style="padding:12px 32px ${canReply ? 32 : 12}px;">
${canReply ? button('Reply to this person', reply) : ''}
</td></tr>

<tr><td bgcolor="#F3F7F5" class="pad" style="padding:18px 32px;background:#F3F7F5;font:14px/21px ${SANS};color:#52665F;">
Sent automatically because someone chose &ldquo;Issue&rdquo; on the <a href="${SITE}/feedback/" style="color:#0E6B5E;">feedback form</a>.
<p style="margin:14px 0 0;padding-top:14px;border-top:1px solid #DCE6E1;font:12px/18px ${SANS};color:#52665F;text-align:justify;"><strong>Legal disclaimer</strong><br>${DISCLAIMER.replace(DISCLAIMER_EMAIL, `<a href="mailto:${DISCLAIMER_EMAIL}" style="color:#0E6B5E;">${DISCLAIMER_EMAIL}</a>`)}</p>
</td></tr>

</table>
</td></tr></table>
</body>
</html>`;

  const text = [
    'Someone reported an issue with the feedback form.',
    '',
    `Title: ${title}`,
    `Area: ${row.Area || 'Not given'}`,
    `Device: ${row.Device || 'Not given'}`,
    `Rating: ${row.Rating || 'Not given'}`,
    `Email: ${row.Email || 'Not given'}`,
    `Sent: ${time}`,
    `Reference: ${row.ID}`,
    '',
    'Details:',
    row.Details,
    '',
    'LEGAL DISCLAIMER',
    DISCLAIMER,
  ].join('\n');

  return { subject: `New issue: ${title}`, text, html, attachments: [LOGO], ...(canReply && { replyTo: row.Email }) };
}
