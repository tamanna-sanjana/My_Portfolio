import React, { useState } from "react";
import { motion } from "framer-motion";

const categories = ["All", "Frontend", "Backend", "Programming", "Tools"];

const skillsData = [
  { name: "HTML", category: "Frontend", icon: "https://i.ibb.co.com/pjLrkxhP/images-removebg-preview.png" },
  { name: "CSS", category: "Frontend", icon: "https://i.ibb.co.com/FkmMtwz3/images-1-removebg-preview.png" },
  { name: "JavaScript", category: "Frontend", icon: "https://i.ibb.co.com/W43ZXFQm/javascript-logo-javascript-icon-transparent-free-png.webp" },
  { name: "React.js", category: "Frontend", icon: "https://i.ibb.co.com/XxpKczm3/React-icon-svg.png" },
  { name: "TailwindCSS", category: "Frontend", icon: "https://i.ibb.co.com/C55VqsV6/Tailwind-CSS-Logo-svg.png" },

  { name: "Node.js", category: "Backend", icon: "https://i.ibb.co.com/4nv0Mrr7/free-node-js-icon-svg-download-png-1174935.webp" },
  { name: "Express.js", category: "Backend", icon: "https://i.ibb.co.com/d4wRjcPg/png-transparent-express-js-node-js-javascript-mongodb-node-js-text-trademark-logo-thumbnail-removebg.png" },
  { name: "MongoDB", category: "Backend", icon: "https://i.ibb.co.com/ccHXT4JR/494-4942154-mongodb-icon-mongodb-svg.png" },

  { name: "C", category: "Programming", icon: "https://i.ibb.co.com/tPNfWq1w/images-3-removebg-preview.png" },
  { name: "C++", category: "Programming", icon: "https://i.ibb.co.com/5WPfDr92/images-4-removebg-preview.png" },
  { name: "Python", category: "Programming", icon: "https://i.ibb.co.com/21xRTKpb/png-transparent-python-logos-and-brands-line-filled-icon-removebg-preview.png" },

  { name: "Git", category: "Tools", icon: "https://i.ibb.co.com/8g1dCtKM/images-6-removebg-preview.png" },
  { name: "GitHub", category: "Tools", icon: "https://i.ibb.co.com/Jjnbdpxr/github-white-icon.webp" },
  { name: "Netlify", category: "Tools", icon: "https://i.ibb.co.com/v6pN5wq8/netlify-logo-icon.webp" },
  { name: "Vercel", category: "Tools", icon: "https://i.ibb.co.com/zWkXdPSX/vercel.png" },
  { name: "VS Code", category: "Tools", icon: "https://i.ibb.co.com/wN7ZsLG4/clay-os-6-a-macos-icon-visual-studio-code-blue-and-white-illustration-png-clipart-removebg-preview.png" },
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <div className="py-16 bg-[#111] text-white">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10">
        My Skills
      </h2>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full transition-all border 
              ${activeCategory === cat
                ? "bg-green-400 text-black border-green-400"
                : "border-gray-600 text-gray-300 hover:bg-gray-800"
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 sm:px-10">
        {filteredSkills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-950 border border-gray-700 rounded-xl p-5 flex flex-col items-center shadow-lg hover:shadow-green-400/20 transition-all"
          >
            <img
              src={skill.icon}
              alt={skill.name}
              className="w-12 h-12 mb-4 object-contain"
            />
            <p className="text-lg font-medium">{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
