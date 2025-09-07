import { useState } from "react";
import RenderError from "../../errors/RenderError";
import axios from "axios";

function CategoryAdd() {
    const [inputs, setInput] = useState({
        name: ''
    });
    const [error, setError] = useState({});
    const userData = JSON.parse(localStorage.getItem('user'));
    function handleInput(e) {
        setInput(prev => ({ ...prev, name: e.target.value }));
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!inputs.name.trim()) {
            setError({ name: 'Vui lòng nhập tên Category' });
            return;
        }
        try {
            const config = {
                headers: {
                    "Authorization": "Bearer " + userData.token
                }
            }
            const res = await axios.post('http://localhost:3000/api/admin/category/add', inputs, config);
            alert('Thêm Category thành công');
            setInput({ name: '' });
        } catch (err) {
            console.log("lỗi", err);
            alert('Đã có lỗi xảy ra ');
        }
    };
    return (
        <div>
            <h3>Thêm mới Category</h3>
            {<RenderError err={error}/>}
            <form onSubmit={handleSubmit}>
                <input type="text" onChange={handleInput} value={inputs.name} />
                <button type="submit">Add</button>
            </form>
        </div>
    )
}
export default CategoryAdd;