import axios from "axios";
import { useEffect, useState } from "react";
import RenderError from "../../errors/RenderError";
import { useNavigate } from "react-router-dom";

function ProductAdd() {
    const navigate = useNavigate();
    const [inputs, setInputs] = useState({
        name: '',
        price: '',
        id_category: '',
        id_brand: '',
        status: '0',   // "0" = Sale, "1" = New
        sale: '',
        company: '',
        detail: ''
    });
    const [file, setFile] = useState([]);
    const [category, setCategory] = useState([]);
    const [brand, setBrand] = useState([]);
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchInitalData = async () => {
            setIsLoading(true);
            try {
                const [categoryRes, brandRes] = await Promise.all([
                    axios.get('http://localhost:3000/api/admin/category/list'),
                    axios.get('http://localhost:3000/api/admin/brand/list')
                ]);
                setCategory(categoryRes.data);
                setBrand(brandRes.data);
            } catch (error) {
                console.log('Lỗi: ', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitalData();
    }, []);

    const handleInput = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        setInputs(prev => ({ ...prev, [name]: value }));
    };

    const handleInputFile = (e) => {
        const selectedFile = Array.from(e.target.files);
        setFile(selectedFile);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let errorsSubmit = {};
        let flag = true;

        if (!inputs.name) {
            errorsSubmit.name = 'Vui lòng nhập name';
            flag = false;
        }
        if (!inputs.price) {
            errorsSubmit.price = 'Vui lòng nhập price';
            flag = false;
        }
        if (!inputs.id_category) {
            errorsSubmit.category = 'Vui lòng chọn category';
            flag = false;
        }
        if (!inputs.id_brand) {
            errorsSubmit.brand = 'Vui lòng chọn brand';
            flag = false;
        }
        if (inputs.status === '' || inputs.status === undefined || inputs.status === null) {
            errorsSubmit.status = 'Vui lòng chọn status';
            flag = false;
        } else if (parseInt(inputs.status) === 0) {
            if (!inputs.sale) {
                errorsSubmit.sale = 'Vui lòng nhập % sale';
                flag = false;
            }
        }
        if (!inputs.company) {
            errorsSubmit.company = 'Vui lòng nhập company';
            flag = false;
        }
        if (!inputs.detail) {
            errorsSubmit.detail = 'Vui lòng nhập detail';
            flag = false;
        }
        if (file.length === 0) {
            errorsSubmit.image = 'Vui lòng chọn image';
            flag = false;
        } else {
            const allowedFormat = ['image/png', 'image/gif', 'image/jpeg', 'image/jpg'];
            const maxSize = 1024 * 1024;
            const imageErrors = [];
            if (file.length > 3) {
                errorsSubmit.images = 'Chỉ được chọn tối đa 3 ảnh';
                flag = false;
            } else {
                file.forEach((image, index) => {
                    if (!allowedFormat.includes(image.type)) {
                        imageErrors.push(`File ${index + 1} có định dạng không hợp lệ (chỉ nhận file png, gif, jpeg)`);
                    }
                    if (image.size > maxSize) {
                        imageErrors.push(`File ${index + 1} có dung lượng quá lớn (> 1MB).`);
                    }
                });
                if (imageErrors.length > 0) {
                    errorsSubmit.images = imageErrors.join('\n');
                    flag = false;
                }
            }
        }

        if (!flag) {
            setErrors(errorsSubmit);
            return;
        }

        const user = JSON.parse(localStorage.getItem('user'));
        setErrors({});
        const formData = new FormData();
        formData.append('name', inputs.name);
        formData.append('price', inputs.price);
        formData.append('id_category', inputs.id_category);
        formData.append('id_brand', inputs.id_brand);
        formData.append('status', inputs.status);
        formData.append('sale', inputs.sale);
        formData.append('company', inputs.company);
        formData.append('detail', inputs.detail);
        if (file.length > 0) {
            file.forEach(f => formData.append('image', f));
        }

        try {
            const config = {
                headers: {
                    'Authorization': 'Bearer ' + user.token,
                }
            };
            await axios.post('http://localhost:3000/api/account/product/add', formData, config);

            // reset form về trạng thái ban đầu
            setInputs({
                name: '',
                price: '',
                id_category: '',
                id_brand: '',
                status: '0',
                sale: '',
                company: '',
                detail: ''
            });
            setFile([]);
            alert('Thêm sản phẩm thành công');
            navigate('/account/product/list');
        } catch (error) {
            console.log("lỗi ", error);
        }
    };

    const renderData = (data) => {
        return data.map((value) => (
            <option key={value.id} value={value.id}>
                {value.name}
            </option>
        ));
    };

    if (isLoading) {
        return <p>Đang tải...</p>;
    }

    return (
        <div className="container">
            <div className="col-sm-9">
                <div className="blog-post-area">
                    <h2 className="title text-center">Update user</h2>
                    <div className="signup-form">
                        <h2>New User Signup!</h2>

                        <RenderError err={errors} />

                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder="Name"
                                name="name"
                                onChange={handleInput}
                                value={inputs.name}
                            />

                            <input
                                type="number"
                                placeholder="Price"
                                name="price"
                                onChange={handleInput}
                                value={inputs.price}
                            />

                            <select
                                name="id_category"
                                onChange={handleInput}
                                value={inputs.id_category}
                            >
                                <option value="">Please chosse category</option>
                                {renderData(category)}
                            </select>

                            <select
                                name="id_brand"
                                onChange={handleInput}
                                value={inputs.id_brand}
                            >
                                <option value="">Please chosse brand</option>
                                {renderData(brand)}
                            </select>

                            <select
                                name="status"
                                onChange={handleInput}
                                value={inputs.status}
                            >
                                <option value="0">Sale</option>
                                <option value="1">New</option>
                            </select>

                            {parseInt(inputs.status) === 0 && (
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <input
                                        type="number"
                                        name="sale"
                                        placeholder="0"
                                        style={{ width: "auto" }}
                                        onChange={handleInput}
                                        value={inputs.sale}
                                    />
                                    <span style={{ marginLeft: "10px", marginBottom: "10px" }}>%</span>
                                </div>
                            )}

                            <input
                                type="text"
                                placeholder="Company profile"
                                name="company"
                                onChange={handleInput}
                                value={inputs.company}
                            />

                            <input
                                type="file"
                                name="image"
                                multiple
                                onChange={handleInputFile}
                            />

                            <input
                                type="text"
                                placeholder="Detail"
                                name="detail"
                                onChange={handleInput}
                                value={inputs.detail}
                            />

                            <button type="submit" className="btn btn-default">Create Product</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductAdd;
