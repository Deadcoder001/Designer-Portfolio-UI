import React from 'react';

// Reusable Arrow SVG Component
// By passing className as a prop, we can easily change its color using Tailwind's text/fill colors
const ArrowIcon = ({ className = "" }) => (
  <svg 
    width="14" 
    height="10" 
    viewBox="0 0 10 8" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path 
      d="M5.8 8L5.1 7.3L7.9 4.5H0V3.5H7.9L5.1 0.7L5.8 0L9.8 4L5.8 8Z" 
      fill="currentColor" 
    />
  </svg>
);

// Greatly simplified TextLink using Tailwind group-hover
const TextLink: React.FC = () => {
  return (
    // 'group' allows child elements to react when the parent anchor is hovered
    <a 
      href="#about-me" 
      className="group flex items-center gap-2 mt-4 cursor-pointer w-fit"
    >
      <span className="font-['Archivo_Narrow',_sans-serif] font-semibold text-[16px] text-[#1C40CF] group-hover:text-[#F83C00] transition-colors duration-300">
        More about me
      </span>
      
      {/* The arrow shifts right slightly and changes color on hover */}
      <span className="text-[#1C40CF] group-hover:text-[#F83C00] transform group-hover:translate-x-1 transition-all duration-300">
        <ArrowIcon />
      </span>
    </a>
  );
};

export default function AboutSection() {
  return (
    <section className="w-full flex justify-center py-24 md:py-[160px] px-6 bg-white overflow-hidden">
      
      {/* Content Container */}
      <div className="flex flex-col gap-6 items-start w-full max-w-[720px]">
        
        <h2 className="font-['Archivo_Narrow',_sans-serif] font-medium text-[12px] text-black tracking-[0.72px] uppercase whitespace-pre-wrap">
          Mildly impressive moments
        </h2>
        
        <p className="font-['Archivo_Narrow',_sans-serif] font-normal text-[20px] md:text-[24px] text-black leading-[1.3] whitespace-pre-wrap">
          Along the way: featured on Figma Community, invited to speak at a design thing, and once accidentally made a typeface that looked like pasta. My work has shown up in zines, mockups, sticker-covered laptops, and one Berlin subway ad (true story). Small wins, big joy.
        </p>
        
        <TextLink />
        
      </div>
      
    </section>
  );
}