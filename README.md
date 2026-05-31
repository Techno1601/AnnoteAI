# AnnoteAI Website

A complete, production-ready website for AnnoteAI - a boutique image annotation service for AI startups.

## Features

✅ **Fully Responsive** - Works on desktop, tablet, and mobile devices
✅ **Multiple Pages** - Home, Services, About pages with full information
✅ **Contact Form** - Working backend with email notifications
✅ **Modern Design** - Clean, professional UI with smooth animations
✅ **Node.js Backend** - Express server with API endpoints
✅ **Email Integration** - Automated emails using Nodemailer
✅ **SEO Ready** - Proper meta tags and structured content
✅ **Production Ready** - Error handling, validation, security headers

## Project Structure

```
AnnoteAI/
├── index.html          # Homepage
├── about.html          # About page
├── services.html       # Services page
├── app.js              # Node.js/Express backend
├── package.json        # Dependencies
├── .env                # Environment variables
└── README.md           # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- Gmail account (for email notifications)

### Local Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Email (Gmail)**
   - Go to https://myaccount.google.com
   - Enable 2-Step Verification
   - Generate App Password: https://myaccount.google.com/apppasswords
   - Copy the 16-character password

3. **Update .env file**
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   ADMIN_EMAIL=hello@annoteai.com
   ```

4. **Start the Server**
   ```bash
   # Development (with auto-reload)
   npm run dev

   # Production
   npm start
   ```

5. **Open in Browser**
   ```
   http://localhost:3000
   ```

## API Endpoints

### GET /api/health
Health check endpoint
```
Response: { status: 'Server is running', timestamp: '...' }
```

### POST /api/contact
Submit contact form
```
Body: {
  name: "string",
  email: "email@example.com",
  message: "string"
}

Response: { success: true, message: "Message sent successfully!" }
```

### GET /api/services
Get all services
```
Response: Array of service objects
```

### GET /api/pricing
Get pricing information
```
Response: Array of pricing options
```

### GET /api/team
Get team information
```
Response: Array of team members
```

### POST /api/quote-request
Submit a quote request
```
Body: {
  name: "string",
  email: "email@example.com",
  company: "string",
  project_description: "string",
  image_count: number,
  annotation_type: "string",
  timeline: "string (optional)"
}

Response: { success: true, message: "Quote request submitted successfully!" }
```

## Deployment

### Deploy to Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku**
   ```bash
   heroku login
   ```

3. **Create Heroku App**
   ```bash
   heroku create annoteai-website
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set EMAIL_USER=your-email@gmail.com
   heroku config:set EMAIL_PASSWORD=your-app-password
   heroku config:set ADMIN_EMAIL=hello@annoteai.com
   heroku config:set NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

### Deploy to AWS, DigitalOcean, or Other Platforms

The app is a standard Express.js application and can be deployed to:
- AWS Elastic Beanstalk
- DigitalOcean App Platform
- Railway
- Render
- Vercel (with serverless function)
- Any VPS with Node.js installed

## Customization

### Update Company Information

1. **Edit HTML files** - Replace placeholder text in:
   - `index.html` - Homepage content
   - `about.html` - About page content
   - `services.html` - Services details and pricing

2. **Update Email** - Change email addresses in:
   - `app.js` - Email configuration
   - `.env` - Admin email address
   - HTML contact links - Email addresses in links

3. **Color Scheme** - Customize colors in CSS:
   ```css
   :root {
     --green-main: #1D9E75;      /* Primary color */
     --green-dark: #085041;
     --green-mid: #0F6E56;
     /* ... other colors ... */
   }
   ```

4. **Team Information** - Update in:
   - `about.html` - Team member cards
   - `app.js` - `/api/team` endpoint

## Security Features

✅ Helmet.js - Security headers
✅ Input Validation - Express-validator
✅ CORS Protection - Configurable origins
✅ Compression - Gzip compression
✅ Environment Variables - Sensitive data protection
✅ Rate Limiting - (Can be added with express-rate-limit)

## Performance Optimization

✅ Gzip compression enabled
✅ Static file serving optimized
✅ Responsive images and CSS
✅ Lazy loading support
✅ Minified assets ready

## Monitoring & Logging

Add monitoring (optional):
```bash
npm install morgan  # Request logging
npm install sentry  # Error tracking
```

## Support & Maintenance

### Common Issues

**Email not working?**
- Check `.env` file has correct credentials
- Verify Gmail App Password is 16 characters
- Check SMTP connection: `transporter.verify()`

**Port already in use?**
- Change PORT in `.env`
- Or kill process: `lsof -i :3000` then `kill -9 PID`

**CORS errors?**
- Check `cors()` middleware configuration
- Update CORS_ORIGIN in production

## Future Enhancements

- [ ] User authentication & dashboard
- [ ] Project management interface
- [ ] Payment integration (Stripe)
- [ ] Admin panel
- [ ] File upload handler
- [ ] Chat/Live support
- [ ] Analytics integration

## License

MIT License - Feel free to use and modify

## Contact

**AnnoteAI**
📧 hello@annoteai.com
📍 Gurugram, India
🌐 https://annoteai.com

---

**Happy Labeling! 🚀**
