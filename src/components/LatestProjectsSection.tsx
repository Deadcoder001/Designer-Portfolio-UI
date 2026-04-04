import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import MegaViewAllProjectsButton from './ui/MegaViewAllProjectsButton';

// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

// Mock Data
const imgImageContainer = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
const imgImageContainer1 = "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=800&auto=format&fit=crop";
const imgImageContainer2 = "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop";
const imgImageContainer3 = "https://images.unsplash.com/photo-1605106702734-205df224ecce?q=80&w=800&auto=format&fit=crop";

const projectsData = [
  { id: "01", title: "Split Signal", image: imgImageContainer },
  { id: "02", title: "Split Signal", image: imgImageContainer1 },
  { id: "03", title: "Split Signal", image: imgImageContainer2 },
  { id: "04", title: "Split Signal", image: imgImageContainer3 },
];

// Project Card Component
interface ProjectCardProps {
  id: string;
  title: string;
  image: string;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ id, title, image, index }) => {
  // Desktop grid borders: right border for left column, bottom border for top row
  const borderClasses = index % 2 === 0 ? "md:border-r border-[#ebebeb]" : "";
  const bottomBorderClass = index < 2 ? "border-b border-[#ebebeb]" : "";

  return (
    <a 
      href="/case-study" 
      className={`project-card group flex flex-col w-full h-full opacity-0 translate-y-8 ${borderClasses} ${bottomBorderClass}`}
    >
      <article className="flex flex-col h-full cursor-pointer w-full bg-[#f8f8f8] overflow-hidden">
        
        {/* Image Container with Parallax Setup */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
          <div className="parallax-wrapper absolute inset-[-10%] w-[120%] h-[120%]">
            <img 
              alt={`Project ${id} - ${title}`} 
              src={image} 
              className="w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105" 
            />
          </div>
        </div>

        {/* Project Info Bar */}
        <div className="bg-white h-[80px] md:h-[100px] flex flex-row items-center justify-between px-5 md:px-8 shrink-0 w-full border-t border-[#ebebeb] transition-colors duration-300">
          <p className="font-['Archivo_Narrow',_sans-serif] font-medium text-[10px] md:text-[12px] tracking-[0.6px] uppercase text-black">
            Project {id}
          </p>
          <p className="font-['Playfair_Display',_serif] font-normal text-[20px] md:text-[24px] tracking-[-0.4px] text-black">
            {title}
          </p>
        </div>

      </article>
    </a>
  );
};

// Main Section Component
export default function LatestProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // gsap.context handles scoping and easy cleanup in React
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-card');

      cards.forEach((card) => {
        // 1. Reveal Animation for Cards
        gsap.to(card, {
          autoAlpha: 1, // handles opacity and visibility
          y: 0,         // clears the translate-y-8 from Tailwind
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%", 
            toggleActions: "play none none reverse" 
          }
        });

        // 2. Parallax Animation for Images
        const parallaxWrapper = card.querySelector('.parallax-wrapper');
        if (parallaxWrapper) {
          gsap.fromTo(parallaxWrapper, 
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true 
              }
            }
          );
        }
      });

      // 3. Fade in the View All button wrapper
      gsap.fromTo(".btn-wrapper", 
        { autoAlpha: 0, y: 20 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".btn-wrapper",
            start: "top 90%"
          }
        }
      );

    }, sectionRef);

    // Cleanup function: Kills all animations and ScrollTriggers when component unmounts
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-white py-12 px-4 md:py-24 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 w-full max-w-[1400px] mx-auto">
        {projectsData.map((project, index) => (
          <div key={project.id} className="w-full aspect-[5/4] flex">
            <ProjectCard 
              id={project.id} 
              title={project.title} 
              image={project.image} 
              index={index} 
            />
          </div>
        ))}
      </div>
      
      <div className="btn-wrapper flex justify-center mt-12 md:mt-20 opacity-0">
        <MegaViewAllProjectsButton />
      </div>
    </section>
  );
}