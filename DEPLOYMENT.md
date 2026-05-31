# AnnoteAI Website - Deployment Guide

This guide covers deploying the AnnoteAI website to various platforms.

## Table of Contents
1. [Local Development](#local-development)
2. [Heroku Deployment](#heroku-deployment)
3. [AWS Deployment](#aws-deployment)
4. [DigitalOcean Deployment](#digitalocean-deployment)
5. [Netlify/Vercel](#netlifyvercel)
6. [Custom VPS](#custom-vps)
7. [Domain Configuration](#domain-configuration)
8. [SSL/HTTPS](#sslhttps)
9. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Local Development

### Quick Start
```bash
# 1. Install dependencies
npm install

# 2. Configure .env file
# Edit .env and add your Gmail credentials

# 3. Start development server
npm run dev
# or
npm start
```

Server will be available at `http://localhost:3000`

---

## Heroku Deployment

### Step 1: Create Heroku Account
- Sign up at https://www.heroku.com

### Step 2: Install Heroku CLI
```bash
# Windows
choco install heroku-cli

# macOS
brew tap heroku/brew && brew install heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### Step 3: Login to Heroku
```bash
heroku login
```

### Step 4: Create Heroku App
```bash
heroku create annoteai-website
# or with custom name
heroku create your-custom-name
```

### Step 5: Set Environment Variables
```bash
heroku config:set EMAIL_USER=your-email@gmail.com
heroku config:set EMAIL_PASSWORD=your-app-password
heroku config:set ADMIN_EMAIL=hello@annoteai.com
heroku config:set NODE_ENV=production
```

### Step 6: Deploy Code
```bash
# Deploy from current branch
git push heroku main

# Or if using master branch
git push heroku master
```

### Step 7: View Logs
```bash
heroku logs --tail
```

### Step 8: Open Website
```bash
heroku open
```

### Custom Domain on Heroku
```bash
heroku domains:add www.annoteai.com
heroku domains:add annoteai.com
```

Then update your DNS records at your domain registrar to point to Heroku.

---

## AWS Deployment

### Option A: Elastic Beanstalk (Easiest)

#### Step 1: Install EB CLI
```bash
pip install awsebcli --upgrade --user
```

#### Step 2: Initialize EB Environment
```bash
eb init -p node.js-18 annoteai-website --region us-east-1
```

#### Step 3: Create Environment
```bash
eb create annoteai-env
```

#### Step 4: Set Environment Variables
```bash
eb setenv EMAIL_USER=your-email@gmail.com EMAIL_PASSWORD=your-app-password ADMIN_EMAIL=hello@annoteai.com NODE_ENV=production
```

#### Step 5: Deploy
```bash
eb deploy
```

#### Step 6: Open Website
```bash
eb open
```

### Option B: EC2 (More Control)

#### Step 1: Launch EC2 Instance
- AMI: Ubuntu 22.04 LTS
- Instance type: t2.micro (free tier eligible)
- Security Group: Allow HTTP (80), HTTPS (443), SSH (22)

#### Step 2: Connect to Instance
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

#### Step 3: Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Step 4: Clone Repository
```bash
git clone https://github.com/your-username/annoteai-website.git
cd annoteai-website
npm install
```

#### Step 5: Configure .env
```bash
nano .env
# Add your configuration
```

#### Step 6: Start with PM2
```bash
sudo npm install -g pm2
pm2 start app.js --name "annoteai"
pm2 startup
pm2 save
```

#### Step 7: Setup Nginx Reverse Proxy
```bash
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/default
```

Add configuration:
```nginx
server {
    listen 80;
    server_name annoteai.com www.annoteai.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo systemctl restart nginx
```

---

## DigitalOcean Deployment

### Step 1: Create Droplet
- Choose: Ubuntu 22.04 x64
- Size: Basic ($5/month)
- Region: Closest to your users

### Step 2: SSH into Droplet
```bash
ssh root@your-droplet-ip
```

### Step 3: Update System
```bash
apt update && apt upgrade -y
```

### Step 4: Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs
```

### Step 5: Clone and Setup
```bash
cd /var/www
git clone https://github.com/your-username/annoteai-website.git
cd annoteai-website
npm install
```

### Step 6: Configure Environment
```bash
nano .env
# Add configuration
```

### Step 7: Install PM2
```bash
npm install -g pm2
pm2 start app.js --name "annoteai"
pm2 startup
pm2 save
```

### Step 8: Setup Nginx
```bash
apt install -y nginx
```

Create `/etc/nginx/sites-available/annoteai`:
```nginx
server {
    listen 80;
    server_name annoteai.com www.annoteai.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
ln -s /etc/nginx/sites-available/annoteai /etc/nginx/sites-enabled/
systemctl reload nginx
```

### Step 9: Enable HTTPS (Let's Encrypt)
```bash
apt install certbot python3-certbot-nginx
certbot --nginx -d annoteai.com -d www.annoteai.com
```

---

## Netlify/Vercel

### Note: These platforms work best with static sites or serverless functions
### For full backend functionality, use Heroku, AWS, or DigitalOcean instead

If you want to deploy the frontend only (without backend):
1. Build: `npm run build` (if applicable)
2. Connect to Netlify/Vercel via GitHub
3. Set build command: `npm install`
4. Set publish directory: `/`

For backend APIs, configure environment variables in Netlify/Vercel dashboard.

---

## Custom VPS

### General Steps for Any Linux VPS

#### 1. Initial Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Git
sudo apt install git

# Create app user
sudo useradd -m -s /bin/bash annoteai
sudo su annoteai
```

#### 2. Deploy Application
```bash
cd /home/annoteai
git clone https://github.com/your-username/annoteai-website.git
cd annoteai-website
npm install
```

#### 3. Configure Environment
```bash
nano .env
# Add your configuration
```

#### 4. Start Application
```bash
npm start
# or with PM2
npm install -g pm2
pm2 start app.js
pm2 startup
```

#### 5. Setup Web Server
```bash
sudo apt install nginx
# Configure as shown in previous sections
```

---

## Domain Configuration

### Step 1: Purchase Domain
- GoDaddy
- Namecheap
- Google Domains
- Network Solutions

### Step 2: Update DNS Records

For most hosting (Heroku, AWS, etc.):

```
Type: A Record
Name: @ (or leave blank)
Value: [Your hosting provider's IP]
TTL: 3600

Type: CNAME
Name: www
Value: [Your hosting provider's domain]
TTL: 3600
```

For Heroku specifically:
```
DNS Provider: Custom
Add: your-app.herokuapp.com as CNAME for www
```

### Step 3: Verify DNS Propagation
```bash
# Linux/Mac
dig annoteai.com

# Windows (PowerShell)
nslookup annoteai.com
```

---

## SSL/HTTPS

### Heroku
- Automatic SSL with *.herokuapp.com

### DigitalOcean/AWS/VPS
```bash
sudo apt install certbot python3-certbot-nginx

# Generate certificate
sudo certbot --nginx -d annoteai.com -d www.annoteai.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

### Verify SSL
```bash
https://www.ssllabs.com/ssltest/
```

---

## Monitoring & Maintenance

### Health Checks
```bash
# Test API
curl http://annoteai.com/api/health

# Should return: { status: 'Server is running', timestamp: '...' }
```

### Uptime Monitoring
Services to monitor your site:
- UptimeRobot (https://uptimerobot.com)
- Pingdom
- StatusCake

Add monitoring URL: `https://annoteai.com/api/health`

### Logs
```bash
# Heroku
heroku logs -t

# PM2
pm2 logs

# Nginx
tail -f /var/log/nginx/error.log
```

### Database Backups
If using database, setup automated backups.

### Security Updates
```bash
# Keep Node packages updated
npm update

# Keep system updated
sudo apt update && sudo apt upgrade
```

---

## Troubleshooting

### Email not working after deployment?
- Verify `.env` variables are set correctly
- Check firewall allows SMTP port 587
- Review error logs

### Site not loading?
- Check DNS propagation
- Verify SSL certificate
- Check firewall rules

### Performance issues?
- Enable compression (already in app.js)
- Add CDN for static files
- Consider caching strategies

### Memory usage high?
- Restart application
- Check for memory leaks
- Add more RAM if needed

---

## Quick Deployment Checklists

### Pre-Deployment
- [ ] Test locally with `npm start`
- [ ] Update .env with production values
- [ ] Run health check: `/api/health`
- [ ] Test contact form
- [ ] Verify all links work
- [ ] Check responsiveness on mobile

### After Deployment
- [ ] Verify website loads
- [ ] Test contact form
- [ ] Check email sending
- [ ] Verify API endpoints
- [ ] Setup monitoring
- [ ] Configure backups
- [ ] Setup SSL certificate
- [ ] Test on multiple browsers
- [ ] Test on mobile devices

---

## Getting Help

If you encounter issues:
1. Check application logs
2. Review error messages
3. Check `NODE_ENV=development` locally
4. Enable verbose logging
5. Contact hosting support

Good luck with your deployment! 🚀
