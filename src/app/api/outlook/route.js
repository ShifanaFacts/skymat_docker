import nodemailer from 'nodemailer';

export async function POST(request) {
  const { to, subject, text } = await request.json();

  const transporter = nodemailer.createTransport({
    host: "smtp.office365.com", // Outlook SMTP server
    port: 587, // Use 587 for TLS
    secure: false, // `false` for TLS
    auth: {
      user: process.env.NEXT_PUBLIC_OUTLOOK_USER, // Your Outlook email
      pass: process.env.NEXT_PUBLIC_OUTLOOK_PASS, // Your Outlook password or App Password
    },
    tls: {
      ciphers: "SSLv3",
    }
  });

  const mailOptions = {
    from: process.env.NEXT_PUBLIC_OUTLOOK_USER, // Use the same email as auth
    to,
    subject,
    text,
  };

  try {
    await transporter.sendMail(mailOptions);
    return new Response('Email sent successfully', { status: 200 });
  } catch (error) {
    return new Response(`Error: ${error.message}`, { status: 500 });
  }
}
