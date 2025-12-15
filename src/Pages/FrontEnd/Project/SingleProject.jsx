import React, { useRef } from "react";
import { useParams, useNavigate, useLoaderData, NavLink } from "react-router";
import { motion, useInView } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: { opacity: 1, y: 0, transition: { duration: 1 } },
};

const SingleProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const loadedData = useLoaderData();

  const project =
    loadedData && typeof loadedData === "object" ? loadedData : null;

  // 🔹 Ensure features & technologies are arrays
  const features = project?.features
    ? Array.isArray(project.features)
      ? project.features
      : project.features.split(",").map((f) => f.trim()) // string -> array
    : [];

  const technologies = project?.technologies
    ? Array.isArray(project.technologies)
      ? project.technologies
      : project.technologies.split(",").map((t) => t.trim())
    : [];

  const bannerRef = useRef(null);
  const descRef = useRef(null);
  const featureRef = useRef(null);
  const techRef = useRef(null);

  const bannerInView = useInView(bannerRef, { margin: "-100px" });
  const descInView = useInView(descRef, { margin: "-100px" });
  const featureInView = useInView(featureRef, { margin: "-100px" });
  const techInView = useInView(techRef, { margin: "-100px" });

  if (!project) {
    return (
      <div className="text-center text-white py-20">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <button
          onClick={() => navigate(-1)}
          className="mt-6 bg-amber-400 hover:bg-amber-500 px-4 py-2 rounded-full"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] text-white py-16 px-5 md:px-20 mt-5">
      {/* Banner */}
      <motion.div
        ref={bannerRef}
        variants={fadeUp}
        initial="hidden"
        animate={bannerInView ? "show" : "hidden"}
      >
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-[400px] object-cover rounded-xl shadow-lg"
        />
      </motion.div>
      {/* Title */}
      <motion.div
        className="mt-10 text-center"
        variants={fadeUp}
        initial="hidden"
        animate={bannerInView ? "show" : "hidden"}
      >
        <h1 className="text-4xl font-bold">{project.title}</h1>
        <p className="text-lg mt-3 text-gray-300">{project.subtitle}</p>
      </motion.div>
      {/* Description */}
      <motion.div
        ref={descRef}
        variants={fadeUp}
        initial="hidden"
        animate={descInView ? "show" : "hidden"}
        className="mt-8 relative rounded-2xl border border-gray-700 bg-[#111525] p-8 text-center shadow-lg hover:shadow-green-300/40 transition-all overflow-hidden"
      >
        <h2 className="text-2xl font-semibold mb-3">Project Description</h2>
        <p className="text-gray-300 leading-7">{project.description}</p>
      </motion.div>
      {/* Features */}
      <motion.div
        ref={featureRef}
        variants={fadeUp}
        initial="hidden"
        animate={featureInView ? "show" : "hidden"}
        className="mt-10 relative rounded-2xl border border-gray-700 bg-[#111525] p-8 shadow-lg hover:shadow-green-300/40 transition-all overflow-hidden"
      >
        <h2 className="text-2xl font-semibold mb-3">Key Features</h2>
        <ul className="list-disc pl-6 text-gray-300 space-y-2">
          {features.length > 0 ? (
            features
              .flatMap((f) => f.split(".").map((s) => s.trim())) // split by full stop
              .filter(Boolean) // remove empty strings
              .map((item, i) => <li key={i}>{item}</li>)
          ) : (
            <li>No features available</li>
          )}
        </ul>
      </motion.div>
      {/* Technologies */}
      <motion.div
        ref={techRef}
        variants={fadeUp}
        initial="hidden"
        animate={techInView ? "show" : "hidden"}
        className="mt-10 relative rounded-2xl border border-gray-700 bg-[#111525] p-8 shadow-lg hover:shadow-green-300/40 transition-all overflow-hidden"
      >
        <h2 className="text-2xl font-semibold mb-3">Technologies Used</h2>
        {technologies.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {technologies.map((tech, i) => (
              <span
                key={i}
                className="bg-[#1c1c1c] px-4 py-2 rounded-lg text-gray-200 border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-300">No technologies listed</p>
        )}
      </motion.div>
      {/* Buttons */}{" "}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate={techInView ? "show" : "hidden"}
        className="flex flex-col sm:flex-row justify-center gap-4 mt-8"
      >
        {" "}
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-700 hover:bg-green-500 text-white font-semibold py-2 px-6 rounded-full text-center transition"
        >
          {" "}
          🔗 Live View{" "}
        </a>

       
        <button
          onClick={() => navigate(-1)}
          className="bg-amber-400 hover:bg-amber-500 text-white font-semibold py-2 px-6 rounded-full transition"
        >
          ⬅ Go Back
        </button>
      </motion.div>
    </div>
  );
};

export default SingleProject;
