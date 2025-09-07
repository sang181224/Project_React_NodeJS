import axios from "axios";
import { useEffect, useState } from "react";

function Show() {
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(true);
    const userToken = JSON.parse(localStorage.getItem('user'));
    console.log(userToken.token);
    useEffect(() => {
        axios.get('http://localhost:3000/api/admin/user/show', {
            headers: {
                Authorization: `Bearer ${userToken.token}`
            }
        })
            .then(res => {
                setUser(res.data);
                console.log(res.data);
                setLoading(false);
            })
            .catch(error => {
                console.log("Lỗi khi lấy user: ", error);
                setLoading(false);
            })
    }, [])
    if (loading) return <p>Đang tải dữ liệu...</p>;
    return (
        <>
            <h2>Xin chào, {user.name}</h2>
            <img src={`http://localhost:3000/${user.avatar}`} alt="avatar" width="200" />
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Address: {user.address}</p>
            <p>Address: {user.country?.name}</p>
        </>
    );
}
export default Show;