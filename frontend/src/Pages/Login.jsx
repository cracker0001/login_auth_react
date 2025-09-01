import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { handleError,handleSuccess } from '../../utils.js';
const Login = () => {
   
   const [userlogin,setUserLogin] = useState({
    email: '',
    password: ''
   })
const navigate = useNavigate();
   const handleChange = (e)=>{
     const {name, value} = e.target;
     setUserLogin((prev)=>({
     ...prev,
      [name]: value
     }))
   }
const handleSubmit = async (e)=>{
  e.preventDefault();
  const { email, password} = userlogin;
  if( !email || !password) {
     handleError('email & password are required')
  }
  else{
    try{
      const url = 'http://localhost:8080/test/login'
      const response = await fetch(url,{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userlogin)
      });
        const result = await response.json();
        console.log(result);
        const {success,message,jwttoken,name,error} = result;
        
        if(success){
          handleSuccess(message);
          localStorage.setItem('token',jwttoken);
          localStorage.setItem('loggedInUser',name);
          setTimeout(()=>{
            navigate('/home')
          },1000)
        }
       else if(message){
        console.log(message)
         const details = message?.details[0].message;
         handleError(details);
       }
  }catch (err) {
   handleError(err)
}
  }

}
  return (
    <div className="w-full h-screen flex justify-center items-center bg-zinc-700">
      <div className="w-[25%] bg-zinc-600 h-[60%] rounded-lg shadow-lg p-6">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-6 text-white">Login</h1>

        {/* Form */}
        <form className="flex flex-col items-center gap-6 w-full"  onSubmit={handleSubmit}>
        
          <input
            onChange={handleChange}
            value={userlogin.email}
            className="w-[90%] px-3 py-2 outline-none bg-zinc-400 rounded-lg text-xl text-white"
            type="email"
            placeholder="Email"
            name="email"
          />
          <input
             onChange={handleChange}
             value={userlogin.password}
            className="w-[90%] px-3 py-2 outline-none bg-zinc-400 rounded-lg text-xl text-white"
            type="password"
            placeholder="Password"
            name="password"
          />

          <button
            type='submit'
            className="w-[90%] bg-zinc-500 hover:bg-blue-700 transition-all py-2 rounded-lg text-xl font-semibold text-white"
          >
           Login
          </button>
          <span className='text-white '>
            Don't have an account? &nbsp;
            <Link to='/signup'>SignUp</Link>
          </span>
        </form>
        <ToastContainer />
      </div>
    </div>
  )
}

export default Login
