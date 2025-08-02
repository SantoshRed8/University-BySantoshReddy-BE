const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
  from: `"${name}" <${email}>`,
  to: process.env.TO_EMAIL,
  subject: "New Mail from University Website",
  html: `
    <div style="font-family: 'Segoe UI', sans-serif; font-size: 16px; color: #333;">
      <h2 style="color: #2b6cb0;">📩 New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <div style="padding: 10px; background-color: #f9f9f9; border-left: 4px solid #2b6cb0;">
        ${message.replace(/\n/g, "<br>")}
      </div>
      <hr style="margin-top: 20px; border: none; border-top: 1px solid #ccc;">
      <p style="font-size: 14px; color: #999;">University Website Contact Form</p>
    </div>
  `,
};


  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
