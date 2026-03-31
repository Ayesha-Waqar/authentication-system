const nodemailer = require("nodemailer");

// 1. Transporter setup
const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,          // SSL
  secure: false,       // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER,       // aapka Gmail
    pass: process.env.SMTP_PASS,          // Gmail App Password
  },
});


module.exports = transporter;