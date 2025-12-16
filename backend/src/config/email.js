const nodemailer = require('nodemailer');
require('dotenv').config();

let transporter = null;

// Solo crear transporter si hay credenciales configuradas
if (process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
  transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });

  // Verificar conexión
  transporter.verify(function(error, success) {
    if (error) {
      console.log('Email config error (emails disabled):', error.message);
    } else {
      console.log('Email server ready');
    }
  });
} else {
  console.log('Email not configured - emails will be disabled');
}

module.exports = transporter;
