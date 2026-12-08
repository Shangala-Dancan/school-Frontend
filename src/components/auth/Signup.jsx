import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import api from '../api/api';

const Signup = () => {

    const [loading,setLoading]=useState(false)
    const [error,setError]=useState("")
    const [success,setSucess]=useState("")
    const [showPassword,setShowpassword]=useState(false)

    const input_style=`w-full border-1 px-4 py-2 rounded-md pl-10 border-gray-200 outline-none focus:ring-1 focus:ring-blue-600 text-sm text-gray-700 h-11 shadow-sm placeholder:text-gray-400`


    const [formData,setFormData]=useState({
        first_name:"",
        last_name:"",
        email:"",
        password:"",
        phone:"",
        confirmpassword:""
    })

    const HandleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }

const HandleSubmit=async(e)=>{
    e.preventDefault()

    setError('')
    setSucess('')

    try {
        setLoading(true)
        if(formData.password!==formData.confirmpassword){
            setError("Password do not match")
            return;

        }
        else
        {
           const response= await api.post("config/signup/",formData)
           setSucess(response.data.message)
           console.log(response)
        }
        
    } catch (error) {
        console.log(error.response?.data?.message||error.message)
        setError(error.response?.data?.message||error.message|| "something went wrong")


        
    }
    finally{
        setLoading(false)
    }
}

  return (
    <div className="bg-gray-100 min-h-screen justify-center items-center flex p-4">
        <div className="shadow-sm rounded-xl bg-white w-full max-w-md">
            <div className="items-center justify-center flex flex-col">
            <h3 className="font-bold text-gray-800 text-2xl">Signup</h3>
            <p className="text-sm text-gray-600 font-semibold">Create an account!</p>
            </div>

            <form action="" className="m-2" onSubmit={HandleSubmit}>
                {error&&(
                    <p className="text-red-600 bg-red-100 rounded-md flex items-center justify-center px-6 py-3 text-sm mb-2 font-bold">{error}</p>
                )}
                {success&&(
                    <p className="text-green-600 bg-green-100 rounded-md flex items-center justify-center px-6 py-3 text-sm mb-2 font-bold">{success}</p>
                )}
                <div className="relative mb-2">
                <i className="bi bi-person absolute left-3  top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input name="first_name" value={formData.first_name} className={input_style} type="text" placeholder="First name" onChange={HandleChange} required/>
                </div>
                <div className="relative mb-2">
                <i className="bi bi-person absolute left-3  top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input name="last_name" value={formData.last_name} className={input_style} type="text" placeholder="Last name" onChange={HandleChange} required/>
                </div>
                <div className="relative mb-2">
                <i className="bi bi-envelope absolute left-3  top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input name="email" value={formData.email} className={input_style} type="email" placeholder="Email" onChange={HandleChange} required/>
                </div>
                <div className="relative mb-2">
                <i className="bi bi-telephone absolute left-3  top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input name="phone" value={formData.phone} className={input_style} type="tel" placeholder="+254" onChange={HandleChange} required/>
                </div>
                <div className="relative mb-2">
                <i className="bi bi-lock absolute left-3  top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input  name="password" value={formData.password} className={input_style} type={showPassword?"text":"password"} placeholder="Password" onChange={HandleChange} required/>
                 <i onClick={()=>setShowpassword(!showPassword)} className={`bi ${showPassword?"bi-eye-slash":"bi-eye"} absolute top-1/2 right-3 -translate-y-1/2`}></i>
                </div>
                <div className="relative mb-2">
                <i className="bi bi-lock absolute left-3  top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input name="confirmpassword" value={formData.confirmpassword} className={input_style} type={showPassword?"text":"password"} placeholder="Confirm password" onChange={HandleChange} required  />
                <i onClick={()=>setShowpassword(!showPassword)} className={`bi ${showPassword?"bi-eye-slash":"bi-eye"} absolute top-1/2 right-3 -translate-y-1/2`}></i>
                </div>
                <button type="submit" className="bg-green-600 rounded-md w-full px-6 py-2  text-white hover:bg-green-800 mt-3 mb-2">{loading?"Signing up....":"Signup"}</button>
                <p className="flex items-center justify-center gap-3">Already registered? <Link to="/login" className="text-blue-800 text-md">Signin</Link></p>
            </form>
        </div>
    </div>
  )
}

export default Signup