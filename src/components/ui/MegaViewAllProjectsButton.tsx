import React from 'react';

interface MegaViewAllProjectsButtonProps {
  onClick?: () => void;
  className?: string;
}

const MegaViewAllProjectsButton: React.FC<MegaViewAllProjectsButtonProps> = ({
  onClick,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      className={`group px-[100px] py-10 rounded-full bg-[#1C40CF] text-white text-2xl font-extrabold shadow-lg hover:bg-[#163399] transition-colors duration-200 relative overflow-hidden ${className}`}
    >
      <span className="relative z-10">View All Projects</span>
      <span className="absolute left-1/2 -translate-x-1/2 bottom-6 w-3/4 h-1.5 bg-white rounded-full opacity-80 transition-all duration-300 scale-x-0 group-hover:scale-x-100 pointer-events-none" />
    </button>
  );
};

export default MegaViewAllProjectsButton;