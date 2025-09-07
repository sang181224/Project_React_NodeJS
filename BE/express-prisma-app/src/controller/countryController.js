const countryModel = require('../model/countryModel');
const addCountry = async (req, res) => {
    const data = req.body;
    if (!data.name) {
        return res.status(400).json({ message: 'Vui lòng nhập name' });
    }
    const country = await countryModel.createCountry(data);
    res.json(country);
}
const editCountry = async (req, res) => {
    const idCountry = parseInt(req.params.id);
    const data = req.body;
    if (!data.name) {
        return res.status(400).json({ message: 'Vui lòng nhập name' });
    }
    console.log(data);
    const country = await countryModel.editCountry(data, idCountry);
    res.json({ message: 'Đã cập nhật thành công: ', country });
}
const deleteCountry = async(req, res) => {
    const idCountry = parseInt(req.params.id);
    await countryModel.deleteCountry(idCountry);
    res.json({message: 'Xoá thành công'});
}
const getCountryList = async(req, res) => {
    const data = await countryModel.getCountryList();
    res.json(data);
}
module.exports = {
    addCountry,
    editCountry,
    deleteCountry,
    getCountryList
}