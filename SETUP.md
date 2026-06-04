# Sashwat Insurance - Quick Start Guide

## 🚀 Quick Setup (5 Minutes)

### Step 1: Clone and Install

```bash
# Navigate to project
cd sashwat-insurance

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Database Setup

```bash
# Start MySQL (if not running)
sudo service mysql start

# Login to MySQL
mysql -u root -p

# Run these commands in MySQL:
CREATE DATABASE sashwat_insurance;
USE sashwat_insurance;
source backend/src/main/resources/schema.sql;
quit;
```

### Step 3: Configure Backend

```bash
# Edit backend/src/main/resources/application.properties
# Update these lines with your MySQL credentials:

spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

### Step 4: Start Backend

```bash
cd backend
mvn spring-boot:run

# Backend will start on http://localhost:8080
# Wait for "Started SashwatInsuranceApplication" message
```

### Step 5: Start Frontend

```bash
# Open new terminal
cd frontend

# Copy environment file
cp .env.example .env

# Start development server
npm run dev

# Frontend will start on http://localhost:5173
```

### Step 6: Open Browser

Visit: **http://localhost:5173**

🎉 **You're all set!**

---

## 📝 Default Test Accounts

After starting the application, you can register a new account or use these test credentials (if you've added test data):

**User Account:**
- Email: `user@test.com`
- Password: `password123`

**Admin Account:**
- Email: `admin@test.com`
- Password: `admin123`

---

## 🛠️ Features to Test

1. **Home Page**
   - View hero section with animations
   - Browse product showcase
   - Check achievements section
   - Read testimonials

2. **Premium Calculator**
   - Navigate to Calculator page
   - Enter your details
   - Get instant premium quote

3. **Products**
   - Browse all insurance products
   - View product details
   - Compare features

4. **Contact Form**
   - Submit inquiry
   - Check email notification (if configured)

5. **User Registration**
   - Create new account
   - Login with credentials
   - Access dashboard

6. **Dashboard (After Login)**
   - View policies
   - Check claims
   - Download documents

---

## ⚠️ Troubleshooting

### Backend won't start

**Error: "Access denied for user"**
```bash
# Fix: Update MySQL credentials in application.properties
spring.datasource.username=root
spring.datasource.password=your_password
```

**Error: "Port 8080 already in use"**
```bash
# Fix: Kill process on port 8080
sudo lsof -t -i:8080 | xargs kill -9
```

**Error: "Table doesn't exist"**
```bash
# Fix: Re-run schema.sql
mysql -u root -p sashwat_insurance < backend/src/main/resources/schema.sql
```

### Frontend won't start

**Error: "Cannot connect to backend"**
```bash
# Fix: Ensure backend is running on port 8080
# Check .env file has correct API URL
VITE_API_URL=http://localhost:8080/api
```

**Error: "npm install fails"**
```bash
# Fix: Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Database issues

**Error: "Can't connect to MySQL server"**
```bash
# Fix: Start MySQL service
sudo service mysql start

# Or on macOS:
brew services start mysql
```

---

## 📚 Next Steps

1. **Customize Branding**
   - Update logo in `frontend/public/`
   - Change colors in `frontend/tailwind.config.js`
   - Update company info in Footer component

2. **Configure Email**
   - Get SendGrid API key
   - Update `spring.mail.password` in application.properties
   - Test contact form emails

3. **Add Sample Data**
   - Create test users
   - Add sample policies
   - Create test claims

4. **Deploy to Production**
   - Follow `docs/DEPLOYMENT.md`
   - Deploy frontend to Vercel
   - Deploy backend to Railway
   - Configure production database

---

## 📞 Support

If you encounter any issues:

1. Check the documentation in `/docs` folder
2. Review error logs in terminal
3. Verify all prerequisites are installed
4. Ensure MySQL is running
5. Check firewall settings

---

## ✅ Checklist

- [ ] MySQL installed and running
- [ ] Database created and schema imported
- [ ] Backend application.properties configured
- [ ] Backend running on port 8080
- [ ] Frontend .env file created
- [ ] Frontend running on port 5173
- [ ] Can access http://localhost:5173
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Premium calculator works
- [ ] Contact form submits

---

**Happy Coding! 🚀**
