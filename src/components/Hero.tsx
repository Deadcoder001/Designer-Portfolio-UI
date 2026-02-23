import React from 'react';

const Hero: React.FC = () => {
  return (
    // Make sure to import the Bricolage Grotesque font in your global CSS or _document.tsx
    <div className="min-h-screen flex flex-col font-['Bricolage_Grotesque',_sans-serif] bg-white">
      
      {/* Top Section (White Background) */}
      <div className="relative w-full px-6 pt-10 pb-4 flex flex-col md:flex-row md:items-end justify-between z-10">
        
        {/* Title and Star */}
        <div className="flex items-start">
          <h1 className="text-[#029902] text-[6rem] md:text-[9rem] font-extrabold leading-[0.85] tracking-tighter">
            Colin<br />
            Gridley
          </h1>
          
        </div>

        {/* Small Text & Scroll Indicator */}
        <div className="flex flex-row md:flex-row items-end justify-between md:justify-end flex-1 mb-2 ml-4 md:ml-0 gap-8 md:gap-32">
          <p className="text-[9pt] font-semibold text-black max-w-[220px] leading-tight">
            Art direction meets collage chaos. I design bold,<br />
            layered identities with personality.
          </p>
          <span className="text-[9pt] font-semibold text-black">
            Scroll for more
          </span>
        </div>
      </div>

      {/* Bottom Section (Light Blue Background) */}
      <div className="bg-[#DCE6FF] flex-1 relative flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 overflow-hidden pt-20 pb-32">
        
        {/* Abstract Pixel Ring Placeholder 1 */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 opacity-90">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full rotate-[-20deg]">
            <path d="M100 20 C150 20, 180 50, 180 100 C180 150, 150 180, 100 180 C50 180, 20 150, 20 100 C20 50, 50 20, 100 20 Z" stroke="#0000FF" strokeWidth="8" strokeDasharray="10 10" />
            <path d="M100 40 C135 40, 160 60, 160 100 C160 140, 135 160, 100 160 C65 160, 40 140, 40 100 C40 60, 65 40, 100 40 Z" stroke="#0000FF" strokeWidth="12" strokeDasharray="15 15" />
            <rect x="90" y="80" width="60" height="40" fill="#0000FF" />
            <rect x="50" y="90" width="50" height="20" fill="#0000FF" />
          </svg>
        </div>

        {/* Abstract Pixel Ring Placeholder 2 */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 opacity-90">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full rotate-[-20deg]">
            <path d="M100 20 C150 20, 180 50, 180 100 C180 150, 150 180, 100 180 C50 180, 20 150, 20 100 C20 50, 50 20, 100 20 Z" stroke="#0000FF" strokeWidth="8" strokeDasharray="10 10" />
            <path d="M100 40 C135 40, 160 60, 160 100 C160 140, 135 160, 100 160 C65 160, 40 140, 40 100 C40 60, 65 40, 100 40 Z" stroke="#0000FF" strokeWidth="12" strokeDasharray="15 15" />
            <rect x="90" y="80" width="60" height="40" fill="#0000FF" />
            <rect x="50" y="90" width="50" height="20" fill="#0000FF" />
          </svg>
        </div>

        {/* Number '1' at the bottom right */}
        <div className="absolute bottom-10 right-10 md:right-24 md:bottom-12">
          <span className="text-[#0000FF] font-medium text-xl">1</span>
        </div>
        
      </div>
      
    </div>
  );
};

export default Hero;