# AnnoteAI Website - Go Live Checklist (2-3 Days)

## 📋 Pre-Launch Checklist

Complete this checklist before deploying your website to production.

---

## Day 1: Setup & Testing (4-6 hours)

### Morning: Installation & Configuration
- [ ] Clone/download all files to your workspace
- [ ] Run `npm install` to install dependencies
- [ ] Copy `.env` template and customize:
  - [ ] Add Gmail email address
  - [ ] Add Gmail app password (16 chars from https://myaccount.google.com/apppasswords)
  - [ ] Set ADMIN_EMAIL to your email
  - [ ] Set NODE_ENV to 'development'
- [ ] Test locally: `npm start`
- [ ] Verify server starts on http://localhost:3000

### Afternoon: Functional Testing
- [ ] Test homepage loads (all sections visible)
- [ ] Test Services page opens from nav
- [ ] Test About page opens from nav
- [ ] Check all links work (internal & external)
- [ ] Test contact form:
  - [ ] Form validation works (try empty fields)
  - [ ] Fill form completely
  - [ ] Submit form
  - [ ] Check email received in your inbox
  - [ ] Check confirmation email sent to form submitter

### Evening: Responsive Testing
- [ ] Test on desktop (Chrome, Firefox, Safari)
- [ ] Test on tablet (iPad or tablet-sized window)
- [ ] Test on mobile (iPhone, Android, or mobile-sized window)
- [ ] Check mobile menu opens/closes
- [ ] Verify all text is readable
- [ ] Check images are properly displayed
- [ ] Test touch interactions on mobile

---

## Day 2: Customization & Branding (3-4 hours)

### Update Company Information
- [ ] Replace `hello@annoteai.com` with your real email (search & replace)
- [ ] Update company details in footer (all pages)
- [ ] Update social media links (LinkedIn, if applicable)
- [ ] Update team member names and roles in `about.html`
- [ ] Update company address/location info

### Content Customization
- [ ] Review and update services descriptions
- [ ] Verify pricing is accurate
- [ ] Check team member info is correct
- [ ] Update company story/background in About page
- [ ] Verify all dates are 2025 or current year

### Visual & Branding (Optional)
- [ ] Review color scheme (edit `:root` in HTML if needed)
- [ ] Check logo/brand consistency
- [ ] Verify font styling looks good
- [ ] Ensure all sections match your brand

### Quality Assurance
- [ ] Proofread all text for typos
- [ ] Check all headings are capitalized properly
- [ ] Verify phone numbers/emails are correct
- [ ] Check for broken links
- [ ] Test all buttons have correct URLs

---

## Day 3: Deployment (2-3 hours)

### Choose Hosting Platform

#### Option A: Heroku (Recommended - Easiest)
- [ ] Create Heroku account at https://heroku.com
- [ ] Install Heroku CLI
- [ ] Login: `heroku login`
- [ ] Create app: `heroku create annoteai-website`
- [ ] Set environment variables:
  ```bash
  heroku config:set EMAIL_USER=your-email@gmail.com
  heroku config:set EMAIL_PASSWORD=your-16-char-app-password
  heroku config:set ADMIN_EMAIL=your-email@gmail.com
  heroku config:set NODE_ENV=production
  ```
- [ ] Deploy: `git push heroku main`
- [ ] View logs: `heroku logs --tail`
- [ ] Open app: `heroku open`

#### Option B: DigitalOcean
- [ ] Create DigitalOcean account
- [ ] Create Ubuntu 22.04 droplet ($5/month)
- [ ] Follow DEPLOYMENT.md for setup
- [ ] Allow 10-15 minutes for full setup

#### Option C: AWS
- [ ] Create AWS account
- [ ] Use Elastic Beanstalk
- [ ] Follow DEPLOYMENT.md for configuration
- [ ] Deploy application
- [ ] Note: Takes 10-20 minutes to initialize

### Domain Setup
- [ ] Purchase domain (if not already owned)
- [ ] Update DNS records to point to hosting provider
  - [ ] Heroku: Add CNAME record
  - [ ] DigitalOcean: Add A record (IP)
  - [ ] AWS: Add CNAME record
- [ ] Wait for DNS propagation (5 minutes to 24 hours)
- [ ] Test domain resolves correctly

### SSL/HTTPS
- [ ] Verify HTTPS works on your domain
- [ ] Heroku: Automatic SSL included
- [ ] DigitalOcean/AWS: Use Let's Encrypt (included in setup)
- [ ] Test https://your-domain.com loads

### Post-Deployment Testing
- [ ] Visit https://your-domain.com
- [ ] Test all pages load correctly
- [ ] Test contact form with HTTPS
- [ ] Verify API endpoints work:
  - [ ] https://your-domain.com/api/health
  - [ ] https://your-domain.com/api/services
- [ ] Check email sends correctly from production

---

## Final Checks (Before Going Live)

### Performance & Security
- [ ] Run Google PageSpeed Insights
- [ ] Check SSL certificate is valid
- [ ] Verify CORS is working
- [ ] Test form validation
- [ ] Confirm no console errors
- [ ] Check all images load correctly

### Monitoring Setup
- [ ] Sign up for UptimeRobot
- [ ] Add monitoring URL: `https://your-domain.com/api/health`
- [ ] Set check interval: 5 minutes
- [ ] Enable email alerts

### Analytics (Optional but Recommended)
- [ ] Add Google Analytics code (if desired)
- [ ] Setup Google Search Console
- [ ] Add to Google My Business

### Backup & Documentation
- [ ] Save .env file securely (not in Git)
- [ ] Document your deployment steps
- [ ] Save admin credentials securely
- [ ] Create backup of your content

---

## Launch Day Preparation

### 24 Hours Before Launch
- [ ] Verify production email is working
- [ ] Test contact form on live site
- [ ] Do final spell check
- [ ] Confirm domain is resolving
- [ ] Check SSL certificate expiration

### Launch Hour
- [ ] Take screenshot of live website
- [ ] Test on multiple devices
- [ ] Verify all pages load
- [ ] Send test contact form
- [ ] Confirm admin email received

### After Launch
- [ ] Share website on social media
- [ ] Send announcement email to contacts
- [ ] Add to Google Search Console
- [ ] Monitor error logs for issues
- [ ] Respond to any early inquiries quickly

---

## Ongoing Maintenance Checklist

### Weekly
- [ ] Check error logs
- [ ] Verify emails are sending
- [ ] Test contact form works
- [ ] Check uptime status

### Monthly
- [ ] Update npm packages: `npm update`
- [ ] Check security vulnerabilities: `npm audit`
- [ ] Review contact inquiries
- [ ] Backup data/emails

### Quarterly
- [ ] Review analytics
- [ ] Check Google PageSpeed
- [ ] Security update review
- [ ] Performance optimization review

### Yearly
- [ ] Update Node.js version if needed
- [ ] Review and update content
- [ ] Renew SSL certificate (automatic with Let's Encrypt)
- [ ] Annual security audit

---

## Common Issues During Launch

| Issue | Solution |
|-------|----------|
| Domain not resolving | DNS takes time to propagate (up to 24 hrs). Check DNS records are correct. |
| Email not sending | Verify SMTP credentials. Check firewall allows port 587. |
| Site very slow | Check server CPU/memory usage. May need more resources. |
| Form returns errors | Check .env variables are set correctly in production. |
| CORS errors | Verify CORS middleware is active. Check browser console for details. |
| SSL certificate errors | Renew certificate or check expiration date. |

---

## Quick Reference: Important URLs & Credentials

**Save this information securely:**

```
Domain: ___________________________
Hosting URL: ___________________________
Admin Email: ___________________________
Admin Password (if applicable): ___________________________
Database URL (if applicable): ___________________________
API Key (if applicable): ___________________________
```

---

## Success Criteria ✓

Your website is ready to go live when:

✅ All pages load correctly (desktop, tablet, mobile)
✅ Contact form submits successfully
✅ Emails send to both admin and user
✅ All links work correctly
✅ SSL certificate is valid (HTTPS)
✅ API endpoints respond correctly
✅ No console errors
✅ Domain resolves to your website
✅ Monitoring is set up
✅ You've tested on real devices

---

## Next Steps After Launch

1. **Announce**: Share on social media, email list, relevant platforms
2. **Promote**: Add to company listings, industry directories
3. **Monitor**: Watch uptime, response times, error logs
4. **Engage**: Respond to inquiries quickly and professionally
5. **Iterate**: Gather feedback and improve over time
6. **Optimize**: Update content based on analytics and feedback

---

## Support Resources

If you encounter any issues:

1. **Check logs**: `npm start` shows real-time logs (locally)
2. **Read guides**: See DEPLOYMENT.md for specific hosting issues
3. **Review code**: Check app.js for API implementation
4. **Test locally**: Reproduce issues locally first
5. **Ask for help**: Include error messages and steps to reproduce

---

## Celebration 🎉

Congratulations on launching AnnoteAI! You now have:
- ✅ Professional website
- ✅ Multiple pages with full information
- ✅ Working contact form with email integration
- ✅ API backend
- ✅ Mobile-responsive design
- ✅ Production-ready deployment

**Now go sell annotation services! 🚀**

---

**Timeline Summary:**
- **Day 1**: Setup & test (4-6 hours)
- **Day 2**: Customize & QA (3-4 hours)
- **Day 3**: Deploy & launch (2-3 hours)
- **Total**: 9-13 hours of work

You're on track for launch in 2-3 days! 💪
