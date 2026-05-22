# BLT Messenger - Deployment Guide

Complete guide for deploying BLT Messenger to production.

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Docker (optional, for containerized deployment)
- Git

## Environment Setup

### Local Development

1. **Clone repository:**
```bash
git clone <repository>
cd blt-messenger
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file:**
```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/blt_messenger

# Authentication
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars

# Environment
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional: File storage
STORAGE_BUCKET=blt-messenger-files
STORAGE_REGION=us-east-1
```

4. **Initialize database:**
```bash
npx drizzle-kit push
```

5. **Start development server:**
```bash
npm run dev
```

Visit `http://localhost:3000`

## Production Deployment

### 1. Prepare Repository

```bash
# Ensure all changes are committed
git status

# Create production branch
git checkout -b production
git push origin production
```

### 2. Build Artifacts

```bash
# Install production dependencies
npm ci --production

# Build application
npm run build

# Verify build
ls -la .next/
```

### 3. Database Setup (Production)

```bash
# Create production database
createdb blt_messenger_prod

# Set production connection string
export DATABASE_URL=postgresql://user:password@prod-db:5432/blt_messenger_prod

# Push schema
npx drizzle-kit push
```

### 4. Environment Variables (Production)

Create `.env.production`:

```env
# Database (Use strong password and encrypted connection)
DATABASE_URL=postgresql://user:secure-password@prod-db.example.com:5432/blt_messenger

# Security (Generate strong keys)
JWT_SECRET=generate-with-node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_REFRESH_SECRET=generate-with-node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Environment
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://messenger.example.com

# Optional: Sentry for error tracking
SENTRY_DSN=https://key@sentry.io/project

# Optional: Analytics
NEXT_PUBLIC_GA_ID=UA-XXXXXXXXX-X
```

### Docker Deployment

#### 1. Create Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --production

# Copy application
COPY .next ./. next
COPY public ./public
COPY next.config.ts ./

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD node healthcheck.js

# Start server
CMD ["npm", "start"]
```

#### 2. Create docker-compose.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: blt_user
      POSTGRES_PASSWORD: secure_password
      POSTGRES_DB: blt_messenger
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U blt_user"]
      interval: 10s
      timeout: 5s
      retries: 5

  app:
    build: .
    environment:
      DATABASE_URL: postgresql://blt_user:secure_password@postgres:5432/blt_messenger
      JWT_SECRET: ${JWT_SECRET}
      JWT_REFRESH_SECRET: ${JWT_REFRESH_SECRET}
      NODE_ENV: production
      NEXT_PUBLIC_APP_URL: https://messenger.example.com
    ports:
      - "3000:3000"
    depends_on:
      postgres:
        condition: service_healthy
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 3s
      retries: 3
      start_period: 40s

volumes:
  postgres_data:
```

#### 3. Build and Run with Docker

```bash
# Build image
docker build -t blt-messenger:latest .

# Run with docker-compose
docker-compose up -d

# Check logs
docker-compose logs -f app

# Stop services
docker-compose down
```

### Kubernetes Deployment

#### 1. Create ConfigMap

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: blt-messenger-config
data:
  NODE_ENV: "production"
  NEXT_PUBLIC_APP_URL: "https://messenger.example.com"
```

#### 2. Create Secret

```bash
kubectl create secret generic blt-messenger-secret \
  --from-literal=JWT_SECRET=your-secret \
  --from-literal=JWT_REFRESH_SECRET=your-secret \
  --from-literal=DATABASE_URL=postgresql://...
```

#### 3. Create Deployment

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: blt-messenger
spec:
  replicas: 3
  selector:
    matchLabels:
      app: blt-messenger
  template:
    metadata:
      labels:
        app: blt-messenger
    spec:
      containers:
      - name: blt-messenger
        image: blt-messenger:latest
        ports:
        - containerPort: 3000
        envFrom:
        - configMapRef:
            name: blt-messenger-config
        - secretRef:
            name: blt-messenger-secret
        livenessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 40
          periodSeconds: 30
        readinessProbe:
          httpGet:
            path: /api/health
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 5
```

### 5. Reverse Proxy Setup (Nginx)

```nginx
upstream blt_messenger {
  server localhost:3000;
  server localhost:3001;
  server localhost:3002;
}

server {
  listen 80;
  server_name messenger.example.com;
  
  # Redirect HTTP to HTTPS
  return 301 https://$server_name$request_uri;
}

server {
  listen 443 ssl http2;
  server_name messenger.example.com;

  # SSL certificates
  ssl_certificate /etc/letsencrypt/live/messenger.example.com/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/messenger.example.com/privkey.pem;
  ssl_protocols TLSv1.2 TLSv1.3;
  ssl_ciphers HIGH:!aNULL:!MD5;

  # Security headers
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
  add_header X-Frame-Options "SAMEORIGIN" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-XSS-Protection "1; mode=block" always;
  add_header Referrer-Policy "no-referrer-when-downgrade" always;

  # Gzip compression
  gzip on;
  gzip_types text/plain text/css application/json application/javascript;
  gzip_comp_level 9;

  location / {
    proxy_pass http://blt_messenger;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    
    # WebSocket support
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
}
```

