const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

// Parse CLI arguments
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
  console.error('');
  console.error('Environment variables required:');
  console.error('  GMAIL_USER          - Your Gmail address');
  console.error('  GMAIL_APP_PASSWORD  - Gmail App Password (16 chars)');
  process.exit(1);
}

if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
  console.error('❌ Missing environment variables: GMAIL_USER and/or GMAIL_APP_PASSWORD');
  console.error('   Set them before running: export GMAIL_USER="you@gmail.com"');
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
    console.log(`📬 Sending newsletter...`);
    console.log(`   From: "${fromName}" <${process.env.GMAIL_USER}>`);
    console.log(`   To: ${to}`);
    console.log(`   Subject: ${subject}`);
    console.log('');

    await transporter.verify();
    console.log('✅ SMTP connection verified');

    const info = await transporter.sendMail({
      from: `"${fromName}" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html
    });

    console.log(`✅ Sent! Message ID: ${info.messageId}`);
    console.log(`   Accepted: ${info.accepted.join(', ')}`);
    if (info.rejected.length) {
      console.log(`   ⚠️ Rejected: ${info.rejected.join(', ')}`);
    }
  } catch (err) {
    console.error('❌ Failed:', err.message);
    process.exit(1);
  }
})();
