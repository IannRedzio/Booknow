const transporter = require('../config/email');
const { format, parseISO } = require('date-fns');
const { es } = require('date-fns/locale');

/**
 * Envía email de confirmación al cliente
 */
async function sendBookingConfirmation(booking, service, businessName) {
  if (!transporter) {
    console.log('Email disabled - skipping confirmation email');
    return false;
  }

  const dateFormatted = format(
    typeof booking.booking_date === 'string' ? parseISO(booking.booking_date) : booking.booking_date,
    "EEEE d 'de' MMMM",
    { locale: es }
  );
  
  const mailOptions = {
    from: `"${businessName}" <${process.env.EMAIL_USER}>`,
    to: booking.client_email,
    subject: 'Confirmación de turno - ' + businessName,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .info-box { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #667eea; }
          .info-row { margin: 10px 0; }
          .label { font-weight: bold; color: #667eea; }
          .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">Tu turno ha sido confirmado</h1>
          </div>
          
          <div class="content">
            <p>Hola <strong>${booking.client_name}</strong>,</p>
            <p>Tu turno ha sido reservado exitosamente. Te esperamos!</p>
            
            <div class="info-box">
              <h3 style="margin-top: 0; color: #667eea;">Detalles del turno</h3>
              
              <div class="info-row">
                <span class="label">Servicio:</span>
                <span>${service.name}</span>
              </div>
              
              <div class="info-row">
                <span class="label">Fecha:</span>
                <span>${dateFormatted}</span>
              </div>
              
              <div class="info-row">
                <span class="label">Horario:</span>
                <span>${booking.start_time.substring(0, 5)}</span>
              </div>
              
              <div class="info-row">
                <span class="label">Duración:</span>
                <span>${service.duration} minutos</span>
              </div>
              
              ${service.price ? `
                <div class="info-row">
                  <span class="label">Precio:</span>
                  <span>$${service.price}</span>
                </div>
              ` : ''}
            </div>
            
            <p>Si necesitás cancelar o modificar tu turno, por favor comunicate con nosotros.</p>
            
            <div class="footer">
              <p><strong>${businessName}</strong></p>
              <p style="font-size: 12px; color: #999;">Este es un email automático.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `
  };
  
  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent to:', booking.client_email);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
}

/**
 * Envía notificación al admin sobre nuevo turno
 */
async function sendNewBookingNotification(booking, service, adminEmail, businessName) {
  if (!transporter) {
    return false;
  }

  const dateFormatted = format(
    typeof booking.booking_date === 'string' ? parseISO(booking.booking_date) : booking.booking_date,
    "EEEE d 'de' MMMM",
    { locale: es }
  );
  
  const mailOptions = {
    from: `"BookNow" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: 'Nuevo turno reservado',
    html: `
      <h2>Nuevo turno en ${businessName}</h2>
      <p><strong>Cliente:</strong> ${booking.client_name}</p>
      <p><strong>Email:</strong> ${booking.client_email}</p>
      <p><strong>Teléfono:</strong> ${booking.client_phone}</p>
      <p><strong>Servicio:</strong> ${service.name}</p>
      <p><strong>Fecha:</strong> ${dateFormatted}</p>
      <p><strong>Horario:</strong> ${booking.start_time.substring(0, 5)}</p>
      ${booking.notes ? `<p><strong>Notas:</strong> ${booking.notes}</p>` : ''}
    `
  };
  
  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Error sending admin notification:', error);
    return false;
  }
}

module.exports = {
  sendBookingConfirmation,
  sendNewBookingNotification
};
