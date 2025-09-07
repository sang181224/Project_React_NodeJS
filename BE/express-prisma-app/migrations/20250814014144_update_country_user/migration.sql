/*
  Warnings:

  - You are about to drop the column `country` on the `user` table. All the data in the column will be lost.
  - Added the required column `id_country` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `user` DROP COLUMN `country`,
    ADD COLUMN `id_country` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_id_country_fkey` FOREIGN KEY (`id_country`) REFERENCES `Country`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
