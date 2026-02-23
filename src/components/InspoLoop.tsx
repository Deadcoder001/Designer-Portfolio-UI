import React from 'react';

// Replace these with your actual figma imports
const images = [
  "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800&auto=format&fit=crop", // Buddha
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", // Abstract
  "https://images.unsplash.com/photo-1605106702734-205df224ecce?q=80&w=800&auto=format&fit=crop", // Yellow Texture
  "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop", // Orange shapes
  "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=800&auto=format&fit=crop",
];

const InspoLoop: React.FC = () => {
  return (
    <section className="bg-[#FBF9EA] w-full py-20 md:py-32 overflow-hidden flex flex-col gap-10 md:gap-16">
      
      {/* 1. Inline Style Block for the infinite scroll animation */}
      <style>
        {`
          @keyframes custom-marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            animation: custom-marquee 25s linear infinite;
          }
        `}
      </style>

      {/* Header Text */}
      <div className="w-full max-w-[1800px] mx-auto px-2 md:px-8">
        <h2 className="font-['Bricolage_Grotesque',_sans-serif] font-extrabold text-[80px] md:text-[120px] text-[#7F4D1F] leading-[0.8] tracking-[-1.2px] m-0">
          Inspo l∞p
        </h2>
      </div>

      {/* Marquee Container */}
      <div className="relative flex overflow-hidden group w-full bg-[#FBF9EA] px-4 md:px-16">
        
        {/* First Marquee Track */}
        <div className="flex shrink-0 animate-marquee whitespace-nowrap gap-4 md:gap-6 group-hover:[animation-play-state:paused]">
          {images.map((src, index) => (
            <div key={`track1-${index}`} className="relative w-[200px] h-[240px] md:w-[320px] md:h-[380px] overflow-hidden shrink-0">
              <img 
                src={src} 
                alt={`Inspiration ${index + 1}`} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Second Marquee Track (Duplicate for seamless looping) */}
        <div aria-hidden="true" className="flex shrink-0 animate-marquee whitespace-nowrap gap-4 md:gap-6 group-hover:[animation-play-state:paused]">
          {images.map((src, index) => (
            <div key={`track2-${index}`} className="relative w-[200px] h-[240px] md:w-[320px] md:h-[380px] overflow-hidden shrink-0">
              <img 
                src={src} 
                alt={`Inspiration ${index + 1}`} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default InspoLoop;