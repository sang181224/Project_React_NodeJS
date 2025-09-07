import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    /**
     * Tải thông tin chi tiết của các sản phẩm trong giỏ hàng từ server.
     */
    const fetchCartDetails = async () => {
        setLoading(true);
        try {
            // 1. Đọc giỏ hàng từ localStorage
            const cartFromStorage = JSON.parse(localStorage.getItem('cart')) || {};
            const productIds = Object.keys(cartFromStorage);

            if (productIds.length === 0) {
                setCartItems([]);
                setLoading(false);
                return;
            }

            // 2. Gọi API để lấy thông tin chi tiết sản phẩm
            const response = await axios.post('http://localhost:3000/api/product/cart', { productIds });
            const productsInfo = response.data;
            const detailedItems = productsInfo.map(product => ({
                ...product,
                quantity: cartFromStorage[product.id] || 0
            }));

            setCartItems(detailedItems);

        } catch (error) {
            console.error("Lỗi khi tải giỏ hàng:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartDetails();
    }, []);

    /**
     * Cập nhật số lượng sản phẩm trong giỏ hàng (cả state và localStorage)
     */
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return; // Số lượng không được nhỏ hơn 1

        // Cập nhật state để giao diện thay đổi ngay lập tức
        const updatedCartItems = cartItems.map(item =>
            item.id === productId ? { ...item, quantity: newQuantity } : item
        );
        setCartItems(updatedCartItems);

        // Cập nhật localStorage
        const cartFromStorage = JSON.parse(localStorage.getItem('cart')) || {};
        cartFromStorage[productId] = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cartFromStorage));
    };

    /**
     * Xóa sản phẩm khỏi giỏ hàng
     */
    const removeItem = (productId) => {
        // Cập nhật state
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));

        // Cập nhật localStorage
        const cartFromStorage = JSON.parse(localStorage.getItem('cart')) || {};
        delete cartFromStorage[productId];
        localStorage.setItem('cart', JSON.stringify(cartFromStorage));
    };

    // Tính tổng tiền
    const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (loading) {
        return <div className="container"><p>Đang tải giỏ hàng...</p></div>;
    }

    return (
        <section id="cart_items">
            <div className="container">
                <div className="breadcrumbs">
                    <ol className="breadcrumb">
                        <li><Link to="/">Home</Link></li>
                        <li className="active">Shopping Cart</li>
                    </ol>
                </div>
                <div className="table-responsive cart_info">
                    <table className="table table-condensed">
                        <thead>
                            <tr className="cart_menu">
                                <td className="image">Item</td>
                                <td className="description">Name</td>
                                <td className="price">Price</td>
                                <td className="quantity">Quantity</td>
                                <td className="total">Total</td>
                                <td>Action</td>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.length > 0 ? (
                                cartItems.map(item => {

                                    return (
                                        <tr key={item.id}>
                                            <td className="cart_product">
                                                <Link to={`/product/${item.id}`}><img src={`http://localhost:3000/${JSON.parse(item.image)[0]}`} alt={item.name} style={{ width: "110px" }} /></Link>
                                            </td>
                                            <td className="cart_description">
                                                <h4><Link to={`/product/${item.id}`}>{item.name}</Link></h4>
                                                <p>Web ID: {item.id}</p>
                                            </td>
                                            <td className="cart_price">
                                                <p>${item.price}</p>
                                            </td>
                                            <td className="cart_quantity">
                                                <div className="cart_quantity_button">
                                                    <a className="cart_quantity_up" onClick={() => updateQuantity(item.id, item.quantity + 1)}> + </a>
                                                    <input className="cart_quantity_input" type="text" name="quantity" value={item.quantity} readOnly size={2} />
                                                    <a className="cart_quantity_down" onClick={() => updateQuantity(item.id, item.quantity - 1)}> - </a>
                                                </div>
                                            </td>

                                            <td className="cart_total">
                                                <p className="cart_total_price">${(item.price * item.quantity).toFixed(2)}</p>
                                            </td>
                                            <td className="cart_delete">
                                                <button className="cart_quantity_delete" onClick={() => removeItem(item.id)}>
                                                    <i className="fa fa-times" />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: "center" }}>Giỏ hàng của bạn đang trống.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </section>
    );
}

export default Cart;