import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { AuthContext } from '../context/AuthContext';


const Login = () => {
    const navigate=useNavigate()
    const {setToken,setUser}=useContext(AuthContext);
    const [showPassword,setShowpassword]=useState(false)
    const [loading,setLoading]=useState(false)
    const [success,setSucess]=useState("")
    const [error,setError]=useState("");

    const [formData,setFormData]=useState({
        email:"",
        password:""
    })


    const HandleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }

    const HandleSubmit=async(e)=>{
        e.preventDefault()

        try {
            setLoading(true)
            setError("")
            setSucess("")

            const response=await api.post("config/signin/",formData)

            if(response.data.error){
                setError(response.data.error)
            }
            console.log(response)
            setSucess(response.data.message)

            const {access_token,refresh,first_name,role}=response.data;

            console.log("access_token",access_token)
            const userData={first_name,role}

            setToken(access_token)
            setUser(userData)

            localStorage.setItem("access_token",access_token)
            localStorage.setItem("refresh",refresh)
            localStorage.setItem("user",JSON.stringify(userData))



            if(role==="student"){
                navigate("/student-dashboard")
            }
            else if(role==="tearcher"){
                navigate("/")
            }
            else if(role==="admin"){
                navigate("/")
            }
            
        } catch (error) {

            console.log(error.response?.data?.message)
            setError(error.response?.data?.error)
            
        }
        finally{
            setLoading(false)
        }
    }

  return (
    <div className="bg-gray-100 min-h-screen justify-center items-center flex p-6">

        <div className="shadow-md rounded-xl bg-white w-full max-w-md">

            <div className="justify-center items-center flex flex-col p-6">
            <h2 className="text-2xl font-bold text-gray-800">Signin</h2>
            <p className="text-sm mb-6 text-gray-600">Welcome back! Please login to your account</p>
            </div>

            <form action="" className="p-6" onSubmit={HandleSubmit}>
                {success&&(
                    <p className="px-6 py-4 b bg-green-100 text-green-600 text-md font-bold mb-3 rounded-md flex justify-center">{success}</p>
                )}
                {error&&(
                    <p className="bg-red-100 text-red-600 mb-2 rounded-md flex justify-center">{error}</p>
                )}
                <div className="relative">
                <i className="absolute bi bi-envelope left-3 top-1/2 text-gray-700 -translate-y-1/2"></i>
                <input value={formData.email} name="email" onChange={HandleChange} type="email" placeholder="Enter your email" className="border px-6 py-2 rounded-md p-3 pl-10 focus:ring-1 outline-none border-gray-400 w-full focus:ring-green-600"/>
                </div>

                <div className="relative mt-4">
                    <i className="bi bi-lock absolute top-1/2 text-gray-500 -translate-y-1/2 left-3"></i>
                    <input onChange={HandleChange} name="password" value={formData.password}  type={showPassword?"text":"password"} placeholder="Enter your password" className="border border-gray-400 outline-none w-full px-6 py-2 focus:ring-1 pl-10 focus:ring-green-600 rounded-md"/>
                    <i onClick={()=>setShowpassword(!showPassword)} className={`bi ${showPassword?"bi-eye-slash":"bi-eye"} right-3 absolute text-gray-700 top-1/2 -translate-y-1/2`}></i>
                </div>

                <button type="submit" className="bg-green-500 rounded-md text-white px-8 py-2  mt-4  w-full ">{loading?"Signinn in...":"Signin"}</button>
            </form>

            <p className="text-center mt-4 p-6 text-black">I don't have an account? <Link to="/signup" className="text-blue-500">Signup</Link></p>

        </div>

    </div>
  )
}

export default Login