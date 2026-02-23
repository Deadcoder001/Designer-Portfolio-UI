import React from 'react';
import imgpaperbg from "../assets/imgpaperbg.jpg";
import imgFilm from "../assets/imgFilm.png";
import imgBrownPaper from "../assets/imgBrownPaper.png";
import imgTape from "../assets/imgTape.png";

export default function PlaygroundSection() {
  return (
    <section
      className="relative w-full h-[500px] md:h-[700px] lg:h-[800px] flex items-center justify-center overflow-hidden"
      style={{ cursor: 'url("https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/2702.svg"), auto' }}
    >
      {/* Paper Background Image */}
      <img 
        alt="Paper Background" 
        src={imgpaperbg} 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
      />

      {/* Main Text Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-[80px] w-full max-w-[1200px]">
        <h2 className="font-['Bricolage_Grotesque',_sans-serif] font-extrabold text-[#7F4D1F] text-[50px] md:text-[80px] leading-[0.8] tracking-[-0.8px] text-center whitespace-pre-wrap drop-shadow-sm">
          Make a mess with me
        </h2>
      </div>
        

      {/* Film Strip - Center Left */}
      <img 
        alt="Film Strip" 
        src={imgFilm} 
        className="absolute z-0 w-[300px] md:w-[600px] top-[10%] md:top-[15%] -left-[100px] md:left-[-5%] -rotate-[20deg] pointer-events-none drop-shadow-lg transition-transform duration-700 hover:scale-105" 
      />

      {/* Brown Paper - Bottom Right */}
      <img 
        alt="Brown Paper Scrap" 
        src={imgBrownPaper} 
        className="absolute z-0 w-[300px] md:w-[530px] -bottom-[100px] md:-bottom-[10px] right-[-40px] md:right-0 -rotate-[8deg] pointer-events-none drop-shadow-xl transition-transform duration-700 hover:scale-105" 
      />

      {/* Tape - Bottom Middle/Right */}
      <img 
        alt="Piece of Tape" 
        src={imgTape} 
        className="absolute z-20 w-[90px] md:w-[216px] bottom-[20px] md:bottom-[60px] right-[20%] md:right-[25%] -rotate-[30deg] pointer-events-none drop-shadow-sm mix-blend-multiply opacity-90" 
      />

    </section>
  );
}