import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const [education, setEducation] = useState([]);

  useEffect(() => {
    fetch('/education.json')
      .then(res => res.json())
      .then(data => {
        setEducation(data || []);
        console.log(data);
      })
      .catch(err => console.error("Failed to fetch education:", err));
  }, []);

  return (
    <motion.div
      className="px-4 md:px-20 py-10 bg-[#111]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Title */}
      <motion.p
        className="text-center text-3xl md:text-5xl font-bold mb-10 text-white"
        initial={{ y: -40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Education
      </motion.p>

      {/* Education Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-2 sm:px-4 md:px-10">
        {education.map((item, index) => (
          <motion.div
            key={index}
            className="bg-base-100 shadow-2xl rounded-xl p-6 transition-transform transform text-white"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl md:text-2xl font-semibold">{item.course_name}</h2>
            <h3 className="text-lg md:text-xl font-medium mt-1">{item.institution}</h3>
            <h4 className="text-md md:text-lg mt-1">{item.passing_year}</h4>
            <p className="text-base mt-3">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Education;
