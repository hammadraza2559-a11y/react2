import React from 'react'

const DomainSearch = () => {
  return (
        <div className="bg-[#f9f9ff] py-12 px-4 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1859]">
        Search Your <br /> Domain Now!
      </h2>
<div className="flex flex-col w-full md:w-3/4">
        <div className="flex w-full">
          <input
            type="text"
            placeholder="Enter Your Domain name"
            className="flex-1 border border-gray-300 px-6 py-4 rounded-l-md text-sm focus:outline-none"
          />
          <button className="bg-gradient-to-r  from-[#2926ac] to-[#6128be] text-white font-semibold px-8 py-4 rounded-r-md shadow-md hover:opacity-90 transition">
            Search
          </button>
        </div>
        <div className="flex flex-wrap gap-6 mt-6 items-center">
          {[
            { label: '.com', price: '$5.99' },
            { label: '.net', price: '$5.99' },
            { label: '.org', price: '$5.99' },
            { label: '.in', price: '$5.99' },
          ].map((tld, i) => (
            <label key={i} className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="form-checkbox h-4 w-4 text-[#2926ac]" />
              <span>
                <span className="font-bold text-[#1e1859]">{tld.label}</span>{' '}
                <span className="text-gray-500">({tld.price})</span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DomainSearch