### 6. SSL Certificate (Let's Encrypt)

```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d messenger.example.com

# Auto-renewal
sudo certbot renew --dry-run
```

### 7. PM2 Process Management

```bash
# Install PM2
npm install -g pm2

# Create ecosystem file (ecosystem.config.js)
module.exports = {
  apps: [{
    name: 'blt-messenger',
    script: 'npm start',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: 'logs/error.log',
    out_file: 'logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z'
  }]
};

# Start with PM2
pm2 start ecosystem.config.js

# Save startup config
pm2 startup
pm2 save

# Monitor
pm2 monit
```

## Monitoring & Logging

### Application Monitoring

```bash
# Check application health
curl https://messenger.example.com/api/health

# View logs
pm2 logs blt-messenger

# CPU/Memory monitoring
pm2 monit
```

### Database Monitoring

```bash
# Connect to production database
psql postgresql://user:password@prod-db:5432/blt_messenger

# Check active connections
SELECT datname, count(*) FROM pg_stat_activity GROUP BY datname;

# Check table sizes
SELECT tablename, pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) 
FROM pg_tables ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

### Backup Strategy

```bash
# Automated daily backup script (backup.sh)
#!/bin/bash
BACKUP_DIR="/backups/blt_messenger"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DB_NAME="blt_messenger"

mkdir -p $BACKUP_DIR

# Backup database
pg_dump postgresql://user:password@prod-db:5432/$DB_NAME \
  | gzip > $BACKUP_DIR/db_backup_$TIMESTAMP.sql.gz

# Keep last 30 days of backups
find $BACKUP_DIR -name "db_backup_*.sql.gz" -mtime +30 -delete

# Upload to S3
aws s3 cp $BACKUP_DIR/db_backup_$TIMESTAMP.sql.gz \
  s3://backup-bucket/blt-messenger/

# Cron schedule: Daily at 2 AM
# 0 2 * * * /path/to/backup.sh
```

## Performance Optimization

### 1. Enable Caching

```typescript
// next.config.ts
export default {
  headers: async () => [{
    source: '/api/:path*',
    headers: [
      { key: 'Cache-Control', value: 'public, max-age=60' }
    ]
  }]
};
```

### 2. Database Connection Pooling

```typescript
// Update DATABASE_URL to include pool settings
DATABASE_URL="postgresql://user:password@host/db?sslmode=require&max_client_pool_size=20"
```

### 3. CDN Configuration

```bash
# Cloudflare setup
# 1. Point DNS to Cloudflare
# 2. Set caching rules
# 3. Enable compression
# 4. Set HTTP/2
```

## Scaling

### Horizontal Scaling

```bash
# Multiple instances
docker-compose up -d --scale app=3

# Load balancing with HAProxy
global
  maxconn 4096

frontend http_in
  bind *:80
  default_backend servers

backend servers
  balance roundrobin
  server web1 localhost:3000
  server web2 localhost:3001
  server web3 localhost:3002
```

## Monitoring Tools

- **Application**: PM2, New Relic
- **Database**: pgAdmin, DBeaver
- **Logs**: ELK Stack, Papertrail
- **Errors**: Sentry, Rollbar
- **Analytics**: Mixpanel, Amplitude

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Set strong passwords
- [ ] Enable database encryption
- [ ] Configure firewall rules
- [ ] Enable WAF (Web Application Firewall)
- [ ] Set up DDoS protection
- [ ] Enable audit logging
- [ ] Regular security updates
- [ ] Backup strategy implemented
- [ ] Disaster recovery plan

## Rollback Strategy

```bash
# Tag production releases
git tag -a v1.0.0 -m "Production release"
git push origin v1.0.0

# Rollback to previous version
git checkout v0.9.0
npm run build
npm start

# Using PM2
pm2 restart blt-messenger
```

## Troubleshooting

### Common Issues

**Database Connection Error:**
```bash
# Check PostgreSQL
psql -U user -d blt_messenger -c "SELECT 1;"

# Verify connection string
echo $DATABASE_URL
```

**Out of Memory:**
```bash
# Increase Node heap size
NODE_OPTIONS=--max-old-space-size=4096 npm start

# Check memory usage
free -h
```

**High CPU Usage:**
```bash
# Profile with Node
node --prof index.js
node --prof-process isolate-*.log > profile.txt

# Use clinic.js
clinic doctor -- npm start
```

## Support & Maintenance

- **Updates**: `npm update --save`
- **Security patches**: Monitor CVEs
- **Database maintenance**: Regular VACUUM and ANALYZE
- **Log rotation**: Implement logrotate

---

For additional help, refer to:
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Docker Documentation](https://docs.docker.com/)
