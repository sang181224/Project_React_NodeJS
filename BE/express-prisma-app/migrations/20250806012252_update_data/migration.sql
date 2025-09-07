/*
  Warnings:

  - You are about to drop the column `create_at` on the `blog` table. All the data in the column will be lost.
  - You are about to drop the column `id_auth` on the `blog` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `blog` table. All the data in the column will be lost.
  - You are about to drop the column `created_at` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `user` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `blog` DROP FOREIGN KEY `Blog_id_auth_fkey`;

-- DropIndex
DROP INDEX `Blog_id_auth_fkey` ON `blog`;

-- AlterTable
ALTER TABLE `blog` DROP COLUMN `create_at`,
    DROP COLUMN `id_auth`,
    DROP COLUMN `updated_at`;

-- AlterTable
ALTER TABLE `user` DROP COLUMN `created_at`,
    DROP COLUMN `updated_at`;
