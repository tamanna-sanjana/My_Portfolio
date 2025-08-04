import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Education from '../../../Pages/FrontEnd/Education';
import Skills from '../../../Pages/FrontEnd/Skills';

const Summery = () => {
  const [activeSection, setActiveSection] = useState('education');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <>
      <section
        ref={ref}
        className="bg-[#111] text-white px-4 sm:px-8 md:px-16 lg:px-20"
      >
        {/* Top Headings */}
        <div className="relative flex items-center justify-center">
          {/* Background TEXT */}
          <motion.h1
            className="text-6xl sm:text-[80px] md:text-[100px] lg:text-[120px] font-extrabold text-gray-700 opacity-10 tracking-widest text-center"
            initial={{ rotateY: 90, scale: 0.5 }}
            animate={isInView ? { rotateY: 0, scale: 1 } : {}}
            transition={{ duration: 1, type: 'spring' }}
          >
            SUMMARY
          </motion.h1>

          {/* Overlay "Resume" text */}
          <motion.div
            className="absolute text-center"
            initial={{ y: -40, scale: 0.8 }}
            animate={isInView ? { y: 0, scale: 1 } : {}}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <h2 className="text-3xl sm:text-3xl md:text-4xl font-semibold relative inline-block">
              Resume
              <motion.span
                className="block h-[3px] bg-green-400 mt-1"
                initial={{ width: 0 }}
                animate={isInView ? { width: '100%' } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              ></motion.span>
            </h2>
          </motion.div>
        </div>

        {/* Buttons */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 justify-center mt-10 gap-6 max-w-2xl mx-auto"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.5, type: 'spring', stiffness: 150 }}
        >
          <motion.button
            className={`btn text-xl sm:text-2xl py-5 px-6 rounded-lg border border-gray-600 hover:text-green-400 transition ${
              activeSection === 'education' ? 'text-green-400' : ''
            }`}
            whileHover={{ rotateY: 180 }}
            transition={{ type: 'spring', stiffness: 10 }}
            onClick={() => setActiveSection('education')}
          >
            Education
          </motion.button>

          <motion.button
            className={`btn text-xl sm:text-2xl py-5 px-6 rounded-lg border border-gray-600 hover:text-amber-400 transition ${
              activeSection === 'skills' ? 'text-amber-400' : ''
            }`}
            whileHover={{ rotateY: 180 }}
            transition={{ type: 'spring', stiffness: 10 }}
            onClick={() => setActiveSection('skills')}
          >
            Professional Skill
          </motion.button>
        </motion.div>

        {/* Section Content */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            {activeSection === 'education' && (
              <motion.div
                key="education"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -100, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 100 }}
              >
                <Education />
              </motion.div>
            )}
            {activeSection === 'skills' && (
              <motion.div
                key="skills"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -100, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 100 }}
              >
                <Skills />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default Summery;
