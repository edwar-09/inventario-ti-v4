CREATE DATABASE IF NOT EXISTS inventario_ti CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE inventario_ti;

CREATE TABLE IF NOT EXISTS activos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(30) NOT NULL UNIQUE,
  tipo VARCHAR(40) NOT NULL,
  marca VARCHAR(60),
  modelo VARCHAR(60),
  serie VARCHAR(80),
  estado ENUM('Disponible','Asignado','En reparación','De baja') NOT NULL DEFAULT 'Disponible',
  responsable VARCHAR(100),
  area VARCHAR(80),
  fecha_compra DATE NULL,
  observaciones TEXT,
  creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  rol ENUM('admin','tecnico') NOT NULL DEFAULT 'tecnico',
  creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
