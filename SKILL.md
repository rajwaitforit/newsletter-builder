# Newsletter Builder Skill

Build and send HTML email newsletters via Gmail SMTP using Nodemailer. Designed for small-list newsletters that need to land in Gmail's primary inbox, not spam.

## Tech Stack
- **Node.js + Nodemailer** for sending via Gmail SMTP (smtp.gmail.com, port 587, STARTTLS)
- **Gmail App Password** for auth (not regular account password)
- **Light HTML templates** — styled like personal emails, not marketing blasts (critical for deliverability)

## Setup

### 1. Gmail App Password
1. Go to https://myaccount.google.com/apppasswords
2. Enter Google account password
3. Create an App Password (name it whatever, e.g. "newsletter")
4. Save the 16-character code

### 2. Install Nodemailer
```bash
npm install nodemailer
# or
bun add nodemailer
```

### 3. Send Script
Create a script like `scripts/send-newsletter.js`:

```javascript
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Parse args
const args = process.argv.slice(2);
const getArg = (name) => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 ? args[idx + 1] : null;
};

const to = getArg('to');           // comma-separated emails
const subject = getArg('subject'); // email subject line
const htmlPath = getArg('html');   // path to HTML file
const fromName = getArg('from') || 'Newsletter'; // display name

if (!to || !subject || !htmlPath) {
  console.error('Usage: node send-newsletter.js --to emails --subject "..." --html path/to/template.html --from "Display Name"');
  process.exit(1);
}

const html = fs.readFileSync(path.resolve(htmlPath), 'utf-8');

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
});

(async () => {
  try {
    console.log('Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP verified\n');

    const info = await transporter.sendMail({
      from: `"${fromName}" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html
    });

    console.log(`✅ Sent! Message ID: ${info.messageId}`);
    console.log(`   Accepted: ${info.accepted.join(', ')}`);
  } catch (err) {
    console.error('❌ Failed:', err.message);
    process.exit(1);
  }
})();
```

### 4. Environment Variables
```bash
export GMAIL_USER="your-gmail@gmail.com"
export GMAIL_APP_PASSWORD="xxxx xxxx xxxx xxxx"
```

Or store in `.env.local` and source before running.

### 5. Send
```bash
source .env.local
node scripts/send-newsletter.js \
  --to "reader1@gmail.com,reader2@gmail.com" \
  --subject "Newsletter · Issue 1 — Headline" \
  --html newsletters/issue-001.html \
  --from "Your Newsletter Name"
```

## HTML Template Design Rules

These rules are critical for landing in Gmail's **primary inbox** instead of spam or promotions.

### Do:
- Warm white or light background (#FAFAF8 or similar)
- System fonts (Georgia for serif, Helvetica Neue/Arial for sans-serif)
- Inline styles only (no `<style>` blocks — many email clients strip them)
- 560px max-width container
- 16px body text, 1.7 line-height
- Generous whitespace (32px+ between sections)
- Thin dividers between sections (1px solid, light color)
- Accent color for section headers (used sparingly)
- Section headers: small uppercase with letter-spacing (11px, 2-3px spacing)
- One link per item where relevant

### Don't:
- No banner images or hero images
- No heavy HTML tables
- No footer social media icons
- No multiple CTA buttons
- No external CSS or web fonts
- No "Unsubscribe" prominently placed (Gmail reads this as marketing)
- No more than 3-5 images total (ideally zero)
- Don't make it look like a Mailchimp/marketing template

### Template Structure
```html
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Newsletter Name</title>
</head>
<body style="margin:0;padding:0;background-color:#FAFAF8;">
<div style="max-width:560px;margin:0 auto;padding:48px 24px 40px;">

  <!-- MASTHEAD -->
  <p style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:11px;color:#b0a99f;letter-spacing:2px;text-transform:uppercase;">
    NEWSLETTER NAME
  </p>
  <p style="font-family:Georgia,serif;font-size:14px;color:#666;">
    Monday, March 23, 2026
  </p>

  <div style="border-top:2px solid #E85D04;margin:0 0 36px;"></div>

  <!-- SECTION -->
  <p style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:11px;color:#E85D04;letter-spacing:2.5px;text-transform:uppercase;font-weight:600;">
    Section Title
  </p>
  <p style="font-family:Georgia,serif;font-size:16px;color:#1a1a1a;line-height:1.7;">
    <strong>Bold lead-in.</strong> Body text here. Keep it conversational.
  </p>

  <div style="border-top:1px solid #eae7e2;margin:32px 0;"></div>

  <!-- MORE SECTIONS... -->

  <!-- FOOTER -->
  <div style="border-top:2px solid #E85D04;margin:36px 0 24px;"></div>
  <p style="font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;font-size:12px;color:#b0a99f;">
    Footer text here.
  </p>

</div>
</body>
</html>
```

## Gmail SMTP Limits
- **Free Gmail:** 500 emails/day
- **Google Workspace ($7/mo):** 2,000 emails/day
- For lists under 50 subscribers, free Gmail is plenty

## Why Gmail SMTP?
Every third-party ESP (ConvertKit, Beehiiv, SendGrid, Mailgun, SES) uses shared IPs. New domains on shared IPs = spam folder. Gmail sending to Gmail = maximum trust = primary inbox. This is the best approach for small lists (<500 subs) with mostly Gmail recipients.

## Scaling Path
1. **0-50 subs:** Gmail SMTP (free)
2. **50-500 subs:** Google Workspace ($7/mo) for branded sending (hello@yourdomain.com)
3. **500+ subs:** Migrate to a platform (Beehiiv, Buttondown, ConvertKit) for subscriber management, analytics, referral programs, and growth tools

## Content Quality > Platform
The platform doesn't matter until the content earns subscribers. Nail the content first with Gmail SMTP, then move to a real platform when you're ready to grow.

## ⚠️ Validation Step (MANDATORY before every send)

AI models hallucinate. They will confidently write incorrect facts that look real. This is the #1 risk for any AI-generated newsletter — one wrong fact kills trust with subscribers permanently.

**Before sending, validate EVERY factual claim:**

1. **Sports scores/results**: Verify each score against ESPN.com or official league sites. Do NOT trust search snippets.
2. **Upcoming games/schedules**: Visit the actual team schedule page (NBA.com, ESPN, etc.) and confirm opponent, time, home/away. NEVER guess a matchup.
3. **Dates/times for events**: Visit the event page or venue site to confirm it's actually happening on the stated date.
4. **People/names**: Confirm spelling, team, position, title from official sources.
5. **Stats/records**: Cross-reference any stat with a second source.
6. **Links**: Verify every URL loads and goes where you say it does.
7. **News claims**: Confirm the core claim is real from an authoritative source — not just a search snippet.

**The rule: if you can't verify it, don't include it.** Fewer items with accurate info beats more items with one wrong fact. 

**Real example:** On 3/25/2026, an AI-generated newsletter told subscribers "Lakers vs Clippers tonight" when the Lakers actually played Indiana. A subscriber caught it immediately. Trust was damaged on the first email they ever received. This is what happens when search snippets or model guesses replace real verification.

## No-Repeat System
Track every item sent across all issues to prevent repeats:
```json
{
  "items": [
    {"title": "Item name", "url": "https://...", "newsletter": "daily", "issue": 1, "date": "2026-03-23"}
  ],
  "daily_issue_count": 1,
  "weekly_issue_count": 1
}
```
Check this file before including any item. Append after each send.
