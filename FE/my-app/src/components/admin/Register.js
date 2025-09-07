import { useState } from "react";
import axios from "axios";
import RenderError from "../errors/RenderError";
function Register() {
    const [inputs, setInput] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        id_country: '',
    });
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const arrFile = [
        'jpeg', 'png', 'gif'
    ];
    function handleUserInput(e) {
        const nameInput = e.target.name;
        const valueInput = e.target.value;
        setInput(prev => ({ ...prev, [nameInput]: valueInput }));
    }
    function handleFileInput(e) {
        setFile(e.target.files[0]);
    }
    function handleSubmit(e) {
        e.preventDefault();
        let errorsSubmit = {};
        let flag = true;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\d+$/;
        if (!inputs.name) {
            errorsSubmit.name = 'Vui lòng nhập Name';
            flag = false;
        }
        if (!inputs.email) {
            errorsSubmit.email = 'Vui lòng nhập Email';
            flag = false;
        } else {
            if (!emailRegex.test(inputs.email)) {
                errorsSubmit.email = 'Email không hợp lệ';
                flag = false;
            }
        }
        if (!inputs.password) {
            errorsSubmit.password = 'Vui lòng nhập Password';
            flag = false;
        }
        if (!inputs.phone) {
            errorsSubmit.phone = 'Vui lòng nhập Phone';
            flag = false;
        } else {
            if (!phoneRegex.test(inputs.phone)) {
                errorsSubmit.phone = 'Số điện thoại không hợp lệ';
                flag = false;
            }
        }
        if (!inputs.address) {
            errorsSubmit.address = 'Vui lòng nhập Address';
            flag = false;
        }
        if (!inputs.id_country) {
            errorsSubmit.id_country = 'Vui lòng nhập Id Country';
            flag = false;
        }
        if (!file) {
            errorsSubmit.avatar = "Vui lòng chọn avatar"
            flag = false;
        } else {
            const fileType = file.type;
            const fileSize = file.size;
            const fileExt = fileType.split("/").pop();
            if (!arrFile.includes(fileExt)) {
                errorsSubmit.avatar = "File không hợp lệ";
                flag = false;
            } else if (fileSize > 1024 * 1024) {
                errorsSubmit.avatar = "Vui lòng chọn file <= 1024KB";
                flag = false;
            }
        }
        if (!flag) {
            setErrors(errorsSubmit);
        } else {
            setErrors({});
            const formData = new FormData();
            formData.append('name', inputs.name);
            formData.append('email', inputs.email);
            formData.append('password', inputs.password);
            formData.append('phone', inputs.phone);
            formData.append('address', inputs.address);
            formData.append('id_country', inputs.id_country);
            formData.append('level', 0);
            if(file){
                formData.append('avatar', file);
            }
            axios.post('http://localhost:3000/api/admin/user/register', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
                .then(res => {
                    console.log(res);
                    if (res.data.errors) {
                        setErrors(res.data.errors);
                    } else {
                        setErrors({})
                        alert("Đăng ký thành công")
                        console.log(res)
                    }
                })
                .catch(error => {
                    console.log(error.response.data);
                    setErrors(error.response.data);
                    console.log(error);
                })
        }
    }
    return (
        <div>
            <RenderError err={errors} />
            <form encType="multipart/form-data" onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" name="name" onChange={handleUserInput} /><br />
                <input type="email" placeholder="Email Address" name="email" onChange={handleUserInput} /><br />
                <input type="password" placeholder="Password" name="password" onChange={handleUserInput} /><br />
                <input type="text" placeholder="Phone" name="phone" onChange={handleUserInput} /><br />
                <input type="text" placeholder="Address" name="address" onChange={handleUserInput} /><br />
                <input type="file" name="avatar" onChange={handleFileInput} /><br />
                <input type="number" placeholder="Id Country" name="id_country" onChange={handleUserInput} /><br />
                <button type="submit">Signup</button>
            </form>
        </div>
    );
}
export default Register;