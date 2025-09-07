function validateBlog(data, file, isEdit = false) {
    const errors = {};
    if (!data.title) {
        errors.title = 'Vui lòng nhập tiêu đề';
    }
    if (!data.description) {
        errors.description = 'Vui lòng nhập mô tả';
    }
    if (!data.content) {
        errors.content = 'Vui lòng nhập nội dung';
    }
    if (!file && !isEdit) {
        errors.image = 'Vui lòng chọn ảnh';
    }
    if (file) {
        const allowedFormat = ['image/png', 'image/gif', 'image/jpeg'];
        const maxSize = 1024 * 1024;
        if (!allowedFormat.includes(file.mimetype)) {
            errors.image = 'Định dạng file không hợp lệ';
        }
        if (file.size > maxSize) {
            errors.image = 'Dung lượng file quá lớn, vui lòng chọn file < 1MB';
        }
    }
    return errors;
}
module.exports = validateBlog;