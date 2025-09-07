const brandModel = require('../model/brandModel');
const addBrand = async (req, res) => {
    const data = req.body;
    if (!data.name) {
        return res.status(400).json({ message: 'Vui lòng nhập name' });
    }
    const brand = await brandModel.createBrand(data);
    res.json(brand);
}
const editBrand = async (req, res) => {
    const idBrand = parseInt(req.params.id);
    const data = req.body;
    if (!data.name) {
        return res.status(400).json({ message: 'Vui lòng nhập name' });
    }
    console.log(data);
    const brand = await brandModel.editBrand(data, idBrand);
    res.json({ message: 'Đã cập nhật thành công: ', brand });
}
const deleteBrand = async(req, res) => {
    const idBrand = parseInt(req.params.id);
    await brandModel.deleteBrand(idBrand);
    res.json({message: 'Xoá thành công'});
}
const getBrandList = async(req, res) => {
    const data = await brandModel.getBrandList();
    res.json(data);
}
module.exports = {
    addBrand,
    editBrand,
    deleteBrand,
    getBrandList
}