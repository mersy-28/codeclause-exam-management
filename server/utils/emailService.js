const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

// Configure nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async (to, subject, html) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      html
    };
    
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

// Send registration approval email
const sendRegistrationApproval = async (student, exam) => {
  const subject = `Examination Registration Approved: ${exam.title}`;
  const html = `
    <h1>Examination Registration Approved</h1>
    <p>Dear ${student.fullName},</p>
    <p>Your registration for the examination "${exam.title}" has been approved.</p>
    <p>Examination Details:</p>
    <ul>
      <li><strong>Date:</strong> ${new Date(exam.examDate).toLocaleDateString()}</li>
      <li><strong>Duration:</strong> ${exam.duration} minutes</li>
      <li><strong>Venue:</strong> ${exam.venue}</li>
    </ul>
    <p>You can now download your hall ticket by logging into your account.</p>
    <p>Best regards,<br>Examination Management System</p>
  `;
  
  return await sendEmail(student.email, subject, html);
};

module.exports = {
  sendEmail,
  sendRegistrationApproval
};
