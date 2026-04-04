import React from 'react';

const ContentContainer: React.FC = () => {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#DAE8FF]/95 backdrop-blur-sm flex items-center justify-center h-[200px] md:h-[300px] w-[90%] md:w-[70%] max-w-[900px] px-8 md:px-[80px] ">
      <div className="flex flex-col font-['Bricolage_Grotesque',_sans-serif] font-extrabold justify-center leading-[0.8] text-[#1C40CF] text-center tracking-[-1.2px]">
        {/* Responsive Text Sizing & Hover Effect */}
        <h2 className="block text-[40px] sm:text-[70px] lg:text-[100px] decoration-[#7F4D1F] transition-all duration-500 hover:text-[#029902] hover:-translate-y-1">
          Let’s work together
        </h2>
      </div>
    </div>
  );
};

export default function ContactSection() {
  const numberOfStripes = 36;
  
  return (
    <div className="w-full px-4 md:px-6 py-10 flex justify-center">
      <section className="w-full max-w-[1400px] aspect-[2/1] min-h-[400px] max-h-[700px] ">
        <a 
          href="mailto:hello@colingridley.com" 
          className="relative block w-full h-full cursor-pointer"
          aria-label="Send an email to Colin Gridley to work together"
        >
          {/* Striped Background Container */}
          <div className="flex w-full h-full transition-transform duration-1000 ease-out group-hover:scale-[1.05]">
            {Array.from({ length: numberOfStripes }).map((_, index) => (
              <div 
                key={`stripe-${index}`}
                className={`flex-1 h-full transition-colors duration-500 ${index % 2 === 0 ? 'bg-[#029902] group-hover:bg-[#1C40CF]' : 'bg-[#DAE8FF] group-hover:bg-[#FCBE1D]'}`} 
                aria-hidden="true"
              />
            ))}
          </div>

          {/* Central Overlay Box */}
          <ContentContainer />
        </a>
      </section>
    </div>
  );
}