import React from 'react';

const ContentContainer: React.FC = () => {
  return (
    // Centers the box in the middle of the screen
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#DAE8FF] flex items-center justify-center h-[200px] md:h-[350px] w-[90%] md:w-[80%] max-w-[1200px] px-8 md:px-[80px]">
      
      <div className="flex flex-col font-['Bricolage_Grotesque',_sans-serif] font-extrabold justify-center leading-[0.8] text-[#1C40CF] text-center tracking-[-1.2px]">
        
        {/* Responsive Text Sizing & Hover Effect */}
        <h2 className="block text-[48px] sm:text-[80px] lg:text-[120px] decoration-[#7F4D1F]">
          Let’s work together
        </h2>
        
      </div>

    </div>
  );
};

export default function ContactSection() {
  // Dynamically generate the 36 alternating striped columns
  const numberOfStripes = 36;
  
  return (
    <section className="w-full h-[600px] md:h-screen min-h-[500px] max-h-[900px]">
      <a 
        href="mailto:hello@colingridley.com" 
        className="relative block w-full h-full cursor-pointer group"
        aria-label="Send an email to Colin Gridley to work together"
      >
        
        {/* Striped Background Container */}
        <div className="flex w-full h-full">
          {Array.from({ length: numberOfStripes }).map((_, index) => (
            <div 
              key={`stripe-${index}`}
              className={`flex-1 h-full ${index % 2 === 0 ? 'bg-[#029902]' : 'bg-[#DAE8FF]'}`} 
              aria-hidden="true" // Hide from screen readers as this is purely decorative
            />
          ))}
        </div>

        {/* Central Overlay Box */}
        <ContentContainer />
        
      </a>
    </section>
  );
}