# Database Documentation

## Entity Relationship Diagram

```
┌─────────────┐
│    Users    │
├─────────────┤
│ id (PK)     │
│ firstName   │
│ lastName    │
│ email       │
│ password    │
│ phone       │
│ role        │
│ enabled     │
│ createdAt   │
│ updatedAt   │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼──────┐
│  Policies   │
├─────────────┤
│ id (PK)     │
│ policyNum   │
│ productName │
│ productType │
│ coverage    │
│ premium     │
│ term        │
│ startDate   │
│ endDate     │
│ status      │
│ userId (FK) │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼──────┐
│   Claims    │
├─────────────┤
│ id (PK)     │
│ claimNumber │
│ policyId(FK)│
│ amount      │
│ type        │
│ status      │
│ submitted   │
│ description │
└─────────────┘

┌─────────────┐
│  Products   │
├─────────────┤
│ id (PK)     │
│ name        │
│ type        │
│ description │
│ minCoverage │
│ maxCoverage │
│ minTerm     │
│ maxTerm     │
│ minAge      │
│ maxAge      │
│ baseRate    │
│ active      │
└─────────────┘

┌─────────────┐
│    Leads    │
├─────────────┤
│ id (PK)     │
│ name        │
│ email       │
│ phone       │
│ product     │
│ message     │
│ status      │
│ createdAt   │
└─────────────┘
```

## Table Descriptions

### Users
Stores user account information with authentication details.

**Columns:**
- `id`: Primary key
- `firstName`: User's first name
- `lastName`: User's last name
- `email`: Unique email address (used for login)
- `password`: BCrypt hashed password
- `phone`: Contact number
- `role`: USER or ADMIN
- `enabled`: Account status
- `createdAt`: Registration timestamp
- `updatedAt`: Last update timestamp

**Indexes:**
- `idx_email` on email column

### Products
Catalog of insurance products offered.

**Columns:**
- `id`: Primary key
- `name`: Product name
- `type`: TERM, WHOLE_LIFE, ENDOWMENT, ULIP
- `description`: Product description
- `minCoverage`: Minimum coverage amount
- `maxCoverage`: Maximum coverage amount
- `minTerm`: Minimum policy term in years
- `maxTerm`: Maximum policy term in years
- `minAge`: Minimum eligible age
- `maxAge`: Maximum eligible age
- `baseRate`: Base premium rate
- `active`: Product availability status

**Related Tables:**
- `product_features`: List of product features
- `product_benefits`: List of product benefits

**Indexes:**
- `idx_type` on type column
- `idx_active` on active column

### Policies
Active and historical insurance policies.

**Columns:**
- `id`: Primary key
- `policyNumber`: Unique policy identifier
- `productName`: Name of the product
- `productType`: Type of insurance
- `coverageAmount`: Sum assured
- `premiumAmount`: Annual premium
- `policyTerm`: Duration in years
- `startDate`: Policy start date
- `endDate`: Policy end date
- `status`: ACTIVE, EXPIRED, LAPSED, MATURED
- `userId`: Foreign key to users table

**Indexes:**
- `idx_user_id` on user_id column
- `idx_policy_number` on policy_number column
- `idx_status` on status column

### Claims
Insurance claim records.

**Columns:**
- `id`: Primary key
- `claimNumber`: Unique claim identifier
- `policyId`: Foreign key to policies table
- `claimAmount`: Claimed amount
- `claimType`: Type of claim
- `status`: SUBMITTED, UNDER_REVIEW, APPROVED, REJECTED, PAID
- `submittedDate`: Claim submission date
- `description`: Claim details

**Related Tables:**
- `claim_documents`: URLs of uploaded documents

**Indexes:**
- `idx_policy_id` on policy_id column
- `idx_status` on status column

### Leads
Contact form submissions and inquiries.

**Columns:**
- `id`: Primary key
- `name`: Contact name
- `email`: Contact email
- `phone`: Contact phone
- `productInterest`: Interested product type
- `message`: Inquiry message
- `status`: NEW, CONTACTED, QUALIFIED, CONVERTED
- `createdAt`: Submission timestamp

**Indexes:**
- `idx_status` on status column
- `idx_created_at` on created_at column

## Sample Queries

### Get all active policies for a user
```sql
SELECT * FROM policies 
WHERE user_id = ? AND status = 'ACTIVE'
ORDER BY start_date DESC;
```

### Get pending claims
```sql
SELECT c.*, p.policy_number, u.email 
FROM claims c
JOIN policies p ON c.policy_id = p.id
JOIN users u ON p.user_id = u.id
WHERE c.status IN ('SUBMITTED', 'UNDER_REVIEW')
ORDER BY c.submitted_date ASC;
```

### Get product statistics
```sql
SELECT 
    product_type,
    COUNT(*) as total_policies,
    SUM(coverage_amount) as total_coverage,
    AVG(premium_amount) as avg_premium
FROM policies
WHERE status = 'ACTIVE'
GROUP BY product_type;
```

### Get new leads from last 7 days
```sql
SELECT * FROM leads
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
ORDER BY created_at DESC;
```
