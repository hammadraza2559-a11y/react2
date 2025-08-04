import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        
        <div>
          <h3 className="text-white font-bold text-lg mb-4">About Us</h3>
          <p className="mb-6">
            Heaven fruitful doesn't over lesser days appear creeping seasons so behold bearing days open
          </p>
          <h1 className="text-white text-3xl font-bold">
            <span className="text-white">Lora</span>
            <span className="text-gray-300">Host</span>
          </h1>
        </div>

        
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Contact Info</h3>
          <p className="mb-2">Address: Your address goes here, your demo address.</p>
          <p className="mb-2">Phone: +880 44338899</p>
          <p>Email: info@colorlib.com</p>
        </div>

        
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Important Link</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">WHMCS-bridge</a></li>
            <li><a href="#" className="hover:text-white">Search Domain</a></li>
            <li><a href="#" className="hover:text-white">My Account</a></li>
            <li><a href="#" className="hover:text-white">Shopping Cart</a></li>
            <li><a href="#" className="hover:text-white">Our Shop</a></li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Newsletter</h3>
          <p className="mb-6">
            Heaven fruitful doesn't over lesser in days. Appear creeping seasons deve behold bearing days open
          </p>
          <form className="flex ">
         <input
  type="email"
  placeholder="Your Email Address"
  className="w-full p-3 rounded-l-full focus:outline-none text-black bg-white"
/>

            <button className="bg-purple-600 hover:bg-purple-700 text-white px-5 rounded-r-full">
              →
            </button>
          </form>
        </div>
      </div>

    
      <div className="border-t border-gray-700 mt-12 pt-6 text-sm flex flex-col lg:flex-row items-center justify-between">
        <p className="mb-4 lg:mb-0">
          Copyright ©2025 All rights reserved | This template is made with{" "}
          <span className="text-purple-500">❤</span> by{" "}
          <a href="https://colorlib.com" className="text-purple-400 hover:text-purple-300">Colorlib</a>
        </p>
        <div className="flex space-x-4">
          <a href="#" className="text-white hover:text-gray-400 text-xl"><i className="fab fa-facebook-f"></i></a>
          <a href="#" className="text-white hover:text-gray-400 text-xl"><i className="fab fa-twitter"></i></a>
          <a href="#" className="text-white hover:text-gray-400 text-xl"><i className="fab fa-dribbble"></i></a>
          <a href="#" className="text-white hover:text-gray-400 text-xl"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
