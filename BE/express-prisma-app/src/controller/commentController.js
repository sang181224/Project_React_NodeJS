const commentModel = require('../model/commentModel')
const createComment = async (req, res) => {
    const data = req.body;
    console.log("data comment: ", data)
    const id_blog = parseInt(req.params.id);
    const id_user = req.user.userId;
    if (!data.comment || data.comment.trim() === '') {
        return res.status(400).json({ error: 'Nội dung không được để trống' });
    }
    if (!data.parentId) {
        const existingComment = await commentModel.findCommentByUserAndBlog(id_user, id_blog);
        if (existingComment) {
            return res.status(409).json({ error: 'Bạn chỉ được bình luận 1 lần' });
        }
    }
    const currentUser = await commentModel.findCurrentUser(id_user);
    if (!currentUser) {
        return res.status(404).json({ error: 'Không tìm thấy người dùng' })
    }
    const dataToServer = {
        id_blog: id_blog,
        id_user: id_user,
        name_user: currentUser.name,
        level: data.parentId ? parseInt(data.parentId) : 0,
        comment: data.comment,
        image_user: currentUser.avatar
    }
    const newComment = await commentModel.createComment(dataToServer);
    res.json(newComment);
}
module.exports = {
    createComment,
}
