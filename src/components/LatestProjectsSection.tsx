import React from 'react';
import MegaViewAllProjectsButton from './ui/MegaViewAllProjectsButton';

// Replace these placeholder URLs with your actual Figma/local image imports
const imgImageContainer = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
const imgImageContainer1 = "https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=800&auto=format&fit=crop";
const imgImageContainer2 = "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop";
const imgImageContainer3 = "https://images.unsplash.com/photo-1605106702734-205df224ecce?q=80&w=800&auto=format&fit=crop";

// 1. Define the data for your projects
const projectsData = [
  { id: "01", title: "Split Signal", image: imgImageContainer },
  { id: "02", title: "Split Signal", image: imgImageContainer1 },
  { id: "03", title: "Split Signal", image: imgImageContainer2 },
  { id: "04", title: "Split Signal", image: imgImageContainer3 },
];

// 2. Create a reusable Project Card component
interface ProjectCardProps {
  id: string;
  title: string;
  image: string;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ id, title, image, index }) => {
  // Add a right border to the left column (even indexes: 0, 2) on desktop only
  const borderClasses = index % 2 === 0 ? "md:border-r border-[#ebebeb]" : "";
  // Add a bottom border to the top row (indexes: 0, 1) to separate from bottom row
  const bottomBorderClass = index < 2 ? "border-b border-[#ebebeb]" : "";

  return (
    <a href="/case-study" className={`group flex flex-col w-full h-full ${borderClasses} ${bottomBorderClass}`}>
      <article className="flex flex-col h-full cursor-pointer w-full bg-[#f8f8f8] overflow-hidden">
        
        {/* Image Container */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
          <img 
            alt={`Project ${id} - ${title}`} 
            src={image} 
            className="absolute inset-0 w-full h-full object-cover" 
          />
        </div>

        {/* Project Info Bar */}
        <div className="bg-white h-[80px] md:h-[100px] flex flex-row items-center justify-between px-5 md:px-8 shrink-0 w-full border-t border-[#ebebeb]">
          <p className="font-['Archivo_Narrow',_sans-serif] font-medium text-[10px] md:text-[12px] tracking-[0.6px] uppercase text-black">
            Project {id}
          </p>
          <p className="font-['Lisu_Bosa',_sans-serif] font-extralight text-[20px] md:text-[24px] tracking-[-0.4px] text-black">
            {title}
          </p>
        </div>

      </article>
    </a>
  );
};

// 3. Main Section Wrapper
export default function LatestProjectsSection() {
  return (
    <section className="w-full bg-white py-6 px-2 md:py-8 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-[1400px] mx-auto">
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
      <div className="flex justify-center mt-8">
        <MegaViewAllProjectsButton />
      </div>
    </section>
  );
}