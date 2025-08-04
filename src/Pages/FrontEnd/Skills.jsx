import React from 'react';
import { motion } from 'framer-motion';

// Individual skill bar component
const SkillBar = ({ name, value }) => (
  <motion.div
    className="mb-4"
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    viewport={{ once: true }}
  >
    <div className="flex justify-between text-sm mb-1 text-white">
      <span>{name.toUpperCase()}</span>
      <span>{value}%</span>
    </div>
    <div className="w-full h-4 bg-gray-800 rounded-2xl overflow-hidden">
      <div
        className="h-full bg-gradient-to-r from-primary to-green-400"
        style={{ width: `${value}%` }}
      ></div>
    </div>
  </motion.div>
);

// Main Skills component
const Skills = () => {
  // Local hardcoded skills (no delay)
  const designSkills = [
    { id: 1, name: 'Figma', value: 85 },
    { id: 2, name: 'Adobe XD', value: 75 },
    { id: 3, name: 'Photoshop', value: 70 },
    { id: 4, name: 'Illustrator', value: 65 },
  ];

  const devSkills = [
    { id: 1, name: 'HTML', value: 95 },
    { id: 2, name: 'CSS', value: 90 },
    { id: 3, name: 'JavaScript', value: 85 },
    { id: 4, name: 'React', value: 80 },
    { id: 5, name: 'Tailwind CSS', value: 85 },
  ];

  return (
    <motion.div
      className="bg-[#111] text-white py-12 px-6 sm:px-10 md:px-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Heading */}
      <motion.div
        className="text-3xl sm:text-4xl font-bold mb-10 text-center md:text-left"
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Skills Overview
      </motion.div>

      {/* Skill Grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Design Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold mb-6 text-center md:text-left">
            Design Skill
          </h2>
          {designSkills.map((skill) => (
            <SkillBar key={skill.id} name={skill.name} value={skill.value} />
          ))}
        </motion.div>

        {/* Development Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold mb-6 text-center md:text-left">
            Development Skill
          </h2>
          {devSkills.map((skill) => (
            <SkillBar key={skill.id} name={skill.name} value={skill.value} />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Skills;
