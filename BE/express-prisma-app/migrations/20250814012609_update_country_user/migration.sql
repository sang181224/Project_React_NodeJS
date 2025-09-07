/*
  Warnings:

  - You are about to drop the column `id_country` on the `user` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `user` DROP FOREIGN KEY `User_id_country_fkey`;

-- DropIndex
DROP INDEX `User_id_country_fkey` ON `user`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `id_country`,
    ADD COLUMN `coutry` VARCHAR(191) NULL;
