-- Schema Optimization for High-Volume Price History Tracking in CompareKart
-- Designed for handling millions of price checkpoints across stores and products efficiently.

-- 1. Base Tables for core entities
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    icon VARCHAR(50)
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    category_id INTEGER REFERENCES categories(id) ON DELETE RESTRICT,
    title VARCHAR(255) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    model VARCHAR(100),
    base_image_url TEXT,
    specs JSONB, -- Flexible schema for diverse specifications across categories
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE stores (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE, -- Amazon, Flipkart, RelDigital, Croma, Myntra, etc.
    logo_url TEXT,
    domain VARCHAR(100) NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 0.00
);

-- 2. Store-specific Products (Mapping real store offerings)
CREATE TABLE store_products (
    id SERIAL PRIMARY KEY,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    store_id INTEGER REFERENCES stores(id) ON DELETE CASCADE,
    store_product_url TEXT NOT NULL,
    store_product_sku VARCHAR(100),
    current_price NUMERIC(12, 2) NOT NULL,
    original_price NUMERIC(12, 2) NOT NULL, -- To calculate instant discount percentage
    delivery_days INTEGER DEFAULT 2,
    delivery_charge NUMERIC(6, 2) DEFAULT 0.00,
    store_rating NUMERIC(3, 2) DEFAULT 0.00,
    store_reviews_count INTEGER DEFAULT 0,
    in_stock BOOLEAN DEFAULT TRUE,
    last_scraped_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(store_id, store_product_sku)
);

-- 3. Price History Optimization: Partitioned Table
-- Tracking price updates across millions of product skus requires high-write throughput and speedy range queries.
CREATE TABLE price_history (
    id BIGSERIAL,
    store_product_id INTEGER NOT NULL REFERENCES store_products(id) ON DELETE CASCADE,
    price NUMERIC(12, 2) NOT NULL,
    original_price NUMERIC(12, 2) NOT NULL,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_promo_active BOOLEAN DEFAULT FALSE,
    PRIMARY KEY (store_product_id, timestamp)
) PARTITION BY RANGE (timestamp);

-- Indices on range keys for optimized query planning:
-- Allows instant retrievals of historical intervals (e.g. 7 days, 30 days, 6 months)
CREATE INDEX idx_price_history_time_store ON price_history (store_product_id, timestamp DESC);

-- Alternative Design Option (uncomment for TimescaleDB Hypertables support):
-- SELECT create_hypertable('price_history', 'timestamp', chunk_time_interval => INTERVAL '7 days');
-- ALTER TABLE price_history SET (timescaledb.compress, timescaledb.compress_segmentby = 'store_product_id');


-- 4. User Interaction Entities
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE user_favorites (
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, product_id)
);

CREATE TABLE price_alerts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    target_price NUMERIC(12, 2) NOT NULL,
    alert_condition VARCHAR(20) DEFAULT 'below', -- 'below', 'percent_drop'
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index optimizations for alert checks (extremely helpful for background worker cron checks)
CREATE INDEX idx_price_alerts_active ON price_alerts (product_id) WHERE is_active = TRUE;
