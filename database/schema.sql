CREATE DATABASE IF NOT EXISTS queryflow;
USE queryflow;

CREATE TABLE IF NOT EXISTS products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  stock_quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  customer_name VARCHAR(120) NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  order_date DATE NOT NULL,
  status VARCHAR(30) NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, category, stock_quantity, unit_price) VALUES
('Wireless Mouse', 'Electronics', 8, 599.00),
('Notebook', 'Stationery', 120, 45.00),
('USB-C Hub', 'Electronics', 5, 1499.00),
('Water Bottle', 'Accessories', 32, 299.00);

INSERT INTO orders (customer_name, product_id, quantity, order_date, status) VALUES
('Aarav', 1, 2, '2026-01-12', 'Delivered'),
('Diya', 2, 5, '2026-01-13', 'Processing'),
('Kabir', 3, 1, '2026-01-14', 'Delivered'),
('Meera', 4, 3, '2026-01-15', 'Shipped');
