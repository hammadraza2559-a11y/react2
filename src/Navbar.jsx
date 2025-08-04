import React from 'react'

const Navbar = () => {
  return (

<nav class="  bg-gradient-to-r from-indigo-800 to-purple-800 text-white px-6 py-4 flex items-center justify-between">
 
  <div class="text-2xl font-semibold ">
   <img src="./img2.jpg" alt="" class=""/>
  </div>

  
  <div class="hidden md:flex space-x-10 text-white font-medium">
    <a href="#" class="hover:text-gray-300">Home</a>
    <a href="#" class="hover:text-gray-300">Features</a>
    <a href="#" class="hover:text-gray-300">Service</a>
    <a href="#" class="hover:text-gray-300">Pricing</a>
    <a href="#" class="hover:text-gray-300">Pages</a>
    <a href="#" class="hover:text-gray-300">Contact</a>
  </div>

 
  <div class="flex items-center space-x-4">
    <a href="#" class="flex items-center space-x-1 text-white hover:text-gray-300">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
>
        <path stroke-linecap="round" stroke-linejoin="round"
          d="M7 8h10M7 12h6m-6 4h8m4-12H5a2 2 0 00-2 2v14l4-4h12a2 2 0 002-2V6a2 2 0 00-2-2z"></path>
      </svg>
      <span>Live Chat</span>
    </a>
    <a href="#"
      class="border border-white text-white px-6 py-2 rounded-full hover:bg-white hover:text-purple-700 transition">
      Login
    </a>
  </div>
</nav>
         
  )
}

export default Navbar
