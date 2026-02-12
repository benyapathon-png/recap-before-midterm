import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import useUserStore from '../stores/userStoore';
import { useNavigate } from 'react-router';


function Login() {
    const [formLogin,setFormLogin] = useState({
        username:"",
        password:""
    })

    const setUser = useUserStore((state)=>state.setUser)
    const setToken = useUserStore((state)=>state.setToken)
    const navigate = useNavigate()

    const inputStyle = "border p-0.5 px-2 border-gray rounded-md";

    const hdlchange = (evt) => {
        const {name, value } = evt.target
        setFormLogin((prev) => ({...prev,[name]:value}))
    }

    const hdlSubmit = async (evt) => {
        evt.preventDefault()
        const res = await axios.post("https://dummyjson.com/auth/login",formLogin)
        console.log(res.data)
        const { image,lastName,firstName,username,email,accessToken} = res.data
        setUser({image,lastName,firstName,username,email})
        setToken(accessToken)
        navigate('/profile')
    }

  return (
    <div className="min-h-screen bg-pink-200 flex justify-center items-center p-4">
    <form onSubmit={hdlSubmit} className="bg-amber-100 p-6 rounded-md w-full max-w-md flex flex-col">
    <p className='text-center'>Login</p>
    <label>username:</label>
    <input
          type="text"
          className={inputStyle}
          name="username"
          placeholder="username"
          onChange={hdlchange}
          value={formLogin.username}/>

     <label htmlFor="">password:</label>
        <input
          type="password"
          className={inputStyle}
          name="password"
          placeholder="password"
          onChange={hdlchange}
          value={formLogin.password}/>

           <button className="bg-pink-400 mt-3 rounded-2xl cursor-pointer hover:bg-blue-300">Login</button>
    </form>
    </div>
  )
}

export default Login