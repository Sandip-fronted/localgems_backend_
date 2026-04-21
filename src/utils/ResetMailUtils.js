const mailer = require("nodemailer");
require("dotenv").config();

const resetUrl =  `http://localhost:5173/resetpassword/${token}`;

const resetEmailTemplate = (resetUrl) => `
  <div style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px;">
    <h2 style="color: #333;">Reset Your LocalGems Password 🔑</h2>
    <p>Click the link below to reset your password:</p>
    <a href="${resetUrl}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reset Password</a>
  </div>
`;

const sendResetMail = async (to,resetUrl) => {

  const transporter = mailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  const htmlContent = resetEmailTemplate(resetUrl);

  const mailOptions = {
    from: `"LocalGems" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: "Reset Your LocalGems Password 🔑",
    html: htmlContent,
  };

  try {
    const mailResponse = await transporter.sendMail(mailOptions);
    console.log("Reset Email Sent ID:", mailResponse.messageId);
    return mailResponse;
  } catch (error) {
    console.error("Reset Mail Error:", error);
    throw error;
  }
};

module.exports = sendResetMail;