import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BlogList() {
    const [blogs, setBlog] = useState([]);
    const [loading, setLoading] = useState(true);
    const userData = JSON.parse(localStorage.getItem('user'));
    const accessToken = userData.token;
    const config = {
        headers: {
            'Authorization': 'Bearer ' + accessToken,
        }
    };
    useEffect(() => {
        axios.get('http://localhost:3000/api/admin/blog/list')
            .then(response => {
                setBlog(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.log(error);
                setLoading(false);
            })
    }, [])
    const handleDelete = async (id) => {
        if (window.confirm("Bạn có chắc chắn muốn xoá blog này không")) {
            try {
                await axios.delete(`http://localhost:3000/api/admin/blog/delete/${id}`, config);
                setBlog(prevBlogv => prevBlogv.filter(blogs => blogs.id !== id));
                alert('Xoá thành công');
            } catch (error) {
                console.log('Lỗi khi xoá');
                alert('Xoá thất bại');
            }
        }
    }
    if (loading) {
        return <p>Đang tải dữ liệu</p>
    }
    function renderData() {
        if (blogs?.length > 0) {
            return blogs.map((value, key) => {
                return (
                    <div style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }} key={value.id}>
                        <img src={`http://localhost:3000/${value.image}`} alt="Ảnh 1" style={{ width: '100%', height: '120px', objectFit: 'contain' }} />
                        <div>
                            <h4>{value.title}</h4>
                            <p>{value.description}</p>
                            <p>{value.content}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Link to={`/admin/blog/edit/${value.id}`}>Sửa</Link>
                            <button onClick={() => handleDelete(value.id)}>Xoá</button>
                        </div>

                    </div>
                )
            });
        }
        return (<p>Chưa có blog nào</p>)

    }
    return (
        <div>
            <h2 style={{ textAlign: 'center' }}>Danh sách các Blog</h2>
            <div style={{ display: 'flex', gap: '10px' }}>
                {renderData()}
            </div>
        </div>

    );
}
export default BlogList;