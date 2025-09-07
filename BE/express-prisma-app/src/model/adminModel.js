const bcryptjs = require('bcryptjs');
const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const createAdmin = async (data) => {
    console.log("Dữ liệu client là: ", data);
    return prisma.user.create({ data });
}
const checkEmail = async (data) => {
    let existingAdmin;
    if (!data.id) {
        existingAdmin = await prisma.user.findFirst({
            where: {
                email: data.email
            },
        });
    } else {
        existingAdmin = await prisma.user.findFirst({
            where: {
                email: data.email,
                id: { not: data.id }
            },
        });
    }

    const errors = {};
    if (existingAdmin) {
        errors.email = 'email đã tồn tại';
    }
    return errors;
}
const checkLoginAdmin = async (data) => {
    const existingAdmin = await prisma.user.findFirst({
        where: {
            email: data.email,
        },
    });
    if (!existingAdmin) {
        return false;
    }
    const passwordMatch = await bcryptjs.compare(data.password, existingAdmin.password);
    if (!passwordMatch) {
        return false;
    }
    return existingAdmin;
}
const getAdminById = async (id) => {
    return await prisma.user.findUnique({ where: { id } });
}
const updateAdminById = async (data, id) => {
    return await prisma.user.update({ where: { id }, data })
}
module.exports = {
    createAdmin,
    checkEmail,
    checkLoginAdmin,
    getAdminById,
    updateAdminById,
}