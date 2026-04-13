-- ============================================
-- MediSave Database Schema
-- ============================================
-- Run this file to create all required tables.
-- Usage: mysql -u root -p medisave_db < config/schema.sql
--   OR:  npm run schema

-- Create the database if it doesn't exist
CREATE DATABASE IF NOT EXISTS medisave_db;
USE medisave_db;

-- -----------------------------------------
-- 1. USERS — Registered app users
-- -----------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(150)  NOT NULL UNIQUE,
  password    VARCHAR(255)  NOT NULL,           -- bcrypt hashed
  phone       VARCHAR(15)   DEFAULT NULL,
  created_at  TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------
-- 2. MEDICINES — Medicine catalogue
-- -----------------------------------------
CREATE TABLE IF NOT EXISTS medicines (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(200)  NOT NULL,
  brand         VARCHAR(150)  DEFAULT NULL,
  generic_name  VARCHAR(200)  DEFAULT NULL,
  price         DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  category      VARCHAR(100)  DEFAULT 'General',
  stock         INT           NOT NULL DEFAULT 0,
  created_at    TIMESTAMP     DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_category (category),
  INDEX idx_name     (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------
-- 3. SUBSTITUTES — Cheaper generic alternatives
-- -----------------------------------------
-- Links a branded medicine to its generic substitute.
-- savings_percent is pre-calculated for fast reads.
CREATE TABLE IF NOT EXISTS substitutes (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  medicine_id      INT   NOT NULL,               -- branded medicine
  substitute_id    INT   NOT NULL,               -- generic substitute
  savings_percent  DECIMAL(5,2) DEFAULT 0.00,    -- e.g. 85.00

  FOREIGN KEY (medicine_id)   REFERENCES medicines(id) ON DELETE CASCADE,
  FOREIGN KEY (substitute_id) REFERENCES medicines(id) ON DELETE CASCADE,

  UNIQUE KEY uq_pair (medicine_id, substitute_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------
-- 4. ORDERS — User orders
-- -----------------------------------------
CREATE TABLE IF NOT EXISTS orders (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  user_id       INT            NOT NULL,
  total_amount  DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
  status        ENUM('pending','confirmed','shipped','delivered','cancelled')
                DEFAULT 'pending',
  created_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------
-- 5. ORDER_ITEMS — Individual items in an order
-- -----------------------------------------
CREATE TABLE IF NOT EXISTS order_items (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  order_id    INT            NOT NULL,
  medicine_id INT            NOT NULL,
  quantity    INT            NOT NULL DEFAULT 1,
  price       DECIMAL(10,2)  NOT NULL DEFAULT 0.00,  -- price at time of order

  FOREIGN KEY (order_id)    REFERENCES orders(id)    ON DELETE CASCADE,
  FOREIGN KEY (medicine_id) REFERENCES medicines(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- -----------------------------------------
-- 6. PRESCRIPTIONS — Uploaded prescription images
-- -----------------------------------------
CREATE TABLE IF NOT EXISTS prescriptions (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT          NOT NULL,
  image_url   VARCHAR(500) NOT NULL,           -- stored file path
  status      ENUM('pending','verified','rejected') DEFAULT 'pending',
  uploaded_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
