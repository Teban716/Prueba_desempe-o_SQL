
-- Database: pd_esteban_gonzalez_sanchez_berneslee
CREATE DATABASE IF NOT EXISTS pd_esteban_gonzalez_sanchez_berneslee
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pd_esteban_gonzalez_sanchez_berneslee;

-- Drop order for idempotency
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS invoices;
DROP TABLE IF EXISTS platforms;
DROP TABLE IF EXISTS customers;

-- Customers
CREATE TABLE customers (
  customer_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(190) NOT NULL,
  UNIQUE KEY uq_customers_email (email)
);

-- Platforms
CREATE TABLE platforms (
  platform_id INT AUTO_INCREMENT PRIMARY KEY,
  platform_name VARCHAR(80) NOT NULL,
  UNIQUE KEY uq_platforms_name (platform_name)
);

-- Invoices
CREATE TABLE invoices (
  invoice_id INT AUTO_INCREMENT PRIMARY KEY,
  invoice_number VARCHAR(60) NOT NULL,
  customer_id INT NOT NULL,
  total_amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  status ENUM('PAID','PENDING','UNKNOWN') NOT NULL DEFAULT 'UNKNOWN',
  CONSTRAINT uq_invoice_number_customer UNIQUE (invoice_number, customer_id),
  CONSTRAINT fk_invoices_customer FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

-- Transactions
CREATE TABLE transactions (
  transaction_id INT AUTO_INCREMENT PRIMARY KEY,
  invoice_id INT NOT NULL,
  platform_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  transaction_date DATETIME NULL,
  external_ref VARCHAR(120) NULL,
  KEY idx_transactions_invoice (invoice_id),
  KEY idx_transactions_platform (platform_id),
  KEY idx_transactions_date (transaction_date),
  CONSTRAINT fk_transactions_invoice FOREIGN KEY (invoice_id) REFERENCES invoices(invoice_id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_transactions_platform FOREIGN KEY (platform_id) REFERENCES platforms(platform_id)
    ON UPDATE CASCADE ON DELETE RESTRICT
);
