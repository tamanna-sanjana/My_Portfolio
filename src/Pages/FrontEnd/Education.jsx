import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaSchool } from "react-icons/fa";
import { MdSchool } from "react-icons/md";

const educationData = [
  {
    title: "Secondary School Certificate (SSC)",
    institute: "Hazrath Omar Faruque (R.) Academy",
    year: "2016 – 2018",
    icon: <FaSchool className="text-4xl text-green-400" />,
  },
  {
    title: "Higher Secondary Certificate (HSC)",
    institute: "Sylhet Science & Technology College",
    year: "2018 – 2020",
    icon: <MdSchool className="text-4xl text-green-400" />,
  },
  {
    title: "B.Sc. in Computer Science & Engineering",
    institute: "Metropolitan University, Sylhet",
    year: "2022 – Present",
    icon: <FaUniversity className="text-4xl text-green-400" />,
  },
];

const Education = () => {
  return (
    <div className="py-16 bg-[#111] text-white">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
        Education
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-12">

        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="relative rounded-2xl border border-gray-700 bg-[#111525] 
                       p-8 text-center shadow-lg hover:shadow-green-500/50 
                       transition-all overflow-hidden"
          >
            {/* Soft diagonal lines background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="w-full h-full bg-[url('/lines.svg')] bg-cover"></div>
            </div>

            {/* Icon */}
            <div className="mb-4 flex justify-center">{edu.icon}</div>

            {/* Title */}
            <h3 className="text-xl font-semibold leading-snug mb-2">
              {edu.title}
            </h3>

            {/* Institute */}
            <p className="text-gray-300 mb-2">{edu.institute}</p>

            {/* Year */}
            <p className="text-green-400 font-medium mb-1">{edu.year}</p>

            {/* Result */}
            <p className="text-gray-300">{edu.result}</p>
          </motion.div>
        ))}

      </div>
    </div>
  );
};

export default Education;
