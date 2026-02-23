import React from 'react';

const Navbar: React.FC = () => {
  return (
    <header className="w-full flex justify-end items-start px-8 py-6 bg-white">
      <nav className="flex items-center gap-4">
        
        {/* Home Button: Tilts left on hover */}
        <a 
          href="#home" 
          className="relative flex items-center justify-center w-32 h-32 bg-[#FABC15] text-gray-900 font-medium text-lg overflow-hidden rounded-[2.5rem] transition-all duration-300 ease-out hover:scale-105 hover:-rotate-6 hover:shadow-lg hover:brightness-105 group"
        >
          <span className="relative z-10 transition-transform duration-100 group-hover:-translate-y-0.5">
            Home
          </span>
        </a>

        {/* Work Button: Tilts right AND morphs its shape to rounded on hover */}
        <a 
          href="#work" 
          className="flex items-center justify-center w-32 h-32 bg-[#1A47D4] text-blue-100 font-medium text-lg transition-all duration-300 ease-out hover:scale-105 hover:rotate-6 hover:hover:shadow-lg hover:brightness-110 group"
        >
          <span className="transition-transform duration-100 group-hover:-translate-y-0.5">
            Work
          </span>
        </a>

        {/* About Button: Tilts left (text rotation gives a nice playful feel inside the circle) */}
        <a 
          href="#about" 
          className="flex items-center justify-center w-32 h-32 bg-[#E83900] text-gray-900 font-medium text-lg rounded-full transition-all duration-300 ease-out hover:scale-105 hover:-rotate-6 hover:shadow-lg hover:brightness-110 group"
        >
          <span className="transition-transform duration-100 group-hover:-translate-y-0.5">
            About
          </span>
        </a>

      </nav>
      
    </header>
  );
};

export default Navbar;