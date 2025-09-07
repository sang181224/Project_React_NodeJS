import axios from "axios";
import { useState } from "react";
import RenderError from "../errors/RenderError";

function LoginMember() {
    const [inputs, setInputs] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    function handleInput(e){
        const name = e.target.name;
        const value = e.target.value;
        setInputs(state => ({...state, [name]: value}));
    }
    function handleSubmit(e){
        e.preventDefault();
        let errorsSubmit = {};
        let flag = true;
        if(!inputs.email){
            errorsSubmit.email = 'Vui lòng nhập email';
            flag = false;
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(!emailRegex.test(inputs.email)){
                errorsSubmit.email = 'Email không hợp lệ';
                flag = false;
            }
        }
        if(!inputs.password){
            errorsSubmit.password = 'Vui lòng nhập password';
            flag = false;
        }
        if(!flag) {
            setErrors(errorsSubmit);
        } else {
            setErrors({});
            const data = {
                email: inputs.email,
                password: inputs.password,
                level: 1,
            }
            axios.post('http://localhost:3000/api/member/login', data)
                .then(res => {
                    console.log(res);
                    alert('Đăng nhập thành công');
                    localStorage.setItem("user", JSON.stringify(res.data));
                })
                .catch(error => {
                    console.log(error)
                    setErrors(error.response.data);
                })
        }
    }
    return (
        <div className="login-form">
            <h2>Login to your account</h2>
            <RenderError err={errors} />
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" placeholder="Email Address" onChange={handleInput} />
                <br/>
                <input type="password" name="password" placeholder="Password" onChange={handleInput} />
                <br/>
                <span>
                    <input type="checkbox"/>
                    Keep me signed in
                </span>
                <br/>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default LoginMember;