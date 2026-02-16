import DB from './config/database.js';


(async () => {
  await DB.query(`
      CREATE TABLE IF NOT EXISTS users
      (
        id           INT AUTO_INCREMENT PRIMARY KEY,
        username     VARCHAR(100) NOT NULL UNIQUE,
        email        VARCHAR(255) NOT NULL UNIQUE,
        password     VARCHAR(255) NOT NULL,
        created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
          PRIMARY KEY (id)
      );


      CREATE TABLE IF NOT EXISTS restaurants
      (
        id           INT AUTO_INCREMENT PRIMARY KEY,
        name         VARCHAR(255) NOT NULL,
        description  TEXT,
        cuisine_type VARCHAR(100),
        address      VARCHAR(255) NOT NULL,
        latitude     DECIMAL(10,8) NOT NULL,
        longitude    DECIMAL(11,8) NOT NULL,
        location     POINT NOT NULL SRID 4326,
        rating       DECIMAL(2,1) DEFAULT 0,
        price_range  ENUM('$','$$','$$$','$$$$') DEFAULT '$$',
        phone        VARCHAR(20),
        is_open      BOOLEAN DEFAULT true,
        created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_lat_lng (latitude, longitude),
        SPATIAL INDEX idx_location (location)
        );



      CREATE TABLE IF NOT EXISTS products
      (
        id            INT AUTO_INCREMENT PRIMARY KEY,
        restaurant_id INT NOT NULL,
        name          VARCHAR(255) NOT NULL,
        description   TEXT,
        price         DECIMAL(10,2) NOT NULL,
        category      VARCHAR(100),
        is_available  BOOLEAN DEFAULT true,
        created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE
        );

  `);
})();
