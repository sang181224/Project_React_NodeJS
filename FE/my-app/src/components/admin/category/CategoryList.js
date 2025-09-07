import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

function CategoryList() {
    const [category, setCategory] = useState([]);
    const userData = JSON.parse(localStorage.getItem('user'));
    const config = {
        headers: {
            'Authorization': 'Bearer ' + userData.token,
        }
    };
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/admin/category/list', config);
                setCategory(res.data);
            } catch (error) {
                console.log("Lỗi", error);
            }
        }
        fetchCategory();
    }, [])
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xoá category này không")) {
            try {
                await axios.delete(`http://localhost:3000/api/admin/category/delete/${id}`, config);
                setCategory(prevBlogv => prevBlogv.filter(category => category.id !== id));
                alert('Xoá thành công');
            } catch (error) {
                console.log('Lỗi khi xoá');
                alert('Xoá thất bại');
            }
        }
    }
    function renderCategory() {
        if (category.length > 0) {
            return category.map((value, key) => {
                return (
                    <li key={value.id}>
                        <span style={{ minWidth: "100px", display: "inline-block" }}>{value.name}</span>
                        <Link to={`/admin/category/edit/${value.id}`}>Sửa</Link>
                        <button onClick={() => handleDelete(value.id)}>Xoá</button>
                    </li>
                )
            })
        }
    }
    return (
        <div>
            <h3>Danh sách các Category</h3>
            <ul>
                {renderCategory()}
            </ul>
        </div>
    )
}
export default CategoryList;