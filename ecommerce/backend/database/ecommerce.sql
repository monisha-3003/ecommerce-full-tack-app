CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  phone VARCHAR(10) DEFAULT '',
  address VARCHAR(255) DEFAULT '',
  city VARCHAR(100) DEFAULT '',
  postal_code VARCHAR(20) DEFAULT '',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(80) NOT NULL,
  image VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_cart_item (user_id, product_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  status ENUM('Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Demo password for both accounts: password
INSERT INTO users (name, email, password, role, phone, address, city, postal_code) VALUES
('Admin User', 'admin@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin', '9876543210', 'Admin Office, ShopSphere HQ', 'Chennai', '600001'),
('Demo Shopper', 'user@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IjZAgcfl7p92ldGxad68LJZdL17lhWy', 'user', '9123456780', '12 Market Street', 'Bengaluru', '560001');

INSERT INTO products (title, description, category, image, price, stock) VALUES
('Aurora Wireless Headphones', 'Comfortable over-ear headphones with rich sound, soft cushions, and 30-hour battery life.', 'Electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80', 10999.00, 25),
('Luna Smart Watch', 'A lightweight smartwatch with fitness tracking, message alerts, heart-rate monitoring, and a bright touch display.', 'Electronics', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80', 14999.00, 18),
('Everyday Canvas Backpack', 'Durable water-resistant backpack with a laptop sleeve, side pockets, and organized inner storage.', 'Accessories', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', 2199.00, 40),
('BrewMaster Coffee Kit', 'Starter coffee kit with a pour-over dripper, filters, glass server, and stainless measuring scoop.', 'Home', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80', 3499.00, 30),
('CloudSoft Hoodie', 'Premium cotton-blend hoodie with a relaxed fit, clean stitching, and a soft brushed interior.', 'Fashion', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80', 1799.00, 35),
('Minimal Desk Lamp', 'Adjustable LED desk lamp with warm and cool light modes for focused workspaces.', 'Home', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80', 1299.00, 22),
('Trail Running Shoes', 'Breathable running shoes with cushioned soles, grippy tread, and lightweight support.', 'Fashion', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80', 3999.00, 27),
('Ceramic Dinner Set', 'Sixteen-piece ceramic dinner set with plates, bowls, and mugs in a clean matte finish.', 'Home', 'https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=900&q=80', 2899.00, 16),
('Noise Cancelling Earbuds', 'Compact wireless earbuds with active noise cancellation, clear calls, and a pocket charging case.', 'Electronics', 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80', 4999.00, 32),
('Portable Bluetooth Speaker', 'Water-resistant portable speaker with deep bass and up to 14 hours of playback.', 'Electronics', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80', 2499.00, 28),
('USB-C Fast Charger', 'Dual-port fast charger for phones, tablets, earbuds, and other daily devices.', 'Electronics', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80', 899.00, 55),
('Laptop Stand Pro', 'Aluminium laptop stand with steady support, raised viewing angle, and foldable design.', 'Accessories', 'https://images.unsplash.com/photo-1616627981582-4a14bfe3f743?auto=format&fit=crop&w=900&q=80', 1599.00, 21),
('Leather Wallet Classic', 'Slim leather wallet with multiple card slots and a clean everyday profile.', 'Accessories', 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80', 999.00, 45),
('Stainless Steel Bottle', 'Insulated bottle that keeps drinks hot or cold for long commutes and workouts.', 'Accessories', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', 799.00, 60),
('Desk Organizer Tray', 'Minimal organizer tray for stationery, notes, gadgets, and tidy work desks.', 'Home', 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80', 699.00, 38),
('Cotton Bedsheet Set', 'Soft cotton bedsheet set with two pillow covers and breathable fabric.', 'Home', 'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=900&q=80', 1999.00, 24),
('Nonstick Cookware Set', 'Three-piece nonstick cookware set for easy daily cooking and cleaning.', 'Home', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80', 3299.00, 17),
('Denim Jacket', 'Classic denim jacket with a structured fit and durable metal buttons.', 'Fashion', 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=900&q=80', 2499.00, 20),
('Casual Cotton Shirt', 'Breathable cotton shirt designed for workdays, weekends, and travel.', 'Fashion', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80', 1199.00, 42),
('Yoga Mat Comfort', 'Anti-slip yoga mat with comfortable cushioning and easy roll-up storage.', 'Fitness', 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80', 999.00, 36),
('Adjustable Dumbbell Pair', 'Space-saving adjustable dumbbells for strength workouts at home.', 'Fitness', 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80', 4599.00, 14),
('Travel Trolley Bag', 'Lightweight hard-shell trolley bag with smooth wheels and secure compartments.', 'Travel', 'https://images.unsplash.com/photo-1553531384-cc64ac80f931?auto=format&fit=crop&w=900&q=80', 5499.00, 19),
('Weekend Duffel Bag', 'Spacious duffel bag with sturdy handles, shoe pocket, and travel-friendly size.', 'Travel', 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=900&q=80', 1799.00, 26),
('Reading Table Lamp', 'Compact reading lamp with flexible neck, soft light, and low power usage.', 'Home', 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80', 999.00, 31);

INSERT INTO orders (user_id, total_price, status) VALUES
(2, 13198.00, 'Processing');

INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
(1, 1, 1, 10999.00),
(1, 3, 1, 2199.00);
