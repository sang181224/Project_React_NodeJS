/*
  Warnings:

  - You are about to drop the column `coutry` on the `user` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `user` DROP COLUMN `coutry`,
    ADD COLUMN `country` VARCHAR(191) NULL;
