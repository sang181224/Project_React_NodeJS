-- AddForeignKey
ALTER TABLE `User` ADD CONSTRAINT `User_id_country_fkey` FOREIGN KEY (`id_country`) REFERENCES `Country`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
