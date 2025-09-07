import axios from "axios";
import { useEffect, useState } from "react";
import RenderError from "../errors/RenderError";

function UpdateMember() {
    const userData = JSON.parse(localStorage.getItem('user'));
    const [inputs, setInput] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        id_country: '',
        oldAvatar: '',
    });
    const [countries, setCountries] = useState([]);
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const config = {
        headers: {
            'Authorization': 'Bearer ' + userData.token
        }
    }
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get('http://localhost:3000/api/admin/country/list');
                console.log(res.data);
                setCountries(res.data);
            } catch (error) {
                console.log(error);
            }
        }
        fetchData();
    }, [])
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/api/member/show`, config);
                console.log(res.data);
                setInput({
                    name: res.data.name,
                    email: res.data.email,
                    phone: res.data.phone,
                    address: res.data.address,
                    id_country: res.data.id_country,
                    oldAvatar: res.data.avatar,
                })
                setPreview(res.data.avatar);
            } catch (error) {
                console.log("Lỗi ", error)
            }
        }
        fetchUser();
    }, [])
    const arrFile = [
        'jpeg', 'png', 'gif'
    ];
    function handleUserInput(e) {
        const nameInput = e.target.name;
        const valueInput = e.target.value;
        setInput(state => ({ ...state, [nameInput]: valueInput }));
    }
    function handleFileInput(e) {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);
        setPreview(selectedFile ? URL.createObjectURL(selectedFile) : null);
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
        if (file) {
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
            formData.append('oldAvatar', inputs.oldAvatar);
            if (file) {
                formData.append('avatar', file);
            }
            const accessToken = userData.token;
            console.log(accessToken);
            axios.put(`http://localhost:3000/api/member/update`, formData, {
                headers: {
                    'Authorization': 'Bearer ' + accessToken,
                    'Content-Type': 'multipart/form-data'
                }
            })
                .then(res => {
                    console.log(res);
                    if (res.data.errors) {
                        setErrors(res.data.errors);
                    } else {
                        setErrors({})
                        alert("Update thành công")
                        console.log(res);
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
                <input type="text" placeholder="Name" name="name" onChange={handleUserInput} value={inputs.name} /><br />
                <input type="email" placeholder="Email Address" name="email" onChange={handleUserInput} value={inputs.email} /><br />
                <input type="password" placeholder="Password" name="password" onChange={handleUserInput} /><br />
                <input type="text" placeholder="Phone" name="phone" onChange={handleUserInput} value={inputs.phone} /><br />
                <input type="text" placeholder="Address" name="address" onChange={handleUserInput} value={inputs.address} /><br />
                {preview && (
                    <div>
                        <p>Ảnh mới/ảnh củ</p>
                        <img src={file ? preview : `http://localhost:3000/${preview}`} alt="preview" style={{ width: "200px" }} />
                    </div>
                )}
                <input type="file" name="avatar" onChange={handleFileInput} /><br />
                {/* <input type="number" placeholder="Id Country" name="id_country" onChange={handleUserInput} value={inputs.id_country} /><br /> */}
                <select name="id_country" value={inputs.id_country} onChange={handleUserInput}>
                    <option value="">-- Select Country --</option>
                    {countries.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                </select> <br/>
                <button type="submit">Update</button>
            </form>
        </div>
    );
}
export default UpdateMember;