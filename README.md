# Sashwat Insurance Website

## 🏢 Professional Insurance Platform

A modern, responsive insurance website built with cutting-edge technologies to provide seamless user experience for insurance products, premium calculations, and customer management.

## 🚀 Features

### Core Features
- **Product Showcase**: Display all insurance products (Term, Whole Life, Endowment, ULIPs)
- **Premium Calculator**: Interactive tool for instant premium calculations
- **Lead Capture System**: Automated inquiry and quote request forms
- **Customer Authentication**: Secure JWT-based login system
- **Policy Portal**: Dashboard for policyholders to manage accounts
- **Premium Payment**: Integrated payment gateway
- **Document Management**: Secure policy document storage
- **Claim Tracking**: Real-time claim status monitoring
- **Knowledge Base**: Comprehensive FAQ section
- **Mobile Responsive**: Optimized for all devices
- **IRDAI Compliance**: Full regulatory compliance
- **Admin Dashboard**: Backend management system

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Router** for navigation
- **Axios** for API calls
- **React Hook Form** for form management
- **Recharts** for data visualization

### Backend
- **Spring Boot 3.x**
- **Spring Security** with JWT
- **MySQL 8.0** database
- **Spring Data JPA**
- **Maven** build tool
- **SendGrid** for email services

## 📁 Project Structure

```
sashwat-insurance/
├── frontend/                 # React TypeScript application
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── context/        # React Context
│   │   ├── hooks/          # Custom hooks
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   └── assets/         # Images, icons, etc.
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                 # Spring Boot application
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/sashwat/insurance/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── service/
│   │   │   │       ├── repository/
│   │   │   │       ├── model/
│   │   │   │       ├── dto/
│   │   │   │       ├── security/
│   │   │   │       └── util/
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── schema.sql
│   │   └── test/
│   ├── pom.xml
│   └── README.md
│
└── docs/                    # Documentation
    ├── API.md
    ├── DEPLOYMENT.md
    └── DATABASE.md
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- Java 17+
- MySQL 8.0+
- Maven 3.8+

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend runs on: `http://localhost:8080`

## 🌐 Deployment

### Frontend (Vercel)
```bash
vercel --prod
```

### Backend (Railway/Render)
```bash
# Configure environment variables
# Deploy via Git push
```

## 📊 Phase 1: MVP (6 Weeks)

- ✅ Home Page with hero banner
- ✅ Product showcase pages
- ✅ Premium calculator
- ✅ Lead capture forms
- ✅ Mobile responsive design
- ✅ User authentication
- ✅ Email notifications
- ✅ Database setup

## 🔐 Security

- JWT-based authentication
- Password encryption (BCrypt)
- SQL injection protection
- XSS prevention
- HTTPS/SSL encryption
- CORS configuration

## 📝 License

Proprietary - Sashwat Insurance © 2024

## 👥 Team

Developed with ❤️ for Sashwat Insurance
