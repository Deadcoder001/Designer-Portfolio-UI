import React from 'react';

const HeaderSection: React.FC = () => {
  return (
    // Replaced JS-based breakpoints with standard Tailwind responsive classes
    <header className="flex w-full justify-center pt-[100px] md:pt-[190px] px-[16px] md:px-[20px] pb-[20px] bg-white font-['Bricolage_Grotesque',_sans-serif] overflow-hidden">
      
      {/* Content Container */}
      <div className="flex flex-col xl:flex-row items-start xl:items-end justify-between w-full max-w-[1800px] gap-8 xl:gap-0">
        
        {/* Headline Section */}
        <div className="flex flex-col items-start w-full xl:flex-1">
          {/* Colin + Star Wrapper */}
          <div className="flex flex-wrap items-center gap-[12px] md:gap-[20px]">
            <h1 className="text-[#029902] font-extrabold text-[120px] sm:text-[150px] md:text-[200px] leading-[0.8] tracking-[-2px] m-0">
              Colin
            </h1>
            
            {/* Custom CSS Star (Scaled dynamically based on screen size) */}
            <div className="flex scale-[0.5] sm:scale-[0.6] md:scale-[0.8] origin-left">
              <div className="w-0 relative h-0 border-b-[100px] border-b-[#FCBE1D] border-l-[50px] border-l-transparent border-r-[50px] border-r-transparent"></div>
              <div className="-ml-[100px] mt-[30px] relative w-0 h-0 border-t-[100px] border-t-[#FCBE1D] border-l-[50px] border-l-transparent border-r-[50px] border-r-transparent"></div>
            </div>
          </div>
          
          <h1 className="text-[#029902] font-extrabold text-[120px] sm:text-[150px] md:text-[200px] leading-[0.8] tracking-[-2px] m-0 w-full whitespace-pre-wrap">
            Gridley
          </h1>
        </div>

        {/* Secondary Text Section */}
        <div className="flex flex-row items-end justify-between w-full xl:max-w-[520px] shrink-0 xl:pb-[16px] font-['Archivo_Narrow',_sans-serif]">
          <div className="flex flex-col justify-end shrink-0 w-[200px] md:w-[300px]">
            <p className="text-[9pt] font-medium text-black leading-[1.3] whitespace-pre-wrap">
              Art direction meets collage chaos. I design bold, layered identities with personality.
            </p>
          </div>
          
          <button className="cursor-pointer flex flex-col justify-end max-w-[120px] shrink-0 text-right hover:opacity-70 transition-opacity">
            <p className="text-[9pt] font-medium text-black leading-[1.3] whitespace-nowrap">
              Scroll for more
            </p>
          </button>
        </div>

      </div>
      
    </header>
  );
};

export default HeaderSection;