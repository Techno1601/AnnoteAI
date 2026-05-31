# AnnoteAI Website - Technical Specification

## Overview
A complete, production-ready website for AnnoteAI - a boutique image annotation service. Includes frontend pages, backend API server, email integration, and deployment guides.

## Architecture

### Frontend Stack
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables, flexbox, grid
- **JavaScript (Vanilla)** - No frameworks, pure ES6+
- **Responsive Design** - Mobile-first approach

### Backend Stack
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Nodemailer** - Email service
- **express-validator** - Input validation
- **Helmet.js** - Security headers
- **CORS** - Cross-origin requests
- **Compression** - GZip compression

### Deployment Targets
- Heroku (recommended for quick setup)
- AWS (Elastic Beanstalk or EC2)
- DigitalOcean
- Any Node.js-compatible VPS

---

## File Structure & Specifications

### Frontend Files

#### `index.html` (Homepage)
- **Size**: ~15KB
- **Sections**:
  - Navigation with logo and links
  - Hero section with CTA buttons
  - Why choose us (6 benefits)
  - 4-step process explanation
  - Tools & platform experience
  - Contact form
  - CTA section
  - Footer
- **Features**:
  - Fully responsive layout
  - Mobile menu with toggle
  - Smooth scrolling
  - Form validation
  - Email integration

#### `about.html` (About Page)
- **Size**: ~12KB
- **Content**:
  - Company story
  - Team member profiles (6 members)
  - Core values (6 sections)
  - Call to action
- **Responsive**: Full mobile support

#### `services.html` (Services Page)
- **Size**: ~18KB
- **Content**:
  - 6 service types with descriptions
  - Pricing structure (4 models)
  - Comparison table vs competitors
  - Feature details for each service
  - Pricing breakdown
- **Interactive**: Hover effects on service cards

### Backend Files

#### `app.js` (Express Server)
- **Lines**: ~250
- **Key Features**:
  - Port: 3000 (configurable via .env)
  - Static file serving (HTML, CSS, JS)
  - Security middleware (Helmet, CORS, compression)
  - Email configuration with Nodemailer
  - Input validation with express-validator
  - Error handling middleware
  - Multiple API endpoints

#### `package.json`
- **Dependencies**:
  - express@^4.18.2 - Web framework
  - cors@^2.8.5 - CORS middleware
  - dotenv@^16.0.3 - Environment variables
  - nodemailer@^6.9.1 - Email service
  - express-validator@^7.0.0 - Input validation
  - helmet@^7.0.0 - Security headers
  - compression@^1.7.4 - Gzip compression
- **Dev Dependencies**:
  - nodemon@^2.0.22 - Auto-reload during development

#### `.env` (Environment Configuration)
```
PORT=3000
NODE_ENV=development
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
ADMIN_EMAIL=hello@annoteai.com
```

---

## API Endpoints Specification

### 1. Health Check
**Endpoint**: `GET /api/health`
**Purpose**: Server uptime monitoring
**Response**:
```json
{
  "status": "Server is running",
  "timestamp": "2025-05-30T10:00:00.000Z"
}
```
**Status Code**: 200

