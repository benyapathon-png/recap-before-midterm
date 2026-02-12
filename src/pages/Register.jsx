
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

function Register() {
  const [formData, setFormData] = useState({
    username:"",
    password:"",
    email:"",
    phone:""
  });
  const inputStyle = "border p-0.5 px-2 border-gray rounded-md";

  const hdlChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    console.log(name, value);
  };

  const navigate = useNavigate()

  const hdlSubmit = async (evt) => {
    evt.preventDefault()

    try {
        const res = await axios.post(
            "https://jsonplaceholder.typicode.com/posts",formData,
        )
        console.log("Register success",res.data)
        toast.success("ลงทะเบียนสำเร็จ")
        navigate('/post')
        } catch (error) {
        console.log("error")
        toast.error("ลงทะเบียนผิดพลาด")
    }

  }

  return (
    <div className="min-h-screen bg-pink-200 flex justify-center items-center p-4">
      <form onSubmit={hdlSubmit} className="bg-amber-100 p-6 rounded-md w-full max-w-md flex flex-col">
        <p className="text-center">Create Account</p>
        <label htmlFor="">username:</label>
        <input
          type="text"
          className={inputStyle}
          name="username"
          placeholder="username"
          onChange={hdlChange}
          value={formData.username}
        />
        <label htmlFor="">password:</label>
        <input
          type="password"
          className={inputStyle}
          name="password"
          placeholder="password"
          onChange={hdlChange}
          value={formData.password}
        />
        <label htmlFor="">email:</label>
        <input type="text" 
        className={inputStyle} 
        onChange={hdlChange} 
        name="email"
        placeholder="example@email.com"
        value={formData.email}/>
        <label htmlFor="">phone:</label>
        <input type="text" 
        className={inputStyle}
        name="phone" 
        onChange={hdlChange} 
        value={formData.phone}/>
        <button className="bg-pink-400 mt-3 rounded-2xl cursor-pointer hover:bg-blue-300">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
