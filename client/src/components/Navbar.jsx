import React from 'react';

const Navbar = () => {
  return (
    <div className="absolute top-0 left-0 text-2xl font-bold z-10 bg-slate-900/50 backdrop-blur-md px-5 py-2.5 rounded-b-lg m-0 flex items-center justify-between w-full">
      <span className="text-white">AVENGERS ENDGAME</span>
      <div className="flex items-center gap-5 mr-5">
        <a href="#" className="text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300 text-sm px-3 py-2 rounded-md font-medium">Home</a>
        <a href="#" className="text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300 text-sm px-3 py-2 rounded-md font-medium">Video</a>
        <a href="#" className="text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300 text-sm px-3 py-2 rounded-md font-medium">Gallery</a>
        <a href="#" className="text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300 text-sm px-3 py-2 rounded-md font-medium">Contact</a>
        <button className="text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300 text-sm px-3 py-2 rounded-md font-medium bg-transparent border-none cursor-pointer">Login</button>
      </div>
    </div>
  );
};

export default Navbar;