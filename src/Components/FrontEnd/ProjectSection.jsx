import React, { useState } from "react";
import { motion } from "framer-motion";
import projectData from "../../../public/projects.json";
import { NavLink } from "react-router";

const ProjectSection = () => {
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredProjects =
    filter === "all"
      ? projectData
      : projectData.filter((proj) => proj.category === filter);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const handleSeeMore = () => setVisibleCount((prev) => prev + 6);
  const showSeeMore = visibleCount < filteredProjects.length;

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="bg-[#111] text-white py-20 px-4 sm:px-6 lg:px-10">
      {/* Header */}
      <motion.div
        className="text-center mb-16 relative"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariant}
      >
        <h1 className="text-[50px] sm:text-[70px] md:text-[100px] lg:text-[120px] font-extrabold text-gray-700 opacity-10 tracking-widest leading-none">
          PROJECTS
        </h1>
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl sm:text-4xl font-semibold z-10">
          My Projects
          <span className="block h-1 bg-amber-400 mt-2 w-24 mx-auto"></span>
        </h2>
      </motion.div>

      {/* Filter Buttons */}
      <motion.div
        className="flex flex-wrap justify-center gap-4 mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUpVariant}
      >
        {["all", "frontend", "backend"].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              setVisibleCount(6);
            }}
            className={`px-5 py-2 rounded-full text-sm capitalize transition ${
              filter === cat
                ? "bg-amber-400 text-white"
                : "bg-gray-700 hover:bg-amber-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {visibleProjects.map((project, index) => (
          <motion.div
            key={project.id}
            className="bg-[#2a2d2e] rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col h-full"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-52 sm:h-56 md:h-64 object-cover"
            />
            <div className="p-5 flex flex-col justify-between flex-1">
              <div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-300">{project.description}</p>
              </div>
              <NavLink
                to={`/project/${project.id}`}
                className="mt-4 bg-green-600 hover:bg-green-700 text-white text-center font-medium py-2 px-4 rounded-lg transition"
              >
                View More
              </NavLink>
            </div>
          </motion.div>
        ))}
      </div>

      {/* See More Button */}
      {showSeeMore && (
        <motion.div
          className="mt-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariant}
        >
          <button
            onClick={handleSeeMore}
            className="bg-amber-400 hover:bg-amber-500 transition px-6 py-2 rounded-full text-white font-semibold"
          >
            See More
          </button>
        </motion.div>
      )}
    </section>
  );
};

export default ProjectSection;
