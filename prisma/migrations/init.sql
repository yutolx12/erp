-- Complete initial schema migration matching prisma/schema.prisma

SET FOREIGN_KEY_CHECKS=0;

CREATE TABLE `Role` (
  `id` varchar(36) NOT NULL,
  `name` varchar(191) NOT NULL,
  `description` text,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Role_name_key` (`name`)
);

CREATE TABLE `User` (
  `id` varchar(36) NOT NULL,
  `email` varchar(191) NOT NULL,
  `password` varchar(191) NOT NULL,
  `fullName` varchar(191) NOT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` datetime DEFAULT NULL,
  `createdBy` varchar(36) DEFAULT NULL,
  `updatedBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`)
);

CREATE TABLE `UserRole` (
  `id` varchar(36) NOT NULL,
  `userId` varchar(36) NOT NULL,
  `roleId` varchar(36) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `UserRole_userId_idx` (`userId`),
  KEY `UserRole_roleId_idx` (`roleId`),
  CONSTRAINT `UserRole_user_fk` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE,
  CONSTRAINT `UserRole_role_fk` FOREIGN KEY (`roleId`) REFERENCES `Role` (`id`) ON DELETE CASCADE
);

CREATE TABLE `RefreshToken` (
  `id` varchar(36) NOT NULL,
  `userId` varchar(36) NOT NULL,
  `token` varchar(255) NOT NULL,
  `expiresAt` datetime NOT NULL,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `RefreshToken_token_key` (`token`),
  KEY `RefreshToken_userId_idx` (`userId`),
  CONSTRAINT `RefreshToken_user_fk` FOREIGN KEY (`userId`) REFERENCES `User` (`id`) ON DELETE CASCADE
);

CREATE TABLE `Employee` (
  `id` varchar(36) NOT NULL,
  `employeeId` varchar(191) NOT NULL,
  `fullName` varchar(191) NOT NULL,
  `email` varchar(191) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `position` varchar(191) DEFAULT NULL,
  `department` varchar(191) DEFAULT NULL,
  `joinDate` datetime DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` datetime DEFAULT NULL,
  `createdBy` varchar(36) DEFAULT NULL,
  `updatedBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Employee_employeeId_key` (`employeeId`),
  UNIQUE KEY `Employee_email_key` (`email`)
);

CREATE TABLE `RawMaterial` (
  `id` varchar(36) NOT NULL,
  `code` varchar(191) NOT NULL,
  `name` varchar(191) NOT NULL,
  `category` varchar(191) DEFAULT NULL,
  `unit` varchar(50) NOT NULL,
  `currentStock` double NOT NULL DEFAULT 0,
  `minimumStock` double NOT NULL DEFAULT 0,
  `price` decimal(12,2) NOT NULL DEFAULT 0.00,
  `status` varchar(50) NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` datetime DEFAULT NULL,
  `createdBy` varchar(36) DEFAULT NULL,
  `updatedBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `RawMaterial_code_key` (`code`)
);

CREATE TABLE `MaterialTransaction` (
  `id` varchar(36) NOT NULL,
  `materialId` varchar(36) NOT NULL,
  `type` varchar(32) NOT NULL,
  `quantity` double NOT NULL,
  `reference` varchar(255) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `MaterialTransaction_materialId_idx` (`materialId`),
  CONSTRAINT `MaterialTransaction_material_fk` FOREIGN KEY (`materialId`) REFERENCES `RawMaterial` (`id`) ON DELETE CASCADE
);

CREATE TABLE `Product` (
  `id` varchar(36) NOT NULL,
  `code` varchar(191) NOT NULL,
  `name` varchar(191) NOT NULL,
  `category` varchar(191) DEFAULT NULL,
  `unit` varchar(50) NOT NULL,
  `stock` double NOT NULL DEFAULT 0,
  `price` decimal(12,2) NOT NULL DEFAULT 0.00,
  `status` varchar(50) NOT NULL DEFAULT 'ACTIVE',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` datetime DEFAULT NULL,
  `createdBy` varchar(36) DEFAULT NULL,
  `updatedBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Product_code_key` (`code`)
);

CREATE TABLE `ProductStockMovement` (
  `id` varchar(36) NOT NULL,
  `productId` varchar(36) NOT NULL,
  `type` varchar(50) NOT NULL,
  `quantity` double NOT NULL,
  `reference` varchar(255) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `ProductStockMovement_productId_idx` (`productId`),
  CONSTRAINT `ProductStockMovement_product_fk` FOREIGN KEY (`productId`) REFERENCES `Product` (`id`) ON DELETE CASCADE
);

CREATE TABLE `ProductionOrder` (
  `id` varchar(36) NOT NULL,
  `orderNumber` varchar(191) NOT NULL,
  `productId` varchar(36) NOT NULL,
  `quantityTarget` double NOT NULL,
  `startDate` datetime DEFAULT NULL,
  `dueDate` datetime DEFAULT NULL,
  `assignedStaff` varchar(36) DEFAULT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'QUEUED',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deletedAt` datetime DEFAULT NULL,
  `createdBy` varchar(36) DEFAULT NULL,
  `updatedBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `ProductionOrder_orderNumber_key` (`orderNumber`),
  KEY `ProductionOrder_productId_idx` (`productId`),
  CONSTRAINT `ProductionOrder_product_fk` FOREIGN KEY (`productId`) REFERENCES `Product` (`id`) ON DELETE RESTRICT
);

CREATE TABLE `ProductionResult` (
  `id` varchar(36) NOT NULL,
  `productionOrderId` varchar(36) NOT NULL,
  `actualQuantity` double NOT NULL,
  `defectQuantity` double NOT NULL DEFAULT 0,
  `notes` text DEFAULT NULL,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `ProductionResult_productionOrderId_idx` (`productionOrderId`),
  CONSTRAINT `ProductionResult_order_fk` FOREIGN KEY (`productionOrderId`) REFERENCES `ProductionOrder` (`id`) ON DELETE CASCADE
);

CREATE TABLE `Shipment` (
  `id` varchar(36) NOT NULL,
  `shipmentNumber` varchar(191) NOT NULL,
  `productId` varchar(36) NOT NULL,
  `quantity` double NOT NULL,
  `destination` varchar(255) DEFAULT NULL,
  `date` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Shipment_shipmentNumber_key` (`shipmentNumber`),
  KEY `Shipment_productId_idx` (`productId`),
  CONSTRAINT `Shipment_product_fk` FOREIGN KEY (`productId`) REFERENCES `Product` (`id`) ON DELETE RESTRICT
);

CREATE TABLE `Report` (
  `id` varchar(36) NOT NULL,
  `name` varchar(191) NOT NULL,
  `type` varchar(100) NOT NULL,
  `payload` json NOT NULL,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `createdBy` varchar(36) DEFAULT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE `AuditLog` (
  `id` varchar(36) NOT NULL,
  `entity` varchar(191) NOT NULL,
  `entityId` varchar(191) DEFAULT NULL,
  `action` varchar(191) NOT NULL,
  `payload` json DEFAULT NULL,
  `userId` varchar(36) DEFAULT NULL,
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);

SET FOREIGN_KEY_CHECKS=1;
