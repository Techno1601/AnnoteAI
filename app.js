const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, '/')));

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password'
  }
});

// Test email connection
transporter.verify((error, success) => {
  if (error) {
    console.log('Email configuration error:', error);
  } else {
    console.log('Email service is ready');
  }
});

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// Contact form submission
app.post('/api/contact', [
  // Validation
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
], async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, message } = req.body;

    // Email to AnnoteAI admin
    const adminMailOptions = {
      from: process.env.EMAIL_USER || 'noreply@annoteai.com',
      to: process.env.ADMIN_EMAIL || 'hello@annoteai.com',
      subject: `New contact form submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <p style="color: #999; font-size: 12px; margin-top: 20px;">Submitted on: ${new Date().toLocaleString()}</p>
      `
    };

    // Confirmation email to user
    const userMailOptions = {
      from: process.env.EMAIL_USER || 'noreply@annoteai.com',
      to: email,
      subject: 'We received your message - AnnoteAI',
      html: `
        <h2>Thank you for contacting AnnoteAI!</h2>
        <p>Hi ${name},</p>
        <p>We've received your project details and will review them within 24 hours. Our team will get back to you soon with a customized proposal and free pilot offer.</p>
        <p>In the meantime, here's what to expect:</p>
        <ul>
          <li>Quick scope review (24 hours)</li>
          <li>Free annotation of 100-200 sample images</li>
          <li>Quality assessment and feedback</li>
          <li>Project proposal with timeline and pricing</li>
        </ul>
        <p>Have questions? Reply to this email or visit our website at https://annoteai.com</p>
        <p>Best regards,<br>The AnnoteAI Team</p>
        <hr>
        <p style="color: #999; font-size: 12px;">© 2025 AnnoteAI · Gurugram, India</p>
      `
    };

    // Send both emails
    await transporter.sendMail(adminMailOptions);
    await transporter.sendMail(userMailOptions);

    res.json({
      success: true,
      message: 'Message sent successfully! We will get back to you within 24 hours.'
    });

  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({
      success: false,
      message: 'Error sending message. Please try again later.'
    });
  }
});

// Get services
app.get('/api/services', (req, res) => {
  const services = [
    {
      id: 1,
      name: 'Bounding box annotation',
      icon: 'ti-box-multiple',
      description: 'Precise rectangular labels for object detection tasks.',
      price: '$0.15 per image',
      features: ['Fast and consistent', 'COCO, YOLO formats', '48-hour turnaround']
    },
    {
      id: 2,
      name: 'Polygon & semantic segmentation',
      icon: 'ti-vector-triangle',
      description: 'Pixel-perfect outlines for complex shapes.',
      price: '$0.40 per image',
      features: ['Complex shapes', 'Autonomous driving ready', 'Medical imaging support']
    },
    {
      id: 3,
      name: 'Keypoint & landmark labeling',
      icon: 'ti-point',
      description: 'Precise skeleton and pose annotation.',
      price: '$0.25 per image',
      features: ['Body pose tracking', 'Facial landmarks', 'Custom schemas']
    },
    {
      id: 4,
      name: 'Image classification',
      icon: 'ti-tags',
      description: 'Tagging and categorization at scale.',
      price: '$0.08 per image',
      features: ['Multi-label support', 'Bulk processing', 'Fast turnaround']
    },
    {
      id: 5,
      name: 'Instance segmentation',
      icon: 'ti-players',
      description: 'Distinguish every unique object instance.',
      price: '$0.50 per image',
      features: ['Individual masks', 'Occlusion handling', 'COCO JSON']
    },
    {
      id: 6,
      name: 'Quality review & audit',
      icon: 'ti-eye-check',
      description: 'Review and fix existing annotation datasets.',
      price: 'Custom',
      features: ['Quality assessment', 'Error fixing', 'Detailed reports']
    }
  ];

  res.json(services);
});

// Get pricing information
app.get('/api/pricing', (req, res) => {
  const pricing = [
    {
      name: 'Pay per image',
      description: 'Most popular for single projects',
      options: {
        bounding_box: '$0.15–0.25',
        segmentation: '$0.35–0.50',
        classification: '$0.08–0.12'
      }
    },
    {
      name: 'Hourly rate',
      description: 'For ongoing projects',
      rate: '$20–30 per hour'
    },
    {
      name: 'Monthly retainer',
      description: 'Dedicated capacity',
      rate: '$3,000–8,000 per month'
    },
    {
      name: 'Free pilot',
      description: 'Test quality first',
      rate: '100–200 images free'
    }
  ];

  res.json(pricing);
});

// Get team information
app.get('/api/team', (req, res) => {
  const team = [
    { name: 'Raj Sharma', role: 'Lead Annotator & Founder', experience: '6+ years' },
    { name: 'Priya Verma', role: 'Senior Annotator', expertise: 'Specialized in segmentation' },
    { name: 'Amit Kumar', role: 'Quality Lead', expertise: 'Expert in QA & audits' },
    { name: 'Neha Singh', role: 'Annotator', expertise: 'Multi-domain expertise' },
    { name: 'Vikram Patel', role: 'Annotator', expertise: 'Keypoint & landmark specialist' },
    { name: 'Isha Malhotra', role: 'Annotator', expertise: 'Classification & tagging expert' }
  ];

  res.json(team);
});

// Submit project quote request
app.post('/api/quote-request', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('company').trim().notEmpty().withMessage('Company name is required'),
  body('project_description').trim().notEmpty().withMessage('Project description is required'),
  body('image_count').isNumeric().withMessage('Image count must be a number'),
  body('annotation_type').trim().notEmpty().withMessage('Annotation type is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, company, project_description, image_count, annotation_type, timeline } = req.body;

    const mailOptions = {
      from: process.env.EMAIL_USER || 'noreply@annoteai.com',
      to: process.env.ADMIN_EMAIL || 'hello@annoteai.com',
      subject: `Quote Request from ${company}`,
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Contact:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Annotation Type:</strong> ${annotation_type}</p>
        <p><strong>Image Count:</strong> ${image_count}</p>
        <p><strong>Timeline:</strong> ${timeline || 'Not specified'}</p>
        <p><strong>Project Description:</strong></p>
        <p>${project_description.replace(/\n/g, '<br>')}</p>
        <p style="color: #999; font-size: 12px; margin-top: 20px;">Submitted on: ${new Date().toLocaleString()}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: 'Quote request submitted successfully!'
    });

  } catch (error) {
    console.error('Error processing quote request:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing quote request.'
    });
  }
});

// 404 handler - serve homepage for unknown routes
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'An error occurred on the server'
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✓ AnnoteAI server running on http://localhost:${PORT}`);
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`✓ Email service: ${process.env.EMAIL_USER ? 'Configured' : 'Not configured (configure in .env)'}`);
});

module.exports = app;
