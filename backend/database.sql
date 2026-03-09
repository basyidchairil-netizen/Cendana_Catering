-- ========================================
-- CENDANA CATERING DATABASE SETUP
-- MySQL Database Schema
-- ========================================

-- Create database
CREATE DATABASE IF NOT EXISTS cendana_catering;
USE cendana_catering;

-- ========================================
-- TABLE: menus
-- ========================================
CREATE TABLE IF NOT EXISTS menus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kategori VARCHAR(100) NOT NULL,
    nama_menu VARCHAR(255) NOT NULL,
    harga DECIMAL(10, 2) NOT NULL DEFAULT 0,
    deskripsi TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================================
-- TABLE: orders
-- ========================================
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_pelanggan VARCHAR(255) NOT NULL,
    no_telepon VARCHAR(20),
    email VARCHAR(255),
    detail_custom JSON NOT NULL,
    total_harga DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'confirmed', 'processing', 'completed', 'cancelled') DEFAULT 'pending',
    catatan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================================
-- INSERT INITIAL MENU DATA
-- ========================================

-- Olahan Sapi
INSERT INTO menus (kategori, nama_menu, harga, deskripsi) VALUES 
('Olahan Sapi', 'Rendang', 35000, 'Daging sapi yang dimasak dengan santan dan rempah khas Padang'),
('Olahan Sapi', 'Dendeng Balado', 32000, 'Irisan daging sapi tipis dengan sambal merah'),
('Olahan Sapi', 'Dendeng Batokok', 33000, 'Dendeng yang dipukul dan disajikan dengan sambal hijau'),
('Olahan Sapi', 'Gulai Cincang', 30000, 'Daging sapi cincang dalam kuah gulai yang kaya rempah'),
('Olahan Sapi', 'Paru Goreng', 25000, 'Paru sapi yang digoreng crispy dengan bumbu gurih');

-- Olahan Ayam
INSERT INTO menus (kategori, nama_menu, harga, deskripsi) VALUES 
('Olahan Ayam', 'Ayam Pop', 28000, 'Ayam rebus dengan kuah kuning khas Padang'),
('Olahan Ayam', 'Gulai Ayam', 30000, 'Ayam dimasak dalam kuah gulai yang gurih'),
('Olahan Ayam', 'Ayam Bakar', 32000, 'Ayam bakar dengan Bumbu Rica khas Minang'),
('Olahan Ayam', 'Ayam Goreng Lado Mudo', 29000, 'Ayam goreng dengan sambal hijau pedas');

-- Seafood
INSERT INTO menus (kategori, nama_menu, harga, deskripsi) VALUES 
('Seafood', 'Ikan Asam Padeh', 38000, 'Ikan dalam kuah asam pedas khas Minang'),
('Seafood', 'Gulai Kepala Ikan Kakap', 45000, 'Kepala ikan kakap dalam kuah gulai yang lezat'),
('Seafood', 'Sambalado Udang', 40000, 'Udang dengan sambal merah khas Padang'),
('Seafood', 'Cumi Saus Hitam', 42000, 'Cumi-cumi dengan saus hitam yang gurih');

-- Khas Kaili (Sulteng)
INSERT INTO menus (kategori, nama_menu, harga, deskripsi) VALUES 
('Khas Kaili', 'Bubur Kaili', 20000, 'Bubur tradisional khas Kaili Sulawesi Tengah'),
('Khas Kaili', 'Uta Dada', 25000, 'Ikan pari bakar dengan bumbu khusus'),
('Khas Kaili', 'Penja', 22000, 'Makanan tradisional khas Kaili'),
('Khas Kaili', 'Duo', 23000, 'Makanan khas pasangan dari Kaili'),
('Khas Kaili', 'Ikan Palumara', 35000, 'Ikan bakar dengan ikan segar dari Sulteng'),
('Khas Kaili', 'Sayur Kelor (Uta Kelo)', 18000, 'Sayur kelor khas Kaili yang menyehatkan');

-- Pendamping
INSERT INTO menus (kategori, nama_menu, harga, deskripsi) VALUES 
('Pendamping', 'Gulai Nangka', 15000, 'Sayur nangka muda dalam kuah gulai'),
('Pendamping', 'Daun Singkong', 12000, 'Sayur daun singkong yang lezat'),
('Pendamping', 'Sambal Ijo', 8000, 'Sambal hijau pedas khas Padang'),
('Pendamping', 'Telur Dadar Padang', 10000, 'Telur dadar tebal dengan campuran oncom');

-- Karbohidrat
INSERT INTO menus (kategori, nama_menu, harga, deskripsi) VALUES 
('Karbohidrat', 'Nasi Putih', 5000, 'Nasi putih hangat'),
('Karbohidrat', 'Bubur', 6000, 'Bubur nasi yang lembut');

-- ========================================
-- VIEW: Get all menus grouped by category
-- ========================================
CREATE OR REPLACE VIEW menus_by_category AS
SELECT 
    kategori,
    JSON_ARRAYAGG(
        JSON_OBJECT(
            'id', id,
            'nama_menu', nama_menu,
            'harga', harga,
            'deskripsi', deskripsi,
            'is_available', is_available
        )
    ) as items
FROM menus
WHERE is_available = TRUE
GROUP BY kategori;

-- ========================================
-- STORED PROCEDURE: Create new order
-- ========================================
DELIMITER //
CREATE PROCEDURE IF NOT EXISTS create_order(
    IN p_nama_pelanggan VARCHAR(255),
    IN p_no_telepon VARCHAR(20),
    IN p_email VARCHAR(255),
    IN p_detail_custom JSON,
    IN p_total_harga DECIMAL(10, 2),
    IN p_catatan TEXT
)
BEGIN
    INSERT INTO orders (nama_pelanggan, no_telepon, email, detail_custom, total_harga, catatan, status)
    VALUES (p_nama_pelanggan, p_no_telepon, p_email, p_detail_custom, p_total_harga, p_catatan, 'pending');
    
    SELECT LAST_INSERT_ID() as order_id;
END //
DELIMITER ;

-- ========================================
-- STORED PROCEDURE: Get order by ID
-- ========================================
DELIMITER //
CREATE PROCEDURE IF NOT EXISTS get_order_by_id(IN p_id INT)
BEGIN
    SELECT 
        id,
        nama_pelanggan,
        no_telepon,
        email,
        detail_custom,
        total_harga,
        status,
        catatan,
        created_at,
        updated_at
    FROM orders
    WHERE id = p_id;
END //
DELIMITER ;
