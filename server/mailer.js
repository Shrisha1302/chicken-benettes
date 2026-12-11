const nodemailer = require('nodemailer');

function createTransporter() {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

async function sendReservationNotification(reservation) {
  const transporter = createTransporter();
  const restaurantEmail = process.env.RESTAURANT_EMAIL || 'reservations@chickenbenettes.fr';

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #111111; color: #f5f5f5; padding: 28px; border-radius: 12px; border: 1px solid #d4af37;">
      <h2 style="color: #d4af37; margin-top: 0;">New Table Reservation — Chicken Benettes</h2>
      <p style="color: #cccccc;">A new table reservation has been submitted on the website.</p>
      <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
        <tr><td style="padding: 8px 0; color: #999;">Reservation ID</td><td style="padding: 8px 0; font-weight: bold;">#${reservation.id}</td></tr>
        <tr><td style="padding: 8px 0; color: #999;">Guest Name</td><td style="padding: 8px 0;">${reservation.full_name}</td></tr>
        <tr><td style="padding: 8px 0; color: #999;">Email</td><td style="padding: 8px 0;">${reservation.email}</td></tr>
        <tr><td style="padding: 8px 0; color: #999;">Phone</td><td style="padding: 8px 0;">${reservation.phone}</td></tr>
        <tr><td style="padding: 8px 0; color: #999;">Date</td><td style="padding: 8px 0;">${reservation.reservation_date}</td></tr>
        <tr><td style="padding: 8px 0; color: #999;">Time</td><td style="padding: 8px 0;">${reservation.reservation_time}</td></tr>
        <tr><td style="padding: 8px 0; color: #999;">Party Size</td><td style="padding: 8px 0;">${reservation.party_size} guests</td></tr>
        <tr><td style="padding: 8px 0; color: #999;">Special Requests</td><td style="padding: 8px 0;">${reservation.special_requests || 'None'}</td></tr>
      </table>
    </div>
  `;

  if (!transporter) {
    console.log('[Mailer] SMTP not configured. Skipping email send. Payload:', {
      to: restaurantEmail,
      reservationId: reservation.id,
    });
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  await transporter.sendMail({
    from: `"Chicken Benettes Reservations" <${process.env.SMTP_USER}>`,
    to: restaurantEmail,
    subject: `New Table Reservation #${reservation.id} — ${reservation.full_name} (${reservation.party_size} guests)`,
    html: htmlBody,
  });

  return { sent: true };
}

module.exports = { sendReservationNotification };
