import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  let navigate = useNavigate();
  let [showPassword, setShowPassword] = useState(false)
  let [loginData, setLoginData] = useState({
    email: "",
    password: "",
    rememberMe: false
  })

  let handleChange = (e) => {
    let { name, value, type, checked } = e.target;
    setLoginData(prevData => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  let handleSubmit = async() => {
    let user = await axios.post("http://localhost:5000/login", loginData)
    let {success, message} = user.data;
    if(!success){
      toast.error(message, {
          position: "top-center",
          theme: "dark"
      });
    } else {
      toast.success(message, {
        position: "top-center",
        theme: "dark"
      });
      navigate("/");
    }
    console.log(user);
  }

  return (
    <div className='max-w-[520px] w-full bg-white p-6 shadow-md my-10 mx-auto rounded-md'>
      <h3 className='font-pop font-semibold text-[32px] text-center'>Sign In</h3>
      <input 
        onChange={handleChange}
        name='email'
        type="email" 
        placeholder='Email' 
        className='w-full border border-[#808080] py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md mt-6 font-pop font-normal text-base' 
      />
      <div className='relative mt-3'>
        <input 
          onChange={handleChange}
          name='password'
          type={showPassword ? "text" : "password"} 
          placeholder='Password' 
          className='w-full border border-[#808080] py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md font-pop font-normal text-base' 
        />
        <div className='absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 text-xl' onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? <FaEye /> : <FaEyeSlash />}
        </div>
      </div>

      <div className='flex justify-between my-4'>
        <div className='flex items-center'>
          <input name='rememberMe' onChange={handleChange} type="checkbox" id='terms' className='mr-2 w-5 h-5' />
          <label htmlFor='terms' className='font-pop font-normal text-sm text-[#808080]'>Remember me</label>
        </div>
        <p className='text-sm text-[#808080] mt-2 font-pop font-normal'>
          <Link to="/forgot" className='text-primary hover:underline'>Forgot Password</Link>
        </p>
      </div>
      <button onClick={handleSubmit} type='submit' className='w-full font-pop text-sm font-semibold bg-primary text-white py-3 rounded-full mt-5 hover:bg-green-500 transition-colors duration-300 cursor-pointer'>Login</button>
      <p className='text-center text-sm text-[#808080] mt-4 font-pop font-normal'>
        Don’t have an account? 
        <Link to="/registration" className='text-primary hover:underline pl-1 font-pop font-normal text-sm'>Register</Link>
      </p>
    </div>
  )
}

export default Login