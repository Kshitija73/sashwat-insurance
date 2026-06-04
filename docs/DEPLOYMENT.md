# Deployment Guide

## Prerequisites

- Node.js 18+
- Java 17+
- MySQL 8.0+
- Maven 3.8+

## Local Development

### 1. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE sashwat_insurance;

# Import schema
mysql -u root -p sashwat_insurance < backend/src/main/resources/schema.sql
```

### 2. Backend Setup

```bash
cd backend

# Update application.properties with your database credentials
# Edit: src/main/resources/application.properties

# Build and run
mvn clean install
mvn spring-boot:run

# Backend will run on http://localhost:8080
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:8080/api" > .env

# Run development server
npm run dev

# Frontend will run on http://localhost:5173
```

## Production Deployment

### Frontend (Vercel)

1. **Push code to GitHub**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Set root directory to `frontend`
   - Add environment variable:
     - `VITE_API_URL`: Your backend API URL
   - Deploy

### Backend (Railway)

1. **Create Railway account** at [railway.app](https://railway.app)

2. **Create new project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Add MySQL database**
   - Click "New" → "Database" → "MySQL"
   - Copy connection details

4. **Configure environment variables**
   ```
   SPRING_DATASOURCE_URL=jdbc:mysql://[host]:[port]/railway
   SPRING_DATASOURCE_USERNAME=[username]
   SPRING_DATASOURCE_PASSWORD=[password]
   JWT_SECRET=your-secret-key-here
   SPRING_MAIL_PASSWORD=your-sendgrid-api-key
   ```

5. **Deploy**
   - Railway will auto-deploy on push to main branch

### Alternative: AWS Deployment

#### Frontend (S3 + CloudFront)

```bash
cd frontend
npm run build

# Upload to S3
aws s3 sync dist/ s3://your-bucket-name

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

#### Backend (EC2 or Elastic Beanstalk)

```bash
cd backend
mvn clean package

# Upload JAR to EC2 or Elastic Beanstalk
# Run with:
java -jar target/insurance-backend-1.0.0.jar
```

## Database Migration

### Production Database Setup

1. **Create production database**
```sql
CREATE DATABASE sashwat_insurance_prod;
```

2. **Run schema**
```bash
mysql -u [user] -p sashwat_insurance_prod < backend/src/main/resources/schema.sql
```

3. **Backup strategy**
```bash
# Daily backup
mysqldump -u [user] -p sashwat_insurance_prod > backup_$(date +%Y%m%d).sql
```

## Environment Variables

### Frontend (.env)
```
VITE_API_URL=https://api.sashwatinsurance.com/api
```

### Backend (application-prod.properties)
```properties
spring.datasource.url=jdbc:mysql://prod-host:3306/sashwat_insurance_prod
spring.datasource.username=prod_user
spring.datasource.password=prod_password
jwt.secret=production-secret-key-very-long-and-secure
spring.mail.password=sendgrid-api-key
cors.allowed-origins=https://sashwatinsurance.com
```

## SSL/HTTPS Setup

### Using Let's Encrypt (for custom domain)

```bash
# Install certbot
sudo apt-get install certbot

# Get certificate
sudo certbot certonly --standalone -d api.sashwatinsurance.com

# Configure Spring Boot
server.ssl.key-store=/etc/letsencrypt/live/api.sashwatinsurance.com/keystore.p12
server.ssl.key-store-password=your-password
server.ssl.key-store-type=PKCS12
```

## Monitoring

### Application Logs

```bash
# Backend logs
tail -f logs/application.log

# Frontend logs (Vercel)
# View in Vercel dashboard
```

### Health Check Endpoints

```bash
# Backend health
curl http://localhost:8080/actuator/health

# Frontend
curl http://localhost:5173
```

## Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify database credentials
- Check port 8080 is available

### Frontend can't connect to backend
- Verify VITE_API_URL is correct
- Check CORS settings in backend
- Verify backend is running

### Database connection errors
- Check MySQL service status
- Verify credentials
- Check firewall rules
