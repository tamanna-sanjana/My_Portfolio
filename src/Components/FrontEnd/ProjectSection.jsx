import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLoaderData, NavLink } from "react-router";

const ProjectSection = () => {
  const loadedProjects = useLoaderData(); // load projects from loader
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  // Pagination calculation
  const totalPages = Math.ceil(loadedProjects.length / projectsPerPage);
  const indexOfLast = currentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = loadedProjects.slice(indexOfFirst, indexOfLast);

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

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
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
          <span className="block h-1 bg-amber-500 mt-2 w-24 mx-auto"></span>
        </h2>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {currentProjects.map((project, index) => (
          <motion.div
            key={project._id}
            className="relative rounded-2xl border border-gray-700 shadow-lg hover:shadow-amber-300/60 transition-all overflow-hidden bg-[#2a2d2e] flex flex-col"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariant}
          >
            {/* Cover Image */}
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-52 sm:h-56 md:h-64 object-cover"
            />

            {/* Content */}
            <div className="p-5 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <ProjectDescription description={project.description} />
              </div>

              {/* View More Button always at bottom */}
              <NavLink
                to={`/project/${project._id}`}
                className="mt-4 bg-green-600 hover:bg-green-700 text-white text-center font-medium py-2 px-4 rounded-lg transition"
              >
                View More
              </NavLink>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          className="mt-12 flex justify-center items-center gap-2 flex-wrap"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariant}
        >
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-700 hover:bg-amber-500 text-white rounded disabled:opacity-50"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={`px-4 py-2 rounded ${
                currentPage === i + 1
                  ? "bg-amber-500 text-white"
                  : "bg-gray-700 hover:bg-amber-500"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-700 hover:bg-amber-500 text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </motion.div>
      )}
    </section>
  );
};

// Component to handle description truncation + See More / See Less
const ProjectDescription = ({ description }) => {
  const [showMore, setShowMore] = useState(false);
  const charLimit = 200; // ~4-5 lines

  if (!description) return null;

  const isLong = description.length > charLimit;
  const displayedText = showMore || !isLong ? description : description.slice(0, charLimit) + "...";

  return (
    <div className="text-gray-300 mb-2">
      <p>{displayedText}</p>
      {isLong && (
        <button
          onClick={() => setShowMore(!showMore)}
          className="text-amber-500 text-sm underline mt-1"
        >
          {showMore ? "See Less" : "See More"}
        </button>
      )}
    </div>
  );
};

export default ProjectSection;
