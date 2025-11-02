const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Contact form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate input
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Create transporter (configure with your email service)
    // For production, use environment variables
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Email content
    const mailOptions = {
      from: email,
      to: process.env.CONTACT_EMAIL || 'professor@iitd.ac.in',
      subject: `Portfolio Contact: ${subject}`,
      text: `
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        
        Message:
        ${message}
      `,
      replyTo: email
    };

    // Send email (comment out if email not configured)
    // await transporter.sendMail(mailOptions);

    res.json({ 
      message: 'Thank you for your message. I will get back to you soon!',
      success: true
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ 
      message: 'Error sending message. Please try again later.',
      success: false
    });
  }
});

module.exports = router;

