# 📬 Newsletter Builder

Build and send HTML email newsletters via **Gmail SMTP** using Nodemailer. Designed for small-list newsletters that need to land in Gmail's **primary inbox**, not spam or promotions.

## Why Gmail SMTP?

Every third-party ESP (Mailchimp, Beehiiv, SendGrid, etc.) uses shared IPs. New senders on shared IPs = spam folder. **Gmail sending to Gmail = maximum trust = primary inbox.**

This is the best approach for small lists (<500 subscribers) where most recipients are on Gmail.

## Quick Start

### 1. Get a Gmail App Password

1. Go to [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
2. Create an App Password (name it "newsletter" or whatever)
3. Save the 16-character code

### 2. Install

```bash
npm install nodemailer
```

### 3. Set Environment Variables

```bash
export GMAIL_USER="your-email@gmail.com"
export GMAIL_APP_PASSWORD="xxxx xxxx xxxx xxxx"
```

Or create a `.env.local` file (don't commit this):

```
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
```

### 4. Send

```bash
node scripts/send-newsletter.js \
  --to "reader1@gmail.com,reader2@gmail.com" \
  --subject "Newsletter · Issue 1 — Your Headline" \
  --html newsletters/issue-001.html \
  --from "Your Newsletter Name"
```

## Project Structure

```
newsletter-builder/
├── README.md                  # You're here
├── SKILL.md                   # Full reference (template rules, scaling guide, etc.)
├── scripts/
│   └── send-newsletter.js     # Send script (Nodemailer + Gmail SMTP)
├── newsletters/
│   └── example-issue.html     # Example newsletter template
└── tracking.json              # Track sent items to prevent repeats
```

## HTML Template Rules

The template design is **critical** for landing in primary inbox. These emails should look like a person wrote them, not like a marketing blast.

**Do:**
- Light background (`#FAFAF8` or similar)
- System fonts (Georgia, Helvetica, Arial)
- Inline styles only (no `<style>` blocks)
- 560px max-width
- Generous whitespace between sections
- One accent color for section headers

**Don't:**
- No banner/hero images
- No heavy HTML tables
- No social media icon footers
- No multiple CTA buttons
- No external CSS or web fonts
- No "Unsubscribe" prominently placed (Gmail reads this as marketing)

See [`SKILL.md`](./SKILL.md) for the full template structure and styling guide.

## Gmail Limits

| Plan | Daily Limit | Cost |
|------|-------------|------|
| Free Gmail | 500 emails/day | Free |
| Google Workspace | 2,000 emails/day | $7/mo |

## Scaling Path

1. **0–50 subs:** Free Gmail SMTP (this repo)
2. **50–500 subs:** Google Workspace for branded sending (`hello@yourdomain.com`)
3. **500+ subs:** Migrate to a real platform (Beehiiv, Buttondown, etc.) for analytics, subscriber management, and growth tools

**The platform doesn't matter until the content earns subscribers.** Nail the content first with Gmail SMTP, then upgrade when you're ready.

## License

MIT
