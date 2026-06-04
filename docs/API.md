# Sashwat Insurance API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "+91 1234567890",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+91 1234567890",
    "role": "USER",
    "createdAt": "2024-01-01T00:00:00"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** Same as Register

---

### Products

#### Get All Products
```http
GET /products
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Term Life Pro",
    "type": "TERM",
    "description": "Pure protection plan...",
    "features": ["High coverage", "Low premiums"],
    "benefits": ["Financial security", "Affordable"],
    "minCoverage": 2500000,
    "maxCoverage": 50000000,
    "minTerm": 10,
    "maxTerm": 30,
    "minAge": 18,
    "maxAge": 65,
    "baseRate": 0.5,
    "active": true
  }
]
```

#### Get Product by ID
```http
GET /products/{id}
```

#### Get Products by Type
```http
GET /products/type/{type}
```
Types: `TERM`, `WHOLE_LIFE`, `ENDOWMENT`, `ULIP`

---

### Premium Calculator

#### Calculate Premium
```http
POST /calculator/premium
Content-Type: application/json

{
  "age": 30,
  "coverageAmount": 10000000,
  "policyTerm": 20,
  "productType": "TERM",
  "smoker": false,
  "gender": "MALE"
}
```

**Response:**
```json
{
  "age": 30,
  "coverageAmount": 10000000,
  "policyTerm": 20,
  "productType": "TERM",
  "smoker": false,
  "gender": "MALE",
  "monthlyPremium": 850.00,
  "annualPremium": 10200.00,
  "totalPremium": 204000.00
}
```

---

### Leads (Contact Form)

#### Create Lead
```http
POST /leads
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+91 9876543210",
  "productInterest": "TERM",
  "message": "I'm interested in term insurance"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+91 9876543210",
  "productInterest": "TERM",
  "message": "I'm interested in term insurance",
  "status": "NEW",
  "createdAt": "2024-01-01T00:00:00"
}
```

---

### Policies (Protected)

#### Get User Policies
```http
GET /policies/user
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": 1,
    "policyNumber": "POL-2024-001",
    "productName": "Term Life Pro",
    "productType": "TERM",
    "coverageAmount": 10000000,
    "premiumAmount": 10200,
    "policyTerm": 20,
    "startDate": "2024-01-01",
    "endDate": "2044-01-01",
    "status": "ACTIVE"
  }
]
```

#### Get Policy by ID
```http
GET /policies/{id}
Authorization: Bearer <token>
```

---

### Claims (Protected)

#### Get User Claims
```http
GET /claims/user
Authorization: Bearer <token>
```

**Response:**
```json
[
  {
    "id": 1,
    "claimNumber": "CLM-2024-001",
    "policyNumber": "POL-2024-001",
    "claimAmount": 5000000,
    "claimType": "Death Claim",
    "status": "UNDER_REVIEW",
    "submittedDate": "2024-01-15T00:00:00",
    "description": "Claim for policy maturity",
    "documents": []
  }
]
```

#### Get Claim by ID
```http
GET /claims/{id}
Authorization: Bearer <token>
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation failed",
  "errors": [
    "Email is required",
    "Password must be at least 6 characters"
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "An error occurred"
}
```
