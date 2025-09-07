import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import RenderError from "../../errors/RenderError";

function CategoryEdit() {
    const { id } = useParams();
    const userData = JSON.parse(localStorage.getItem('user'));
    const [input, setInput] = useState({
        name: '',
    });
    const [error, setError] = useState({}); 
    const handleInput = (e) => {
        setInput(prev => ({ ...prev, name: e.target.value }));
        setError({});
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.name) {
            setError({ name: 'Vui lòng nhập name' });
            return;
        }
        try {
            const config = {
                headers: {
                    'Authorization': 'Bearer ' + userData.token
                }
            }
            const data = {
                name: input.name
            }
            const res = await axios.put(`http://localhost:3000/api/admin/category/edit/${id}`, data, config);
            console.log(res);
            alert('Update thành công')
        } catch (error) {
            console.log('Lỗi ', error);
        }
    }
    return (
        <div>
            <h3>Chỉnh sửa Category có id là {id}</h3>
            {<RenderError err={error} />}
            <form onSubmit={handleSubmit}>
                <input type="text" onChange={handleInput} value={input.name} />
                <button type="submit">Update</button>
            </form>
        </div>
    );
}
export default CategoryEdit;