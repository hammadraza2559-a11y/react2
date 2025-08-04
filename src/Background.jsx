import React from 'react'

const Background = () => {
  return (

 <div className="relative h-screen w-full overflow-hidden">
    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('/img.jpg')`,}} />
<div className="absolute inset-0 bg-gradient-to-r from-[#2926ac]/90 to-[#6128be]/90" />
<div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white px-4">
          <p className="text-sm md:text-base uppercase tracking-widest mb-4">
            Smart Company with Perfect Space
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            POWERFULL WEB HOSTING
          </h1>
          <p className="max-w-2xl mx-auto text-lg mb-8">
            Form male saying she'd so every fifth winged after spirit male land moving won't seasons fish In shall given fifth edition
          </p>
        <a
  href="#"
     className="inline-block px-10 py-3 border-2 border-white text-white font-semibold rounded-full bg-purple hover:bg-[oklch(25.7%_0.09_281.288)] transition">Get Started</a>
</div>
      </div>
    </div>
  )
}
export default Background
