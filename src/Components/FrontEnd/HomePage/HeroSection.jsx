import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { Typewriter } from 'react-simple-typewriter';

const HeroSection = () => {
  const [bgImage, setBgImage] = useState('');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setBgImage('https://i.ibb.co/1t1pm8D9/4-Cover-Image.jpg'); // small screen bg image
      } else {
        setBgImage('https://i.ibb.co/JRmkwdzm/Bg-Cover-Image.jpg'); // default large screen bg image
      }
    };

    handleResize(); // initial load
    window.addEventListener('resize', handleResize); // update on resize

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDone = () => {
    console.log('Done after 2 loops!');
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage: `url("${bgImage}")`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-[80vh] px-6">
        <h1 className="text-3xl lg:text-6xl font-bold leading-tight mb-4">
          Hello, I'm <br /> Tamanna Sanjana Toma
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-amber-400">
          <Typewriter
            words={['MERN stack Developer','Front End Developer', 'Back End Developer', 'Full-Stack Developer']}
            loop={10}
            cursor
            cursorStyle="_"
            typeSpeed={90}
            deleteSpeed={60}
            delaySpeed={1000}
            onLoopDone={handleDone}
          />
        </h2>

        <NavLink
          to="https://www.linkedin.com/in/tamanna-sanjana/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 px-8 py-3 border-2 border-green-400 text-lg font-semibold rounded-full text-green-400 hover:bg-green-400 hover:text-black transition"
        >
          Hire Me
        </NavLink>
      </div>
    </div>
  );
};

export default HeroSection;
