-- DropForeignKey
ALTER TABLE `user` DROP FOREIGN KEY `User_id_country_fkey`;

-- DropIndex
DROP INDEX `User_id_country_fkey` ON `user`;
