const multer = require('multer');
const path = require('path');
const fs = require('fs');
const blogModel = require('../model/blogModel');
const validateBlog = require('../validation/validateBlog');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/blog'); // Thư mục lưu trữ tệp hình ảnh (phải tạo sẵn)
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    },
});
// const upload = multer({ storage });
const upload = multer({ storage }).single('image');
const createBlog = async (req, res) => {
    try {
        const data = req.body;
        const image = req.file;
        const errors = validateBlog(data, image, false);
        if (Object.keys(errors).length > 0) {
            if (image) {
                fs.unlinkSync(image.path);
            }
            return res.status(400).json(errors);
        }
        data.image = image ? image.path : '';
        const blog = await blogModel.createBlog(data);
        console.log(blog);
        res.json(blog);
    } catch (error) {
        return res.status(500).json({ message: "Lỗi rồi" });
    }
}
const updateBlogById = async (req, res) => {
    const blogId = parseInt(req.params.id);
    const newImage = req.file;
    try {
        const data = req.body;
        const existingBlog = await blogModel.findBlogById(blogId);
        const errors = validateBlog(data, newImage, true);
        if (Object.keys(errors).length > 0) {
            if (newImage) {
                fs.unlinkSync(newImage.path);
            }
            return res.status(400).json(errors);
        }
        if (!existingBlog) {
            if (newImage) {
                fs.unlinkSync(newImage.path);
            }
            return res.status(404).json({ error: 'Không tìm thấy blog.' })
        }
        let finalImagePath = existingBlog.image;
        if (newImage) {
            if (existingBlog.image && fs.existsSync(existingBlog.image)) {
                fs.unlinkSync(existingBlog.image);
            }
            finalImagePath = newImage.path;
        }
        const dataToUpdate = {
            title: data.title,
            description: data.description,
            content: data.content,
            image: finalImagePath
        }
        const blog = await blogModel.updateBlogById(dataToUpdate, blogId);
        return res.json({ message: 'Đã cập nhật thành công', blog });
    } catch (error) {
        if (newImage) {
            fs.unlinkSync(newImage.path);
        }
        return res.status(500).json({ message: 'Đã có lỗi xảy ra ở server' })
    }
}
const deleteBlogById = async (req, res) => {
    try {
        const blogId = parseInt(req.params.id);
        const requesterUserId = req.user.userId;
        const blog = await blogModel.findBlogById(blogId);
        if (!blog) {
            return res.status(404).json({ error: 'Không tìm thấy bài viết.' });
        }
        const imagePath = blog.image;
        if (imagePath && fs.existsSync(imagePath)) {
            try {
                fs.unlinkSync(imagePath);
            } catch (err) {
                console.error(`Lỗi khi xóa file ${imagePath}:`, err);
            }
        }
        await blogModel.deleteBlogById(blogId);
        return res.json({ message: 'Đã xoá bài viết thành công' });
    } catch (error) {
        console.error("Lỗi khi xóa bài viết:", error);
        return res.status(500).json({ message: 'Đã xảy ra lỗi khi xoá' });
    }
};
const getBlogList = async (req, res) => {
    const blogList = await blogModel.getBlogList();
    res.json(blogList);
}
const getBlogById = async (req, res) => {
    const id = parseInt(req.params.id);
    const blog = await blogModel.getBlogById(id);
    res.json(blog);

}
module.exports = {
    upload,
    createBlog,
    updateBlogById,
    deleteBlogById,
    getBlogList,
    getBlogById
}