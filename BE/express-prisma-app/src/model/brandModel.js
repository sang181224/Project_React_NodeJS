const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const createBrand = async (data) => {
    return prisma.brand.create({ data });
}
const editBrand = async (data, id) => {
    return prisma.brand.update({ where: { id }, data });
}
const deleteBrand = async (id) => {
    return prisma.brand.delete({ where: { id } });
}
const getBrandList = async () => {
    return prisma.brand.findMany();
}
module.exports = {
    createBrand,
    editBrand,
    deleteBrand,
    getBrandList
}