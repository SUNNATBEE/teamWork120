import React from 'react'
import Rasim from "../../assets/Side Image.png"

const Login = () => {
return ( <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6"> <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-2xl overflow-hidden max-w-4xl w-full">


    <div className="md:w-1/2 w-full hidden md:block">  
      <img src={Rasim} alt="Side" className="h-full w-full object-cover"/>  
    </div>  

    <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center items-center">  
      <h1 className="text-4xl font-extrabold mb-4 text-gray-800 text-center">Log in to Exclusive</h1>  
      <p className="text-gray-500 mb-8 text-center">Enter your details below</p>  

      <input type="email" placeholder="Email" className="w-full mb-4 p-3 border-b border-gray-300 focus:outline-none focus:ring-2 "/>  
      <input type="password" placeholder="Password" className="w-full mb-6 p-3 border-b border-gray-300 focus:outline-none focus:ring-2"/>  

      <button className="w-full bg-red-600 text-white p-3 rounded-lg hover:bg-red-700 transition-colors mb-4">Log In</button>  
      <button className="w-full text-red-600 border border-red-600 p-3 rounded-lg hover:bg-red-50 transition-colors">Forget Password?</button>  
    </div>  

  </div>  
</div>  

)
}

export default Login