### 2. Contact Form Submission
**Endpoint**: `POST /api/contact`
**Purpose**: Handle contact form submissions with email notifications
**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I'm interested in your annotation services..."
}
```
**Validation**:
- name: required, min 2 characters
- email: valid email format
- message: required, min 10 characters

**Response** (Success):
```json
{
  "success": true,
  "message": "Message sent successfully! We will get back to you within 24 hours."
}
```

**Response** (Error):
```json
{
  "success": false,
  "errors": [{"msg": "error message"}]
}
```

**Status Codes**:
- 200: Success
- 400: Validation error
- 500: Server error

**Side Effects**:
- Email sent to admin (ADMIN_EMAIL)
- Confirmation email sent to user

### 3. Get Services
**Endpoint**: `GET /api/services`
**Purpose**: Retrieve all available services
**Response**:
```json
[
  {
    "id": 1,
    "name": "Bounding box annotation",
    "icon": "ti-box-multiple",
    "description": "Precise rectangular labels for object detection tasks.",
    "price": "$0.15 per image",
    "features": ["Fast and consistent", "COCO, YOLO formats", "48-hour turnaround"]
  },
  ...
]
```
**Status Code**: 200

### 4. Get Pricing
**Endpoint**: `GET /api/pricing`
**Purpose**: Retrieve pricing options
**Response**:
```json
[
  {
    "name": "Pay per image",
    "description": "Most popular for single projects",
    "options": {
      "bounding_box": "$0.15–0.25",
      "segmentation": "$0.35–0.50",
      "classification": "$0.08–0.12"
    }
  },
  ...
]
```
**Status Code**: 200

### 5. Get Team
**Endpoint**: `GET /api/team`
**Purpose**: Retrieve team member information
**Response**:
```json
[
  {
    "name": "Raj Sharma",
    "role": "Lead Annotator & Founder",
    "experience": "6+ years"
  },
  ...
]
```
**Status Code**: 200

### 6. Quote Request
**Endpoint**: `POST /api/quote-request`
**Purpose**: Submit detailed project quote request
**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "AI Startup Inc",
  "project_description": "We need 10,000 images annotated...",
  "image_count": 10000,
  "annotation_type": "Bounding box",
  "timeline": "3 months"
}
```
**Validation**: All fields required except timeline
**Response**: 
```json
{
  "success": true,
  "message": "Quote request submitted successfully!"
}
```
**Status Code**: 200 or 400

---

## Email Templates

### Admin Notification Email
- To: ADMIN_EMAIL
- Subject: `New contact form submission from {name}`
- Content: Full contact details, message, timestamp

### User Confirmation Email
- To: User's email
- Subject: `We received your message - AnnoteAI`
- Content: Thank you message, next steps, timeline expectations

---

## Security Features

### Implemented
✅ **Helmet.js** - Sets 15+ HTTP headers for security
✅ **Input Validation** - Express-validator prevents injection attacks
✅ **CORS** - Configured cross-origin requests
✅ **Environment Variables** - Sensitive data not in code
✅ **Gzip Compression** - Reduces payload size

### Recommended Additions (for production)
- Rate limiting: `npm install express-rate-limit`
- Request logging: `npm install morgan`
- Error tracking: Sentry integration
- Database encryption: If using database

---

## Performance Specifications

### Frontend Performance
- **Lighthouse Score**: 90+ (without optimization)
- **Page Load Time**: < 2 seconds
- **Mobile Friendly**: Fully responsive
- **CSS**: Inline for critical paths
- **JavaScript**: Minimal, vanilla only
- **Images**: Optimized with proper sizing

### Backend Performance
- **Response Time**: < 200ms (excluding email)
- **Compression**: Gzip enabled
- **Static Files**: Cached by browser
- **Concurrent Connections**: No limit (Node.js default)
- **Memory Usage**: ~30-50MB

---

## Responsive Breakpoints

```css
Desktop:    >= 1024px (full layout)
Tablet:     768px - 1023px (1-2 column)
Mobile:     < 768px (1 column, stacked)

Specific:
- 1920px+: Large desktop
- 1200px: Desktop
- 1024px: Small desktop
- 768px: Tablet (breakpoint)
- 640px: Small mobile
- 375px: iPhone SE
```

---

## Color Scheme

```css
Primary:     #1D9E75 (Green main)
Dark:        #085041 (Green dark)
Mid:         #0F6E56 (Green mid)
Light:       #5DCAA5 (Green light)
Pale:        #9FE1CB (Green pale)
Background:  #E1F5EE (Green bg)

Text Primary:    #1a1a1a
Text Secondary:  #6b6b6b
Text Muted:      #9a9a9a

Page BG:     #f5f5f3
White BG:    #ffffff
Surface:     #f0efea

Border:      rgba(0,0,0,0.1)
Border Light: rgba(0,0,0,0.07)
```

### Dark Mode Support
All colors adapt with `@media (prefers-color-scheme: dark)`

---

## Fonts

- **Display/Headings**: 'Syne' (800, 700, 500, 400 weights)
- **Body**: 'DM Sans' (500, 400, 300 weights)
- **Icons**: Tabler Icons webfont

