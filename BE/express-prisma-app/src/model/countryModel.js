const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const createCountry = async (data) => {
    return prisma.country.create({ data });
}
const editCountry = async (data, id) => {
    return prisma.country.update({ where: { id }, data });
}
const deleteCountry = async (id) => {
    return prisma.country.delete({ where: { id } });
}
const getCountryList = async () => {
    return prisma.country.findMany();
}
module.exports = {
    createCountry,
    editCountry,
    deleteCountry,
    getCountryList
}