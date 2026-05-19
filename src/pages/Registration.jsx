import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa6";
import { toast } from 'react-toastify';
import axios from 'axios';

const Registration = () => {
  let navigate = useNavigate();
  let [showPassword, setShowPassword] = useState(false)
  let [confirmPassword, setConfirmPassword] = useState(false)
  let [regData, setRegData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    terms: false
  })


  let handleChange = (e) => {
    let { name, value, type, checked } = e.target;
    setRegData(prevData => ({
      ...prevData,
      [name]: type === "checkbox" ? checked : value
    }))
    
  };

  let handleSubmit = async() => {
    let user = await axios.post("http://localhost:5000/registration", regData)
    let {success, message} = user.data;
    if(!success){
      toast.error(message, {
          position: "top-center",
          theme: "dark"
          });
    }else{
      toast.success(message, {
        position: "top-center",
        theme: "dark"
        });
      navigate("/login");
    }
  }

  return (
    <div className='max-w-[520px] w-full bg-white p-6 shadow-md my-10 mx-auto rounded-md'>
      <h3 className='font-pop font-semibold text-[32px] text-center'>Create Account</h3>
     
      <input onChange={handleChange} name='email' type="email" placeholder='Email' className='w-full border border-[#808080] py-3 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md mt-6 font-pop font-normal text-base' />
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

      <div className='relative mt-3'>
        <input 
          onChange={handleChange}
          name='confirmPassword'
          type={confirmPassword ? "text" : "password"} 
          placeholder='Confirm Password' 
          className='w-full border border-[#808080] py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md font-pop font-normal text-base' 
        />
        <div className='absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 text-xl' onClick={() => setConfirmPassword(!confirmPassword)}>
          {confirmPassword ? <FaEye /> : <FaEyeSlash />}
        </div>
      </div>

      <div className='flex items-center mt-4'>
        <input onChange={handleChange} type="checkbox" id='terms' name='terms' className='mr-2 w-5 h-5' />
        <label htmlFor='terms' className='font-pop font-normal text-sm text-[#808080]'>Accept all terms & Conditions
        </label>
      </div>
      <button onClick={handleSubmit} type='submit' className='w-full font-pop text-sm font-semibold bg-primary text-white py-3 rounded-full mt-5 hover:bg-green-500 transition-colors duration-300 cursor-pointer'>Create Account</button>
      <p className='text-center text-sm text-[#808080] mt-4 font-pop font-normal'>
        Already have an account? 
        <Link to="/login" className='text-primary hover:underline pl-1 font-pop font-normal text-sm'>Login</Link>
      </p>
    </div>
  )
}

export default Registration