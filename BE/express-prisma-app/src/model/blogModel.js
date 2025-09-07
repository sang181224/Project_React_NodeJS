const { PrismaClient } = require("../generated/client");
const prisma = new PrismaClient();

const createBlog = async (data) => {
    return prisma.blog.create({ data });
}
const updateBlogById = async (data, id) => {
    return prisma.blog.update({ where: { id }, data });
}
const deleteBlogById = async (id) => {
    return prisma.blog.delete({ where: { id } });
}
const getBlogList = async () => {
    return prisma.blog.findMany();
}
const getBlogById = async (id) => {
    return prisma.blog.findUnique(
        {
            where: { id },
            include: {
                comment: true
            }
        });
}
const findBlogById = async (id) => {
    return prisma.blog.findUnique({ where: { id } })
}
module.exports = {
    createBlog,
    updateBlogById,
    deleteBlogById,
    getBlogList,
    getBlogById,
    findBlogById
}