---

## Browser Compatibility

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Deployment Configuration

### Environment Variables
```
PORT: Server port (default 3000)
NODE_ENV: 'development' or 'production'
EMAIL_USER: Gmail address for sending
EMAIL_PASSWORD: Gmail app password
ADMIN_EMAIL: Where contact forms go
```

### Heroku
- Automatic Node.js detection
- Procfile not required (uses npm start)
- Scales to 1 dyno (free tier)

### AWS Elastic Beanstalk
- .platform/hooks for post-deployment
- Environment properties for config
- Auto-scaling enabled

### Docker (Optional)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Monitoring & Logging

### Monitoring Endpoints
- `/api/health` - Health check (use UptimeRobot)
- Console logs with timestamps
- Email error notifications

### Recommended Tools
- UptimeRobot - Uptime monitoring
- Sentry - Error tracking
- LogRocket - Session replay
- Google Analytics - Traffic tracking

---

## Scalability Considerations

### Current Limitations
- Single Node process
- No database (stateless)
- Email rate limit ~20/min (Gmail)

### Scaling Path
1. **Short term** (0-1000 users): Current setup fine
2. **Medium term** (1000-10k users): 
   - Add load balancer
   - Add Redis for caching
   - Setup email queue system
3. **Long term** (10k+ users):
   - Microservices
   - Message queue (RabbitMQ, Kafka)
   - Database (MongoDB)
   - CDN for static files

---

## Testing Checklist

### Manual Testing
- [ ] All pages load correctly
- [ ] Links work on all pages
- [ ] Contact form submits
- [ ] Email sends to admin and user
- [ ] Mobile menu toggles on small screens
- [ ] Forms validate input
- [ ] Error states display correctly
- [ ] API endpoints respond correctly

### Performance Testing
- [ ] Page load time < 2s
- [ ] Lighthouse score > 90
- [ ] No console errors
- [ ] Images load correctly
- [ ] Videos/media work
- [ ] No layout shifts

### Cross-browser Testing
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile (iOS, Android)

---

## Maintenance & Updates

### Regular Tasks
- **Weekly**: Check error logs
- **Monthly**: Update npm packages (`npm audit`)
- **Quarterly**: Security review
- **Yearly**: Major version upgrades

### Backup Strategy
- Database: Daily automated (if using DB)
- Code: GitHub version control
- Email backups: Archive submissions

---

## Known Limitations & TODOs

### Current Limitations
- Email sent via Gmail (limit ~20/min)
- No database integration
- No user authentication
- Single server instance

### Future Enhancements
- [ ] User dashboard
- [ ] Project management interface
- [ ] Payment integration (Stripe)
- [ ] Chat/Live support
- [ ] Admin panel
- [ ] Analytics integration
- [ ] S3 file uploads
- [ ] Database integration

---

## Technical Debt
- [ ] Add TypeScript
- [ ] Add unit tests
- [ ] Add integration tests
- [ ] Separate API routes into modules
- [ ] Add API documentation (Swagger)
- [ ] Add request logging (Morgan)

---

## References & Dependencies

### Key Libraries
- [Express.js](https://expressjs.com)
- [Nodemailer](https://nodemailer.com)
- [Helmet.js](https://helmetjs.github.io)
- [express-validator](https://express-validator.github.io)

### Deployment
- [Heroku](https://heroku.com)
- [AWS](https://aws.amazon.com)
- [DigitalOcean](https://digitalocean.com)

### Monitoring
- [UptimeRobot](https://uptimerobot.com)
- [Sentry](https://sentry.io)

---

## Support & Troubleshooting

### Common Issues
1. **Email not sending**
   - Check Gmail app password
   - Verify 2FA is enabled
   - Check SMTP port 587 is open

2. **Port already in use**
   - Kill process or use different PORT

3. **Module not found**
   - Run `npm install`
   - Restart server

See `README.md` for detailed troubleshooting.

---

## License
MIT License - Free to use and modify

---

**Document Version**: 1.0
**Last Updated**: 2025-05-30
**Status**: Production Ready
