import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

function BrandList() {
    const [brand, setBrand] = useState([]);
    const userData = JSON.parse(localStorage.getItem('user'));
    const config = {
        headers: {
            'Authorization': 'Bearer ' + userData.token,
        }
    };
    useEffect(() => {
        const fetchBrand = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/admin/brand/list', config);
                setBrand(res.data);
            } catch (error) {
                console.log("Lỗi", error);
            }
        }
        fetchBrand();
    }, [])
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xoá Brand này không")) {
            try {
                await axios.delete(`http://localhost:3000/api/admin/brand/delete/${id}`, config);
                setBrand(prev=> prev.filter(Brand => Brand.id !== id));
                alert('Xoá thành công');
            } catch (error) {
                console.log('Lỗi khi xoá');
                alert('Xoá thất bại');
            }
        }
    }
    function renderBrand() {
        if (brand.length > 0) {
            return brand.map((value, key) => {
                return (
                    <li key={value.id}>
                        <span style={{ minWidth: "100px", display: "inline-block" }}>{value.name}</span>
                        <Link to={`/admin/brand/edit/${value.id}`}>Sửa</Link>
                        <button onClick={() => handleDelete(value.id)}>Xoá</button>
                    </li>
                )
            })
        }
    }
    return (
        <div>
            <h3>Danh sách các Brand</h3>
            <ul>
                {renderBrand()}
            </ul>
        </div>
    )
}
export default BrandList;