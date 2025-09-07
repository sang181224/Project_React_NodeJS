import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
    const [product, setProduct] = useState([]);
    const [loading, setIsLoading] = useState(true);
    useEffect(() => {
        setIsLoading(true);
        const fetchProduct = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/product/list');
                setProduct(res.data)
                console.log(res.data);
            } catch (error) {
                console.log('Lỗi khi lấy product', error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchProduct();
    }, []);
    const handleAddToCart = (id) => {
        const cart = JSON.parse(localStorage.getItem('cart')) || {};
        cart[id] = (cart[id] || 0) + 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('Đã thêm vào giỏ hàng');
    };
    const renderProduct = () => {
        if (product.length > 0) {
            return product.map(value => {
                const image = JSON.parse(value.image)[0];
                console.log(image);
                return (
                    <div className="col-sm-4">
                        <div className="product-image-wrapper">
                            <div className="single-products">
                                <div className="productinfo text-center">
                                    <img src={`http://localhost:3000/${image}`} />
                                    <h2>{value.price}</h2>
                                    <p>{value.name}</p>
                                    <a onClick={() => handleAddToCart(value.id)} className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</a>
                                </div>
                                <Link to={`/member/product/detail/${value.id}`} className="product-overlay">
                                    <div className="overlay-content">
                                        <h2>{value.price}</h2>
                                        <p>{value.name}</p>
                                        <a  onClick={() => handleAddToCart(value.id)} className="btn btn-default add-to-cart"><i className="fa fa-shopping-cart" />Add to cart</a>
                                    </div>
                                </Link>
                            </div>
                            <div className="choose">
                                <ul className="nav nav-pills nav-justified">
                                    <li><a href="#"><i className="fa fa-plus-square" />Add to wishlist</a></li>
                                    <li><a href="#"><i className="fa fa-plus-square" />Add to compare</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                )
            })
        }
    }
    if (loading) {
        return <p>Đang tải...</p>
    }
    return (
        <div className="features_items">{/*features_items*/}
            <h2 className="title text-center">Features Items</h2>
            {renderProduct()}
        </div>
    );
}
export default Home;