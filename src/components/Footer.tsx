import React from 'react';

// 1. Define the prop type so TypeScript knows what to expect
interface FooterProps {
  cutShapesInHalf?: boolean;
}

export default function Footer({ cutShapesInHalf = false }: FooterProps) {
  const currentYear = new Date().getFullYear(); 

  return (
    <footer className={`relative w-full flex flex-col items-center pt-24 md:pt-[200px] gap-10 md:gap-16 bg-white overflow-hidden ${cutShapesInHalf ? 'pb-0' : 'pb-6 md:pb-10'}`}>
      
      {/* Footer Content Bar */}
      <div className="w-full max-w-[1800px] px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 font-['Archivo_Narrow',_sans-serif] font-medium text-black text-[16px] z-10">
        <div className="flex-1 text-center md:text-left">
          <p>© {currentYear}</p>
        </div>

        <div className="flex items-center gap-3">
          <a href="#home" className="hover:text-[#029902] hover:underline decoration-dotted underline-offset-4 transition-all">Home</a>
          <span aria-hidden="true" className="w-[4px] h-[4px] bg-[#7F4D1F] rounded-full"></span>
          <a href="#work" className="hover:text-[#029902] hover:underline decoration-dotted underline-offset-4 transition-all">Work</a>
          <span aria-hidden="true" className="w-[4px] h-[4px] bg-[#7F4D1F] rounded-full"></span>
          <a href="#about" className="hover:text-[#029902] hover:underline decoration-dotted underline-offset-4 transition-all">About</a>
        </div>

        <div className="flex-1 text-center md:text-right">
          <p>Colin Gridley</p>
        </div>
      </div>

      {/* Decorative Shapes Container with minimal blur hover effect */}
      <div className={`w-full max-w-[1800px] px-6 md:px-12 flex flex-row items-end justify-center gap-2 md:gap-4 transition-transform duration-500 group ${cutShapesInHalf ? 'translate-y-[30%]' : ''}`}>
        <div
          aria-hidden="true"
          className="bg-[#FCBE1D] flex-1 aspect-square rounded-[2rem] md:rounded-[100px] transition-all duration-300 group-hover:blur-[2px] hover:!blur-0 hover:scale-105 z-10 cursor-pointer"
        />
        <div
          aria-hidden="true"
          className="bg-[#1C40CF] flex-1 aspect-square transition-all duration-300 group-hover:blur-[2px] hover:!blur-0 hover:scale-105 z-10 cursor-pointer"
        />
        <div
          aria-hidden="true"
          className="bg-[#F83C00] flex-1 aspect-square rounded-full transition-all duration-300 group-hover:blur-[2px] hover:!blur-0 hover:scale-105 z-10 cursor-pointer"
        />
      </div>
      
    </footer>
  );
}