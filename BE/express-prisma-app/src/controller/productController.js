const multer = require('multer');
const path = require('path');
const fs = require('fs');
const productModel = require('../model/productModel');
const validateProduct = require('../validation/validateProduct');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/product'); // Thư mục lưu trữ tệp hình ảnh (phải tạo sẵn)
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    },
});
// const upload = multer({ storage });
const upload = multer({ storage }).array('image', 3);
const createProduct = async (req, res) => {
    const userId = req.user.userId;
    const images = req.files || [];
    try {
        const data = req.body;
        const errors = validateProduct(data, images);
        if (Object.keys(errors).length > 0) {
            if (images.length > 0) {
                images.forEach(image => {
                    fs.unlinkSync(image.path)
                });
            }
            return res.status(400).json(errors);
        }
        data.image = images ? images.map(file => file.path) : [];
        data.image = JSON.stringify(data.image);
        const dataAdd = ({
            id_user: userId,
            name: data.name,
            price: parseFloat(data.price),
            id_category: parseInt(data.id_category),
            id_brand: parseInt(data.id_brand),
            status: parseInt(data.status),
            sale: parseInt(data.status) === 0 ? parseInt(data.sale) : null,
            company: data.company,
            image: data.image,
            detail: data.detail
        });
        console.log(dataAdd);
        const product = await productModel.createProduct(dataAdd);
        res.json(product);
    } catch (error) {
        images.forEach(image => {
            fs.unlinkSync(image.path)
        });
        return res.status(500).json('Lỗi: ' + error);
    }
}
const getProductList = async (req, res) => {
    const id = parseInt(req.user.userId);
    const data = await productModel.getProductList(id);
    res.json(data);
}
const updateProductById = async (req, res) => {
    const newImages = req.files || [];
    const cleanupNewImages = () => {
        if (newImages.length > 0) {
            newImages.forEach(file => fs.unlinkSync(file.path));
        }
    };
    try {
        const productId = parseInt(req.params.id);
        const productIdToken = parseInt(req.user.userId);
        const data = req.body;
        const existingProductById = await productModel.findProductById(productId);
        if (!existingProductById) {
            cleanupNewImages();
            return res.status(404).json({ error: 'không tìm thấy product' })
        }
        if (existingProductById.id_user !== productIdToken) {
            cleanupNewImages();
            return res.status(403).json({ error: 'Bạn không có quyền chỉnh sửa sản phẩm' });
        }
        const errors = validateProduct(data, newImages, true);
        if (Object.keys(errors).length > 0) {
            cleanupNewImages();
            return res.status(400).json(errors);
        }
        //Xử lý xoá ảnh củ
        const imageDelete = data.imageDelete ? JSON.parse(data.imageDelete) : [];
        const oldImage = JSON.parse(existingProductById.image || '[]');
        if (imageDelete.length > 0) {
            imageDelete.forEach(imagePathToDelete => {
                if (fs.existsSync(imagePathToDelete)) {
                    fs.unlinkSync(imagePathToDelete);
                }
            });
        }
        const remainingOldImages = oldImage.filter(image => !imageDelete.includes(image));
        const newImagePaths = newImages ? newImages.map(image => image.path) : [];
        const finalImages = [...remainingOldImages, ...newImagePaths];
        if (finalImages.length === 0) {
            return res.status(400).json({ image: 'Tối thiểu là 1 ảnh' });
        }
        if (finalImages.length > 3) {
            cleanupNewImages();
            return res.status(400).json({ image: 'Chỉ cho phép tối đa 3 ảnh' });
        }
        const dataToUpdate = {
            name: data.name,
            price: parseFloat(data.price),
            id_category: parseInt(data.id_category),
            id_brand: parseInt(data.id_brand),
            status: parseInt(data.status),
            company: data.company,
            detail: data.detail,
            image: JSON.stringify(finalImages),
            sale: (parseInt(data.status) === 0 && data.sale) ? parseInt(data.sale) : null,
        };

        // --- BƯỚC 7: GỌI MODEL ĐỂ CẬP NHẬT DATABASE ---
        const updatedProduct = await productModel.updateProductById(dataToUpdate, productId);

        res.json({ message: "Cập nhật sản phẩm thành công", product: updatedProduct });

    } catch (error) {
        console.error("Lỗi khi cập nhật sản phẩm:", error);
        // Nếu có bất kỳ lỗi nào xảy ra, cũng phải xóa các file MỚI đã upload
        if (newImages.length > 0) {
            newImages.forEach(file => fs.unlinkSync(file.path));
        }
        res.status(500).json({ error: "Đã có lỗi xảy ra phía server." });
    }
}
const findProductById = async (req, res) => {
    const productId = parseInt(req.params.id);
    const data = await productModel.findProductById(productId);
    res.json(data);
}
const deleteProduct = async (req, res) => {
    try {
        // ✅ Sửa lỗi nhỏ: req.params.id, không phải req.param.id
        const productId = parseInt(req.params.id);
        const requesterUserId = req.user.userId;
        const product = await productModel.findProductById(productId);
        if (!product) {
            return res.status(404).json({ error: 'Không tìm thấy sản phẩm.' });
        }
        if (product.id_user !== requesterUserId) {
            return res.status(403).json({ error: 'Bạn không có quyền xóa sản phẩm này.' });
        }
        const imagePaths = JSON.parse(product.image || '[]');
        if (imagePaths.length > 0) {
            imagePaths.forEach(path => {
                try {
                    if (fs.existsSync(path)) {
                        fs.unlinkSync(path);
                    }
                } catch (err) {
                    console.error(`Lỗi khi xóa file ${path}:`, err);
                }
            });
        }
        await productModel.deleteProduct(productId);
        return res.json({ message: 'Đã xoá sản phẩm thành công' });
    } catch (error) {
        console.error("Lỗi khi xóa sản phẩm:", error);
        return res.status(500).json({ error: 'Đã xảy ra lỗi khi xoá' });
    }
};

module.exports = {
    upload,
    createProduct,
    getProductList,
    updateProductById,
    findProductById,
    deleteProduct
}