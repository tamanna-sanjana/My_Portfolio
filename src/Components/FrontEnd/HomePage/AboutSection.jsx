import React, { useRef } from 'react';
import { NavLink } from 'react-router'; // Correct import
import Counter from '../../../Pages/FrontEnd/Counter';
import { motion, useInView } from 'framer-motion';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <>
      <section
        className="bg-[#111] text-white py-16 sm:py-20 px-4 sm:px-8 md:px-20"
        id="about"
        ref={ref}
      >
        {/* Headings */}
        <div className="text-center mb-12 relative">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={isInView ? { opacity: 0.1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="text-[60px] sm:text-[100px] md:text-[120px] font-extrabold text-gray-700 leading-none select-none"
          >
            ABOUT ME
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 2 }}
            className="text-2xl sm:text-3xl font-semibold relative -top-12 sm:-top-20 inline-block border-b-2 border-green-400 pb-1 z-10"
          >
            Know Me More
          </motion.h2>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 -mt-8">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 3 }}
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
              I'm <span className="text-amber-400">Tamanna Sanjana Toma</span>, a Full-Stack Developer
            </h3>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              I'm a passionate MERN Stack Developer specializing in building full-stack web
              applications using MongoDB, Express.js, React, and Node.js. I turn complex problems
              into efficient, scalable solutions that deliver real value.
            </p>
            <p className="text-gray-300 text-sm sm:text-base">
              As a full-stack web developer, I specialize in creating modern, responsive, and
              performance-driven applications. With a strong foundation in the MERN stack, I love
              solving real-world problems through clean code and smart design.
            </p>
          </motion.div>

          {/* Right Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 3 }}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row justify-between border-b border-gray-600 pb-2 text-sm sm:text-base">
              <span className="text-gray-400">Name:</span>
              <span className="text-white">Tamanna Sanjana Toma</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between border-b border-gray-600 pb-2 text-sm sm:text-base">
              <span className="text-gray-400">Email:</span>
              <a
                href="mailto:tamannasanjana01@gmail.com"
                className="text-green-400 hover:underline"
              >
                tamannasanjana01@gmail.com
              </a>
            </div>
            <div className="flex flex-col sm:flex-row justify-between border-b border-gray-600 pb-2 text-sm sm:text-base">
              <span className="text-gray-400">Age:</span>
              <span className="text-white">21</span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between border-b border-gray-600 pb-2 text-sm sm:text-base">
              <span className="text-gray-400">From:</span>
              <span className="text-white">Sylhet, Bangladesh</span>
            </div>

            {/* Download CV Button */}
            <div className="pt-4">
              <NavLink
                to="https://drive.google.com/file/d/1Mu3A7HXuN2SUw-bb3FnotsKPFMI_jXkP/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-green-500 transition text-center w-full sm:w-auto"
              >
                Download CV
              </NavLink>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated Counter Section */}
      <Counter />
    </>
  );
};

export default AboutSection;
