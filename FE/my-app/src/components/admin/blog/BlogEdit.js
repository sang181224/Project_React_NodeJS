import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import RenderError from "../../errors/RenderError";

function BlogEdit() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [inputs, setInput] = useState({
        title: '',
        description: '',
        content: '',
    });
    const arrFile = [
        'jpeg', 'png', 'gif'
    ];
    const [file, setFile] = useState(null);
    const [oldImage, setOldImage] = useState('');
    const [preview, setPreview] = useState(null);
    const [errors, setErrors] = useState({});
    const userData = JSON.parse(localStorage.getItem('user'));
    const [loading, setLoading] = useState(true);
    const config = {
        headers: {
            'Authorization': 'Bearer ' + userData.token,
        }
    };
    useEffect(() => {
        const fetchBlog = async () => {
            setLoading(true);
            try {
                const res = await axios.get('http://localhost:3000/api/admin/blog/list', config);
                const blog = res.data.find(item => item.id === parseInt(id));
                if (blog) {
                    setInput({
                        title: blog.title,
                        description: blog.description,
                        content: blog.content,
                    });
                    setOldImage(blog.image);
                    setPreview(`http://localhost:3000/${blog.image}`);
                } else {
                    console.log("Không tìm thấy blog có id là: " + id);
                }
            } catch (error) {
                console.log("Lỗi khi lấy dữ liệu: ", error);
            } finally {
                setLoading(false);
            }
        }
        fetchBlog();
    }, [id]);
    function handleInput(e) {
        const name = e.target.name;
        const value = e.target.value;
        setInput(prev => ({ ...prev, [name]: value }));
    }
    function handleFileInput(e) {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        if (selectedFile) {
            // Tạo URL tạm thời để xem trước ảnh mới
            setPreview(URL.createObjectURL(selectedFile));
        } else {
            // Nếu hủy chọn, quay lại ảnh cũ
            setPreview(`http://localhost:3000/${oldImage}`);
        }
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        const errorsSubmit = {};
        let flag = true;
        if (!inputs.title) {
            errorsSubmit.title = 'Vui lòng nhập title';
            flag = false;
        }
        if (!inputs.description) {
            errorsSubmit.description = 'Vui lòng nhập mô tả';
            flag = false
        };
        if (!inputs.content) {
            errorsSubmit.content = 'Vui lòng nhập nội dung';
            flag = false
        };
        if (file) {
            const fileExt = file.type.split('/').pop();
            if (!arrFile.includes(fileExt)) {
                errorsSubmit.image = 'Định dạng file không hợp lệ, chỉ nhận file png, jpeg, gif';
                flag = false;
            } else if (file.size > 1024 * 1024) {
                errorsSubmit.image = 'Dung lượng ảnh quá lớn, vui lòng chọn ảnh dưới 1MB';
                flag = false;
            }
        }
        if (!flag) {
            setErrors(errorsSubmit);
        } else {
            setErrors({});
            const user = JSON.parse(localStorage.getItem("user"));
            const formData = new FormData();
            formData.append('title', inputs.title);
            formData.append('description', inputs.description);
            formData.append('content', inputs.content);
            if (file) {
                formData.append('image', file);
            }

            try {
                const config = {
                    headers: { 'Authorization': 'Bearer ' + user.token }
                };
                await axios.put(`http://localhost:3000/api/admin/blog/edit/${id}`, formData, config);
                alert('Update blog thành công');
                navigate('/admin/blog/list');
            } catch (err) {
                setErrors(err.response?.data || {});
                console.log("Lỗi khi update: ", err);
            }
        }
    }
    if (loading) {
        return <p>Đang tải dữ liệu...</p>
    }
    return (
        <div>
            <h2>Sửa Blog</h2>
            <RenderError err={errors} />
            <form encType="multipart/form-data" onSubmit={handleSubmit}>
                <input type="text" placeholder="Title" name="title" onChange={handleInput} value={inputs.title} /> <br />
                {preview && (
                    <div>
                        <p>Ảnh preview:</p>
                        <img src={preview} alt="preview" style={{ width: "200px" }} />
                    </div>
                )}
                <input type="file" name="image" onChange={handleFileInput} /> <br />
                <input type="text" placeholder="Description" name="description" onChange={handleInput} value={inputs.description} /> <br />
                <input type="text" placeholder="Content" name="content" onChange={handleInput} value={inputs.content} /> <br />
                <button>submit</button>
            </form>
        </div>
    );
}
export default BlogEdit;