import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail() {
    const {id} = useParams();
    const [product, setProduct] = useState({});
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState(() => {
        return JSON.parse(localStorage.getItem('cart')) || {};
    });
    useEffect(() => {
        setLoading(true);
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/api/member/product/detail/${id}`);
                setProduct(res.data);
                console.log(res.data);
                
            } catch (error) {
                console.log("Đã có lỗi khi lấy product", error);
            } finally {
                setLoading(false);
            }
        }
        fetchProduct();
    },[]);
    const handleAddToCart = (id) => {
        const updateCart = {...cart};
        updateCart[id] = (updateCart[id] || 0) + 1;
        setCart(updateCart);
        localStorage.setItem('cart', JSON.stringify(updateCart));
        alert('Đã thêm vào giỏ hàng');
    };
    if(loading){
        return <p>Đang tải...</p>
    }

    return (
        <div className="product-details">
            <div className="col-sm-5">
                <div className="view-product">
                    <img src={`http://localhost:3000/${JSON.parse(product.image)[0]}`} alt="" />
                    <a href="images/product-details/1.jpg" rel="prettyPhoto"><h3>ZOOM</h3></a>
                </div>
                <div id="similar-product" className="carousel slide" data-ride="carousel">
                    {/* Wrapper for slides */}
                    <div className="carousel-inner">
                        <div className="item active">
                            <a href><img src="images/product-details/similar1.jpg" alt="" /></a>
                            <a href><img src="images/product-details/similar2.jpg" alt="" /></a>
                            <a href><img src="images/product-details/similar3.jpg" alt="" /></a>
                        </div>
                        <div className="item">
                            <a href><img src="images/product-details/similar1.jpg" alt="" /></a>
                            <a href><img src="images/product-details/similar2.jpg" alt="" /></a>
                            <a href><img src="images/product-details/similar3.jpg" alt="" /></a>
                        </div>
                        <div className="item">
                            <a href><img src="images/product-details/similar1.jpg" alt="" /></a>
                            <a href><img src="images/product-details/similar2.jpg" alt="" /></a>
                            <a href><img src="images/product-details/similar3.jpg" alt="" /></a>
                        </div>
                    </div>
                    {/* Controls */}
                    <a className="left item-control" href="#similar-product" data-slide="prev">
                        <i className="fa fa-angle-left" />
                    </a>
                    <a className="right item-control" href="#similar-product" data-slide="next">
                        <i className="fa fa-angle-right" />
                    </a>
                </div>
            </div>
            <div className="col-sm-7">
                <div className="product-information">{/*/product-information*/}
                    <img src="images/product-details/new.jpg" className="newarrival" alt="" />
                    <h2>{product.name}</h2>
                    <p>Web ID: {product.id}</p>
                    <img src="images/product-details/rating.png" alt="" />
                    <span>
                        <span>US ${product.price}</span>
                        <label>Quantity: </label>
                        <input type="text" value={cart[product.id]}/>
                        <button onClick={() => handleAddToCart(product.id)} type="button" className="btn btn-fefault cart">
                            <i className="fa fa-shopping-cart" />
                            Add to cart
                        </button>
                    </span>
                    <p><b>Availability:</b> In Stock</p>
                    <p><b>Condition:</b> New</p>
                    <p><b>Brand:</b> {product.id_brand}</p>
                    <a href><img src="images/product-details/share.png" className="share img-responsive" alt="" /></a>
                </div>{/*/product-information*/}
            </div>
        </div>

    )
}
export default ProductDetail;