const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs').promises;
const path = require('path');

// Ensure uploads directory exists
const ensureDirectoryExists = async (directoryPath) => {
  try {
    await fs.access(directoryPath);
  } catch (error) {
    await fs.mkdir(directoryPath, { recursive: true });
  }
};

// Generate Hall Ticket PDF
const generateHallTicket = async (hallTicket, student, exam) => {
  // Create a new PDF document
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
  
  // Get fonts
  const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  const { width, height } = page.getSize();
  const margin = 50;
  
  // Add content to the page
  // Title
  page.drawText('EXAMINATION HALL TICKET', {
    x: 180,
    y: height - 100,
    size: 18,
    font: helveticaBold,
    color: rgb(0, 0, 0)
  });
  
  // Institution Name
  page.drawText('Your Educational Institution Name', {
    x: 170,
    y: height - 130,
    size: 16,
    font: helveticaFont,
    color: rgb(0, 0, 0)
  });
  
  // Line separator
  page.drawLine({
    start: { x: margin, y: height - 150 },
    end: { x: width - margin, y: height - 150 },
    thickness: 1,
    color: rgb(0, 0, 0)
  });
  
  // Student Details
  page.drawText('Hall Ticket Number: ' + hallTicket.ticketNumber, {
    x: margin,
    y: height - 200,
    size: 12,
    font: helveticaBold
  });
  
  page.drawText('Student ID: ' + student.studentId, {
    x: margin,
    y: height - 230,
    size: 12,
    font: helveticaFont
  });
  
  page.drawText('Name: ' + student.fullName, {
    x: margin,
    y: height - 260,
    size: 12,
    font: helveticaFont
  });
  
  page.drawText('Department: ' + (student.department || 'N/A'), {
    x: margin,
    y: height - 290,
    size: 12,
    font: helveticaFont
  });
  
  // Exam Details
  page.drawText('Examination Details', {
    x: margin,
    y: height - 350,
    size: 14,
    font: helveticaBold
  });
  
  page.drawText('Examination Title: ' + exam.title, {
    x: margin,
    y: height - 380,
    size: 12,
    font: helveticaFont
  });
  
  const examDate = new Date(exam.examDate).toLocaleDateString();
  page.drawText('Date: ' + examDate, {
    x: margin,
    y: height - 410,
    size: 12,
    font: helveticaFont
  });
  
  page.drawText('Duration: ' + exam.duration + ' minutes', {
    x: margin,
    y: height - 440,
    size: 12,
    font: helveticaFont
  });
  
  page.drawText('Venue: ' + exam.venue, {
    x: margin,
    y: height - 470,
    size: 12,
    font: helveticaFont
  });
  
  // Instructions
  page.drawText('Instructions:', {
    x: margin,
    y: height - 530,
    size: 14,
    font: helveticaBold
  });
  
  const instructions = [
    '1. Please bring this hall ticket and a valid photo ID to the examination center.',
    '2. Arrive at least 30 minutes before the scheduled examination time.',
    '3. Electronic devices are not allowed in the examination hall.',
    '4. Follow all instructions given by examination supervisors.',
    '5. This hall ticket must be presented for verification.'
  ];
  
  instructions.forEach((instruction, index) => {
    page.drawText(instruction, {
      x: margin,
      y: height - 560 - (index * 30),
      size: 10,
      font: helveticaFont
    });
  });
  
  // Footer
  page.drawText('This is an electronically generated hall ticket. No signature is required.', {
    x: 120,
    y: 100,
    size: 10,
    font: helveticaFont
  });
  
  const generatedDate = new Date().toLocaleDateString();
  page.drawText('Generated on: ' + generatedDate, {
    x: 220,
    y: 80,
    size: 10,
    font: helveticaFont
  });
  
  // Save PDF
  const pdfBytes = await pdfDoc.save();
  
  // Ensure directory exists
  const uploadsDir = path.join(__dirname, '../uploads/hall-tickets');
  await ensureDirectoryExists(uploadsDir);
  
  // Save file
  const fileName = `hall-ticket-${student.studentId}-${hallTicket._id}.pdf`;
  const filePath = path.join(uploadsDir, fileName);
  await fs.writeFile(filePath, pdfBytes);
  
  // Return relative path
  return `/uploads/hall-tickets/${fileName}`;
};

module.exports = {
  generateHallTicket,
  ensureDirectoryExists
};
