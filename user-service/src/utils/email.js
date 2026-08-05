const sgMail = require("@sendgrid/mail");
const { config } = require("../config");
require("dotenv").config();

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const minutes = (config.OTP_TTL || 300) / 60;

async function sendOtpEmail(email, otp) {
  const msg = {
    to: email,
    from: config.MAIL_SENDER, // Verified SendGrid sender email
    subject: "Welcome to IRCTC - OTP Verification",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2>IRCTC Account Verification</h2>
        
        <p>Hello,</p>
        
        <p>Your One-Time Password (OTP) for verification is:</p>
        
        <h1 style="color: #2563eb; letter-spacing: 5px;">
          ${otp}
        </h1>
        
        <p>This OTP will expire in <strong>${minutes} minutes</strong>.</p>
        
        <p>If you did not request this OTP, please ignore this email.</p>
        
        <br />
        <p>Thanks,</p>
        <p><strong>IRCTC Team</strong></p>
      </div>
    `,
  };

  try {
    await sgMail.send(msg);
    console.log(`OTP email sent to ${email}`);
  } catch (error) {
    console.error("SendGrid Error:", error.response?.body || error.message);
    throw error;
  }
}

module.exports = {
  sendOtpEmail,
};