-- Sashwat Insurance Database Schema
-- MySQL 8.0+

CREATE DATABASE IF NOT EXISTS sashwat_insurance;
USE sashwat_insurance;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    role ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Products Table
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type ENUM('TERM', 'WHOLE_LIFE', 'ENDOWMENT', 'ULIP') NOT NULL,
    description TEXT,
    min_coverage DECIMAL(15, 2) NOT NULL,
    max_coverage DECIMAL(15, 2) NOT NULL,
    min_term INT NOT NULL,
    max_term INT NOT NULL,
    min_age INT NOT NULL,
    max_age INT NOT NULL,
    base_rate DECIMAL(10, 4) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_type (type),
    INDEX idx_active (active)
);

-- Product Features Table
CREATE TABLE IF NOT EXISTS product_features (
    product_id BIGINT NOT NULL,
    feature VARCHAR(500) NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Product Benefits Table
CREATE TABLE IF NOT EXISTS product_benefits (
    product_id BIGINT NOT NULL,
    benefit VARCHAR(500) NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Policies Table
CREATE TABLE IF NOT EXISTS policies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    policy_number VARCHAR(50) NOT NULL UNIQUE,
    product_name VARCHAR(255) NOT NULL,
    product_type ENUM('TERM', 'WHOLE_LIFE', 'ENDOWMENT', 'ULIP') NOT NULL,
    coverage_amount DECIMAL(15, 2) NOT NULL,
    premium_amount DECIMAL(10, 2) NOT NULL,
    policy_term INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('ACTIVE', 'EXPIRED', 'LAPSED', 'MATURED') NOT NULL DEFAULT 'ACTIVE',
    user_id BIGINT NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_policy_number (policy_number),
    INDEX idx_status (status)
);

-- Claims Table
CREATE TABLE IF NOT EXISTS claims (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    claim_number VARCHAR(50) NOT NULL UNIQUE,
    policy_id BIGINT NOT NULL,
    claim_amount DECIMAL(15, 2) NOT NULL,
    claim_type VARCHAR(100) NOT NULL,
    status ENUM('SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'PAID') NOT NULL DEFAULT 'SUBMITTED',
    submitted_date TIMESTAMP NOT NULL,
    description TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (policy_id) REFERENCES policies(id) ON DELETE CASCADE,
    INDEX idx_policy_id (policy_id),
    INDEX idx_status (status)
);

-- Claim Documents Table
CREATE TABLE IF NOT EXISTS claim_documents (
    claim_id BIGINT NOT NULL,
    document_url VARCHAR(500) NOT NULL,
    FOREIGN KEY (claim_id) REFERENCES claims(id) ON DELETE CASCADE
);

-- Leads Table
CREATE TABLE IF NOT EXISTS leads (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    product_interest VARCHAR(100),
    message TEXT,
    status ENUM('NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED') NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);

-- Insert Sample Products
INSERT INTO products (name, type, description, min_coverage, max_coverage, min_term, max_term, min_age, max_age, base_rate) VALUES
('Term Life Pro', 'TERM', 'Pure protection plan with high coverage at affordable premiums', 2500000, 50000000, 10, 30, 18, 65, 0.5),
('Whole Life Secure', 'WHOLE_LIFE', 'Lifetime protection with guaranteed returns and maturity benefits', 1000000, 25000000, 15, 40, 18, 60, 1.2),
('Endowment Plus', 'ENDOWMENT', 'Dual benefit of insurance protection and guaranteed savings', 500000, 10000000, 10, 25, 18, 55, 1.5),
('ULIP Growth', 'ULIP', 'Market-linked returns with life insurance coverage for wealth creation', 1000000, 20000000, 10, 30, 18, 60, 1.8);

-- Insert Sample Features
INSERT INTO product_features (product_id, feature) VALUES
(1, 'High coverage up to ₹5 Crores'),
(1, 'Low premiums starting from ₹500/month'),
(1, 'Tax benefits under Section 80C and 10(10D)'),
(1, 'Flexible policy terms from 10 to 30 years'),
(2, 'Lifetime coverage till age 100'),
(2, 'Guaranteed maturity benefits'),
(2, 'Loan facility against policy'),
(2, 'Wealth creation with insurance'),
(3, 'Savings + Protection in one plan'),
(3, 'Guaranteed maturity benefits'),
(3, 'Bonus additions every year'),
(3, 'Tax savings under Section 80C'),
(4, 'Market-linked returns'),
(4, 'Flexible investment options'),
(4, 'Fund switching facility'),
(4, 'Tax benefits under Section 80C');

-- Insert Sample Benefits
INSERT INTO product_benefits (product_id, benefit) VALUES
(1, 'Financial security for your family'),
(1, 'Affordable premiums'),
(1, 'Quick claim settlement'),
(1, 'No medical tests for coverage up to ₹50 Lakhs'),
(2, 'Lifetime protection'),
(2, 'Guaranteed returns'),
(2, 'Loan against policy'),
(2, 'Maturity benefits'),
(3, 'Dual benefit of savings and insurance'),
(3, 'Guaranteed maturity amount'),
(3, 'Annual bonuses'),
(3, 'Tax-free returns'),
(4, 'Wealth creation through market investments'),
(4, 'Life insurance coverage'),
(4, 'Flexibility to switch funds'),
(4, 'Tax benefits on premiums and maturity');
