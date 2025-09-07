const { PrismaClient } = require('../generated/client')
const prisma = new PrismaClient();


const createProduct = async (data) => {
    return prisma.product.create({ data });
}
const getProductList = async (id) => {
    return prisma.product.findMany({ where: { id_user: id } });
}
const updateProductById = async (data, id) => {
    return prisma.product.update({ where: { id }, data });
}
const findProductById = (id) => {
    return prisma.product.findUnique({ where: { id } });
}
const deleteProduct = (id) => {
    return prisma.product.delete({ where: { id } });
}
module.exports = {
    createProduct,
    getProductList,
    updateProductById,
    findProductById,
    deleteProduct
}