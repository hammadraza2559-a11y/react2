import React from 'react';

const Subscribe = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center px-4">
      <h2 className="text-4xl font-bold text-indigo-900 mb-4">
        Subscribe To Get Our Newsletter
      </h2>
      <p className="text-gray-500 max-w-2xl mb-8">
        Man greater image shall land air winged place seas replenish whose winged great fifth fruitful. Set days sea over morning.
      </p>

      <form className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xl">
        <input
          type="email"
          placeholder="Enter Your email"
          className="flex-grow px-4 py-3 border-b-2 border-gray-300 focus:outline-none focus:border-indigo-500 bg-transparent text-gray-700"
        />
        <button
          type="submit"
          className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-full shadow-lg transition duration-300"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default Subscribe;
