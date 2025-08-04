import React from "react";
import { useParams, useNavigate } from "react-router";
import projectData from "../../../../public/projects.json";

const SingleProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projectData.find((p) => p.id === parseInt(id, 10));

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
    <section className="bg-[#111] text-white min-h-screen py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-4xl mx-auto border border-gray-700 rounded-xl shadow-2xl p-6 sm:p-10 bg-[#1b1b1b]">
        
        {/* Image */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-[250px] sm:h-[300px] md:h-[400px] object-cover rounded-lg mb-8"
        />

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
          {project.title}
        </h1>

        {/* Short Description */}
        <p className="text-gray-300 text-base sm:text-lg mb-6 text-center break-words">
          {project.description}
        </p>

        {/* Full Details */}
        <div className="text-gray-300 leading-7 mb-10 text-justify break-words whitespace-pre-line overflow-auto">
          {project.details}
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={project.liveview}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-full text-center transition"
          >
            🔗 Live View
          </a>
          <button
            onClick={() => navigate(-1)}
            className="bg-amber-400 hover:bg-amber-500 text-white font-semibold py-2 px-6 rounded-full transition"
          >
            ⬅ Go Back
          </button>
        </div>
      </div>
    </section>
  );
};

export default SingleProject;
