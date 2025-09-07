const homeModel = require('../model/homeModel');

const getProductHome = async (req, res) => {
    const data = await homeModel.getProductHome(6);
    res.json(data);
}
const getProductById = async (req, res) => {
    const id = parseInt(req.params.id);
    const data = await homeModel.getProductById(id);
    res.json(data);
}
const getCartDetails = async (req, res) => {
    try {
        const { productIds } = req.body;

        if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
            return res.json([]); // Trả về mảng rỗng nếu không có ID nào được gửi lên
        }
        const safeProductIds = productIds.map(id => parseInt(id)).filter(id => !isNaN(id));

        // 3. Gọi model để lấy dữ liệu
        const products = await homeModel.findProductsByIds(safeProductIds);
        res.json(products);

    } catch (error) {
        console.error("Lỗi khi lấy thông tin giỏ hàng:", error);
        res.status(500).json({ error: "Đã có lỗi xảy ra phía server." });
    }
};
module.exports = {
    getProductHome,
    getProductById,
    getCartDetails
}