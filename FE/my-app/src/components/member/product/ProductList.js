import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ProductList() {
    const [product, setProduct] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const userData = JSON.parse(localStorage.getItem('user'));
    useEffect(() => {
        setIsLoading(true);
        const fetchProduct = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/account/product/list', {
                    headers: {
                        'Authorization': 'Bearer ' + userData.token
                    }
                });
                setProduct(res.data);
            } catch (error) {
                console.log(error);
            } finally {
                setIsLoading(false)
            }
        }
        fetchProduct();
    }, []);
    const handleDelete = (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xoá Product này không")) {
            try {
                axios.delete(`http://localhost:3000/api/account/product/delete/${id}`, {
                    headers: {
                        'Authorization': 'Bearer ' + userData.token
                    }
                })
                setProduct(prev => prev.filter(p => p.id !== id));
                alert('Xoá product thành công');
            } catch (error) {
                alert('Đã có lỗi khi xoá');
            }
        }
    }
    const renderProduct = () => {
        if (product.length > 0) {
            return product.map(p => {
                const imageProduct = JSON.parse(p.image)[0];
                return (
                    <tr key={p.id}>
                        <td className="cart_product">
                            <a href><img style={{ width: '110px', height: '110px', objectFit: 'contain' }} src={`http://localhost:3000/${imageProduct}`} alt="" /></a>
                        </td>
                        <td className="cart_description">
                            <h4><a href>{p.name}</a></h4>
                        </td>
                        <td className="cart_price">
                            <p>{p.price}</p>
                        </td>
                        <td className="cart_total" style={{ display: 'flex', gap: '10px' }}>
                            <Link to={`/account/product/edit/${p.id}`}>edit</Link>
                            <button onClick={() => handleDelete(p.id)}>delete</button>
                        </td>
                    </tr>
                )
            })
        } else {
            return <p>Không có product nào</p>
        }
    }
    if (isLoading) {
        return <p>Đang tải...</p>
    }
    return (
        <div className="table-responsive cart_info">
            <table className="table table-condensed">
                <thead>
                    <tr className="cart_menu">
                        <td className="image">image</td>
                        <td className="description">name</td>
                        <td className="price">price</td>
                        <td className="total">action</td>
                    </tr>
                </thead>
                <tbody>
                    {renderProduct()}
                </tbody>
            </table>
        </div>
    );
}
export default ProductList;