import axios from "axios";
import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

function CountryList() {
    const [country, setCountry] = useState([]);
    const userData = JSON.parse(localStorage.getItem('user'));
    const config = {
        headers: {
            'Authorization': 'Bearer ' + userData.token,
        }
    };
    useEffect(() => {
        const fetchCountry = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/admin/country/list', config);
                setCountry(res.data);
            } catch (error) {
                console.log("Lỗi", error);
            }
        }
        fetchCountry();
    }, [])
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xoá country này không")) {
            try {
                await axios.delete(`http://localhost:3000/api/admin/country/delete/${id}`, config);
                setCountry(prevBlogv => prevBlogv.filter(country => country.id !== id));
                alert('Xoá thành công');
            } catch (error) {
                console.log('Lỗi khi xoá');
                alert('Xoá thất bại');
            }
        }
    }
    function renderCountry() {
        if (country.length > 0) {
            return country.map((value, key) => {
                return (
                    <li key={value.id}>
                        <span style={{ minWidth: "100px", display: "inline-block" }}>{value.name}</span>
                        <Link to={`/admin/country/edit/${value.id}`}>Sửa</Link>
                        <button onClick={() => handleDelete(value.id)}>Xoá</button>
                    </li>
                )
            })
        }
    }
    return (
        <div>
            <h3>Danh sách các Country</h3>
            <ul>
                {renderCountry()}
            </ul>
        </div>
    )
}
export default CountryList;