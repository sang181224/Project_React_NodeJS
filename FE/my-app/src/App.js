import { Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import BlogListMember from './components/member/blog/BlogListMember';
import BlogDetail from './components/member/blog/BlogDetail';
import ProductAdd from './components/member/product/ProductAdd';
import FullWidthLayout from './components/layout/FullWidthLayout';
import Register from './components/admin/Register';
import Show from './components/admin/Show';
import Update from './components/admin/Update';
import BlogList from './components/admin/blog/BlogList';
import BlogEdit from './components/admin/blog/BlogEdit';
import BlogAdd from './components/admin/blog/BlogAdd';
import CountryAdd from './components/admin/country/CountryAdd';
import CountryList from './components/admin/country/CountryList';
import CountryEdit from './components/admin/country/CountryEdit';
import CategoryAdd from './components/admin/category/CategoryAdd';
import CategoryList from './components/admin/category/CategoryList';
import CategoryEdit from './components/admin/category/CategoryEdit';
import BrandAdd from './components/admin/brand/BrandAdd';
import BrandList from './components/admin/brand/BrandList';
import BrandEdit from './components/admin/brand/BrandEdit';
import RegisterMember from './components/member/RegisterMember';
import LoginMember from './components/member/LoginMember';
import UpdateMember from './components/member/UpdateMember';
import Login from './components/admin/Login';
import ProductList from './components/member/product/ProductList';
import ProductUpdate from './components/member/product/ProductUpdate';
import Home from './components/member/home/Home';
import Cart from './components/member/home/Cart';
import ProductDetail from './components/member/home/ProductDetail';

function App(props) {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Home */}
        <Route path='member/home' element={<Home />} />
        <Route path='member/product/detail/:id' element={<ProductDetail />} />

        {/* Blog */}
        <Route path='member/blog/list' element={<BlogListMember />} />
        <Route path='member/blog/detail/:id' element={<BlogDetail />} />
        {/* Product */}
        <Route path='account/product/add' element={<ProductAdd />} />
        <Route path='account/product/list' element={<ProductList />} />
        <Route path='account/product/edit/:id' element={<ProductUpdate />} />
      </Route>
      <Route element={<FullWidthLayout />}>
        <Route path='admin/register' element={<Register />} />
        <Route path='admin/login' element={<Login />} />
        <Route path='admin/show' element={<Show />} />
        <Route path='admin/update/:id' element={<Update />} />
        {/* Blog */}
        <Route path='admin/blog/add' element={<BlogAdd />} />
        <Route path='admin/blog/list' element={<BlogList />} />
        <Route path='admin/blog/edit/:id' element={<BlogEdit />} />
        {/* Country */}
        <Route path='admin/country/add' element={<CountryAdd />} />
        <Route path='admin/country/list' element={<CountryList />} />
        <Route path='admin/country/edit/:id' element={<CountryEdit />} />
        {/* Category */}
        <Route path='admin/category/add' element={<CategoryAdd />} />
        <Route path='admin/category/list' element={<CategoryList />} />
        <Route path='admin/category/edit/:id' element={<CategoryEdit />} />
        {/* Brand */}
        <Route path='admin/brand/add' element={<BrandAdd />} />
        <Route path='admin/brand/list' element={<BrandList />} />
        <Route path='admin/brand/edit/:id' element={<BrandEdit />} />
        {/* Member */}
        <Route path='member/register' element={<RegisterMember />} />
        <Route path='member/login' element={<LoginMember />} />
        <Route path='member/update' element={<UpdateMember />} />
        {/* Cart */}
        <Route path='member/cart' element={<Cart />} />
      </Route>
    </Routes>
  );
}

export default App;
