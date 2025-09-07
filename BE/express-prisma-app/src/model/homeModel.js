const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const getProductHome = (limit = 6) => {
    return prisma.product.findMany({
        take: limit
    })
}
const getProductById = (id) => {
    return prisma.product.findUnique({ where: { id } })
}
const findProductsByIds = async (productIds) => {
    return prisma.product.findMany({
        where: {
            id: {
                in: productIds
            }
        }
    });
}
module.exports = {
    getProductHome,
    getProductById,
    findProductsByIds
}