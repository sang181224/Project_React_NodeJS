const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const createComment = async (data) => {
    return await prisma.comment.create({ data });
}
const findCommentByUserAndBlog = async (id_user, id_blog) => {
    return await prisma.comment.findFirst({
        where: {
            id_blog,
            id_user,
            level: 0
        }
    })
}
const findCurrentUser = async (id) => {
    return await prisma.user.findUnique({ where: { id } })
}
const getCommentList = async () => {
    return await prisma.comment.findMany();
}
module.exports = {
    createComment,
    findCommentByUserAndBlog,
    findCurrentUser,
    getCommentList
}