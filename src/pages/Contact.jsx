import React from 'react'

const Contact = () => {
  return (
<div className="container mx-auto px-4 py-12 font-sans text-gray-700">

  <div className="mb-10 text-sm">
        <span className="text-white">Home</span>
        <span className="mx-2">/</span>
        <span className="font-medium text-gray">Contact</span>
  </div>

      <div className="flex flex-col lg:flex-row gap-8 text-white">
        <div className="w-full lg:w-[340px] shadow-lg rounded-md p-8 bg-white/5 h-fit">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-[#DB4444] p-2 rounded-full text-white">
                📱
              </div>
              <h3 className="font-semibold text-base text-white">Call To Us</h3>
            </div>
            <p className="text-sm">We are available 24/7, 7 days a week.</p>
            <p className="text-sm font-medium text-white">Phone: +8801611112222</p>
          </div>

          <hr className="my-8 border-gray-300" />

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-[#DB4444] p-2 rounded-full text-white">
                ✉️
              </div>
              <h3 className="font-semibold text-base text-white">Write To US</h3>
            </div>
            <p className="text-sm ">Fill out our form and we will contact you within 24 hours.</p>
            <p className="text-sm font-medium text-white">Emails: customer@exclusive.com</p>
            <p className="text-sm font-medium text-white">Emails: support@exclusive.com</p>
          </div>
        </div>

        <div className="flex-1 shadow-lg rounded-md p-8 bg-white/5 text-black">
          <form className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input 
                type="text" 
                placeholder="Your Name *" 
                className="bg-white/100 rounded px-4 py-3 focus:outline-none focus:ring-1 focus:ring-red-400 placeholder:text-gray-400"
                required
              />
              <input 
                type="email" 
                placeholder="Your Email *" 
                className="bg-white/100 rounded px-4 py-3 focus:outline-none focus:ring-1 focus:ring-red-400 placeholder:text-gray-400"
                required
              />
              <input 
                type="tel" 
                placeholder="Your Phone *" 
                className="bg-white/100 rounded px-4 py-3 focus:outline-none focus:ring-1 focus:ring-red-400 placeholder:text-gray-400"
                required
              />
            </div>

            <textarea 
              placeholder="Your Message" 
              className="bg-white/100 rounded px-4 py-3 h-52 w-full resize-none focus:outline-none focus:ring-1 focus:ring-red-400 placeholder:text-gray-400"
            ></textarea>

            <div className="flex justify-end ">
              <button 
                type="submit"
                className="bg-white/100 text-black px-8 py-3 rounded hover:bg-red-600 transition-colors"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>    

  )
}

export default Contact