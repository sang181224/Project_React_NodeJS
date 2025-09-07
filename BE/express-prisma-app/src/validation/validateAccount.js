const validateAccount = (data, avatarFile, isEdit = true) => {
    const errors = {};
    if (!data.name) {
        errors.name = 'Vui lòng nhập tên';
    }
    if (!data.email) {
        errors.email = 'Vui lòng nhập email';
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            errors.email = 'Email không hợp lệ';
        }
    }
    if (!data.password) {
        errors.password = 'Vui lòng nhập password';
    }
    if (!data.phone) {
        errors.phone = 'Vui lòng nhập số điện thoại';
    } else {
        const phoneRegex = /^\d+$/;
        if (!phoneRegex.test(data.phone)) {
            errors.phone = 'Số điện thoại không hợp lệ';
        }
    }
    if (!data.address) {
        errors.address = 'Vui lòng nhập địa chỉ';
    }
    if (!data.id_country) {
        errors.id_country = 'Vui lòng nhập id country';
    }
    if(!avatarFile && !isEdit){
        errors.avatar = 'Vui lòng upload avatar';
    }
    if (avatarFile) {
        const allowedFormat = ['image/jpeg', 'image/png', 'image/gif'];
        const maxSize = 1024 * 1024;
        if (!allowedFormat.includes(avatarFile.mimetype)) {
            errors.avatar = 'Định dạng file không hợp lệ, chỉ nhận JPEG, PNG, GIF';
        }
        if (avatarFile.size > maxSize) {
            errors.avatar = 'Dung lượng file quá lớn, vui lòng chọn file có dung lượng nhỏ hơn 1MB';
        }
    }
    return errors;
}
module.exports = validateAccount;