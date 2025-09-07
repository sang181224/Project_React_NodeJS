function validateProduct(data, file, isEdit = false) {
    const error = {}
    if (!data.name) error.name = 'Vui lòng nhập name';
    if (!data.price) error.price = 'Vui lòng nhập giá';
    if (!data.id_category) error.id_category = 'Vui lòng chọn loại sản phẩm';
    if (!data.id_brand) error.id_brand = 'Vui lòng chọn thương hiệu';
    if (data.status === undefined || data.status === null) {
        error.status = 'Vui lòng chọn trạng thái';
    } else if (parseInt(data.status) === 0) {
        if (!data.sale) {
            error.sale = 'Vui lòng nhập sale';
        }
    }
    if (!data.company) error.company = 'Vui lòng nhập tên công ty';
    if (!data.detail) error.detail = 'Vui lòng nhập chi tiết';
    if (file.length === 0 && !isEdit) {
        error.image = 'Vui lòng chọn file';
    }
    if (file.length !== 0) {
        if (file.length > 3) {
            error.images = 'Chỉ được chọn tối đa 3 file';
        } else {
            const allowedFormat = ['image/png', 'image/gif', 'image/jpeg', 'image/jpg'];
            const maxSize = 1024 * 1024;
            const imageErrors = [];
            file.forEach((image, index) => {
                if (!allowedFormat.includes(image.mimetype)) {
                    imageErrors.push(`File ${index + 1} có định dạng không hợp lệ ( chỉ nhận file png, gif, jpeg)`);
                }
                if (image.size > maxSize) {
                    imageErrors.push(`File ${index + 1} có dung lượng quá lớn (> 1MB).`);
                }
            });
            if (imageErrors.length > 0) {
                error.images = imageErrors.join('\n');
            }
        }
    }
    return error;
}
module.exports = validateProduct;