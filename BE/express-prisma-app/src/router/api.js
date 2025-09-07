const express = require('express');
const router = express.Router();
const adminController = require('../controller/adminController');
const blogController = require('../controller/blogController');
const countryController = require('../controller/countryController');
const categoryController = require('../controller/categoryController');
const brandController = require('../controller/brandController');
const memberController = require('../controller/memberController');
const commentController = require('../controller/commentController');
const productController = require('../controller/productController');
const homeController = require('../controller/homeController');
const requireAuth = require('../middleware/requireAuth');
const requireAdmin = require('../middleware/requireAdmin');

//Admin auth
router.post('/admin/user/register', adminController.upload, adminController.createAdmin);
router.post('/admin/user/login', adminController.loginAdmin);
router.get('/admin/user/show', requireAuth, adminController.getAdminById);
router.put('/admin/user/update/:id', requireAuth, adminController.upload, adminController.updateAdminById);
//Admin Blog
router.post('/admin/blog/add', requireAuth, blogController.upload, blogController.createBlog);
router.put('/admin/blog/edit/:id', requireAuth, blogController.upload, blogController.updateBlogById);
router.delete('/admin/blog/delete/:id', requireAuth, blogController.deleteBlogById);
router.get('/admin/blog/list', blogController.getBlogList);
//Admin Country
router.post('/admin/country/add', requireAuth, countryController.addCountry);
router.put('/admin/country/edit/:id', requireAuth, countryController.editCountry);
router.delete('/admin/country/delete/:id', requireAuth, countryController.deleteCountry);
router.get('/admin/country/list', countryController.getCountryList);
//Admin Category
router.post('/admin/category/add', requireAuth, categoryController.addCategory);
router.put('/admin/category/edit/:id', requireAuth, categoryController.editCategory);
router.delete('/admin/category/delete/:id', requireAuth, categoryController.deleteCategory);
router.get('/admin/category/list', categoryController.getCategoryList);
//Admin Brand
router.post('/admin/brand/add', requireAuth, brandController.addBrand);
router.put('/admin/brand/edit/:id', requireAuth, brandController.editBrand);
router.delete('/admin/brand/delete/:id', requireAuth, brandController.deleteBrand);
router.get('/admin/brand/list', brandController.getBrandList);
//Member Auth
router.post('/member/register', memberController.upload, memberController.createMember);
router.post('/member/login', memberController.loginMember);
router.get('/member/show', requireAuth, memberController.getMemberById);
router.put('/member/update', requireAuth, memberController.upload, memberController.updateMemberById);
// router.put('/member/update/')

//Member Blog
router.get('/blog/detail/:id', blogController.getBlogById);
//Comment
router.post('/blog/detail/comment/:id', requireAuth, commentController.createComment);
//product
router.post('/account/product/add', requireAuth, productController.upload, productController.createProduct);
router.get('/account/product/list',requireAuth, productController.getProductList);
router.put('/account/product/edit/:id', requireAuth, productController.upload, productController.updateProductById);
router.get('/account/product/:id', requireAuth, productController.findProductById);
router.delete('/account/product/delete/:id', requireAuth, productController.deleteProduct);
//Home
router.get('/product/list', homeController.getProductHome);
router.get('/member/product/detail/:id', homeController.getProductById);
router.post('/product/cart', homeController.getCartDetails);
module.exports = router;