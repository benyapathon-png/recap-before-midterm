
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { registerValidator } from "../validators/register.validator";
import { set } from "zod";

function Register() {
  const [formData, setFormData] = useState({
    username:"",
    password:"",
    email:"",
    phone:""
  });

  const [error,setError] = useState(null)

  const inputStyle = "border p-0.5 px-2 border-gray rounded-md";

  const hdlChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    console.log(name, value);
  };

  const navigate = useNavigate()

  const hdlSubmit = async (evt) => {
    evt.preventDefault()
    setError({})
    const result = registerValidator.safeParse(formData)

    if(!result.success) {
    const {fieldErrors} = result.error.flatten()
    console.log(fieldErrors)
    setError(fieldErrors)
    return;
    }

    console.log(result.error.flatten())

    
    //flatten method zod ที่เตตรีม error 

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

  console.log("error",error)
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
          value={formData.username}/>
          {error?.username && <p className="text-red-700">{error?.username[0]}</p>}

        <label htmlFor="">password:</label>
        <input
          type="password"
          className={inputStyle}
          name="password"
          placeholder="password"
          onChange={hdlChange}
          value={formData.password}/>
          {error?.password && <p className="text-red-700">{error?.password[0]}</p>}

        <label htmlFor="">email:</label>
        <input type="text" 
        className={inputStyle} 
        onChange={hdlChange} 
        name="email"
        placeholder="example@email.com"
        value={formData.email}/>
         {error?.email && <p className="text-red-700">{error?.email[0]}</p>}

        <label htmlFor="">phone:</label>
        <input type="text" 
        className={inputStyle}
        name="phone" 
        onChange={hdlChange} 
        value={formData.phone}/>
        {error?.phone && <p className="text-red-700">{error?.phone[0]}</p>}

        <button className="bg-pink-400 mt-3 rounded-2xl cursor-pointer hover:bg-blue-300">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
