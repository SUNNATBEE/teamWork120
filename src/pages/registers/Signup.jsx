import React from 'react'
import Rasim from "../../assets/Side Image.png"
import gogle from "../../assets/Icon-Google.png"
import { Link } from "react-router-dom"

const Signup = () => {
return ( <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gray-100 p-6 md:p-20 gap-8 md:gap-24">


   
  <div className="md:w-1/2 w-full">  
    <img src={Rasim} alt="Side" className="w-full h-auto object-cover rounded-2xl"/>  
  </div>  


  <div className="flex flex-col w-full md:w-[350px] bg-white p-8 rounded-2xl shadow-lg">  
    <h1 className="text-4xl font-bold text-gray-800 text-center">Create an account</h1>  
    <h2 className="text-lg mt-2 mb-6 text-gray-500 text-center">Enter your details below</h2>  

    <input type="text" className="border-b p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-red-400" placeholder="Name"/>  
    <input type="text" className="border-b p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-red-400" placeholder="Email or Phone Number"/>  
    <input type="password" className="border-b p-3 mb-6 focus:outline-none focus:ring-2 focus:ring-red-400" placeholder="Password"/>  

    <button className="bg-red-500 text-white p-3 rounded-md hover:bg-red-600 transition mb-4">Create Account</button>  

    <button className="bg-amber-50 text-black border border-black flex items-center justify-center gap-2 p-3 rounded-md hover:bg-amber-100 transition mb-6">  
      <img src={gogle} alt="Google logo" className="w-5 h-5" />  
      Sign up with Google  
    </button>  

    <p className="text-center text-gray-700">  
      Already have an account?{" "}  
      <Link to="/login" className="text-red-500 font-semibold hover:underline">Login</Link>  
    </p>  
  </div>  

</div>  

)
}

export default Signup
