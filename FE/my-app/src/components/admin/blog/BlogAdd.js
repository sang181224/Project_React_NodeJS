import axios from "axios";
import { useState } from "react";
import RenderError from "../../errors/RenderError";

function AddBlog() {
    const [inputs, setInput] = useState({
        title: '',
        description: '',
        content: ''
    });
    const arrFile = [
        'jpeg', 'png', 'gif'
    ];
    const [file, setFile] = useState(null);
    const [errors, setErrors] = useState({});
    function handleInput(e){
        const name = e.target.name;
        const value = e.target.value;
        setInput(prev => ({...prev, [name]: value}));
    }
    function handleFileInput(e){
        setFile(e.target.files[0]);
    }
    function handleSubmit(e){
        e.preventDefault();
        const errorsSubmit = {};
        let flag = true;
        if(!inputs.title){
            errorsSubmit.title = 'Vui lòng nhập title';
            flag = false;
        }
        if(!inputs.description){
            errorsSubmit.description = 'Vui lòng nhập mô tả';
            flag = false
        };
        if(!inputs.content){
            errorsSubmit.content = 'Vui lòng nhập nội dung';
            flag = false
        };
        if(!file){
            errorsSubmit.image = 'Vui lòng chọn hình ảnh';
            flag = false;
        } else {
            const fileType = file.type;
            const fileSize = file.size;
            const fileExt = fileType.split('/').pop();
            if(!arrFile.includes(fileExt)){
                errorsSubmit.image = 'Định dạng file không hợp lệ, chỉ nhận file png, jpeg, gif';
                flag = false;
            } else if(fileSize > 1024 * 1024){
                errorsSubmit.image = 'Dung lượng ảnh quá lớn, vui lòng chọn ảnh dưới 1MB';
                flag = false;
            }
        }
        if(!flag){
            setErrors(errorsSubmit);
        } else {
            setErrors({});
            const user = JSON.parse(localStorage.getItem("user"));
            const config = {
                headers: {
                    'Authorization': 'Bearer ' + user.token,
                }
            };
            const formData = new FormData();
            formData.append('title', inputs.title);
            formData.append('description', inputs.description);
            formData.append('content', inputs.content);
            if(file){
                formData.append('image', file);
            }

            axios.post('http://localhost:3000/api/admin/blog/add', formData, config)
                .then(response => {
                    console.log("Kết quả: ", response);
                    alert('Thêm blog thành công');
                })
                .catch(errors => {
                    console.log("Lỗi: ", errors)
                })
        }
    }
    return (
        <div>
            <h2>Add blog form</h2>
            <RenderError err = {errors}/>
            <form encType="multipart/form-data" onSubmit={handleSubmit}>
                <input type="text" placeholder="Title" name="title" onChange={handleInput} /> <br/>
                <input type="file" name="image" onChange={handleFileInput} /> <br/>
                <input type="text" placeholder="Description" name="description" onChange={handleInput} /> <br/>
                <input type="text" placeholder="Content" name="content" onChange={handleInput} /> <br/>
                <button>submit</button>
            </form>
        </div>
    );
}
export default AddBlog;