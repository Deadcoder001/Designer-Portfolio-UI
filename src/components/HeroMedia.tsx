import React from 'react';

const HeroMedia: React.FC = () => {
  return (
    <section
      aria-hidden="true"
      role="presentation"
      className="w-100px h-170 relative overflow-hidden "
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
        controlsList="nodownload"
      >
        <source
          src="https://res.cloudinary.com/dktapziq9/video/upload/v1771839065/CEREAL_-_Animated_Student_Film_1080p_tiypa3.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      {/* Optional overlay for readability */}
      {/* <div className="absolute inset-0 bg-black/30"></div> */}
    </section>
  );
};

export default HeroMedia;