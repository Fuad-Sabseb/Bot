# Deployment Guide

## Prerequisites

- Node.js 16+ and npm
- Git
- Server with port 3000 access
- MongoDB instance (if using database)

## Environment Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Fuad-Sabseb/Bot.git
   cd Bot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

   Required variables:
   ```
   PORT=3000
   NODE_ENV=production
   MONGODB_URI=mongodb://localhost:27017/campus_portal
   JWT_SECRET=your_secure_random_secret_key_here
   JWT_EXPIRES_IN=7d
   ```

## Production Deployment

### Option 1: Traditional Server

1. **Build assets (if applicable):**
   ```bash
   npm run build
   ```

2. **Start with PM2:**
   ```bash
   npm install -g pm2
   pm2 start server.js --name campus-portal
   pm2 save
   pm2 startup
   ```

3. **Configure Nginx reverse proxy:**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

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

4. **Enable HTTPS with Let's Encrypt:**
   ```bash
   sudo certbot --nginx -d yourdomain.com
   ```

### Option 2: Docker Deployment

1. **Build Docker image:**
   ```bash
   docker build -t campus-portal .
   ```

2. **Run container:**
   ```bash
   docker run -d -p 3000:3000 --name campus-portal \
     -e NODE_ENV=production \
     -e MONGODB_URI=mongodb://mongo:27017/campus_portal \
     campus-portal
   ```

### Option 3: Cloud Platforms

#### Heroku
```bash
heroku create campus-portal
git push heroku main
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret
```

#### Vercel
```bash
npm install -g vercel
vercel --prod
```

#### Railway
```bash
# Connect via Railway dashboard or CLI
railway up
```

## Post-Deployment

### Verify Deployment
1. Check server is running: `curl http://localhost:3000`
2. Test authentication flow
3. Verify demo mode works when backend disconnected
4. Check all routes are accessible

### Monitoring
```bash
# View PM2 logs
pm2 logs campus-portal

# Monitor with PM2
pm2 monit
```

### Backup Strategy
- Database: Daily automated backups
- Code: Version controlled in Git
- Environment: Document all configuration

## Rollback Procedure

If deployment fails:

```bash
# Using PM2
pm2 stop campus-portal
git checkout previous-working-commit
npm install
pm2 restart campus-portal

# Using Docker
docker stop campus-portal
docker rm campus-portal
docker run -d [previous-image]
```

## Performance Optimization

1. **Enable Gzip compression** (Nginx/Express)
2. **Use CDN** for static assets
3. **Enable caching** headers
4. **Minify CSS/JS** in production
5. **Optimize images** (WebP, compression)

## Security Checklist

- [ ] Environment variables secured
- [ ] HTTPS enabled
- [ ] Rate limiting configured
- [ ] CORS properly configured
- [ ] Security headers set (Helmet.js)
- [ ] Database credentials rotated
- [ ] Firewall rules configured
- [ ] Regular security updates scheduled

## Troubleshooting

### Server won't start
- Check port 3000 is available: `lsof -i :3000`
- Verify Node.js version: `node --version`
- Check logs: `pm2 logs`

### Database connection fails
- Verify MongoDB is running
- Check connection string in .env
- Ensure network access to database

### High memory usage
- Monitor with: `pm2 monit`
- Consider increasing server resources
- Check for memory leaks in logs

