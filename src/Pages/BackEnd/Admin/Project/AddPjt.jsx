import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router"; // ✅ FIXED

const AddPjt = () => {
  const navigate = useNavigate();

  const [project, setProject] = useState({
    coverImage: "",
    title: "",
    subtitle: "",
    description: "",
    features: "",
    technologies: "",
    liveLink: "",
    sourceCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProject({ ...project, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/addPjt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(project),
      });

      const data = await response.json();

      if (data.insertedId) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Project Added Successfully!",
          showConfirmButton: false,
          timer: 1500,
        });

        setTimeout(() => {
          navigate("/admindashboard/allPjt");
        }, 1600);
      } else {
        Swal.fire({
          icon: "error",
          title: "Add Failed",
          text: "No project inserted. Please try again.",
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Request Failed",
        text: error.message || "Something went wrong!",
      });
    }

    // Reset
    setProject({
      coverImage: "",
      title: "",
      subtitle: "",
      description: "",
      features: "",
      technologies: "",
      liveLink: "",
      sourceCode: "",
    });
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Add New Project
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-semibold mb-1">Project Thumbnail URL *</label>
          <input
            type="text"
            name="coverImage"
            value={project.coverImage}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            className="w-full border px-4 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">🚀 Title *</label>
          <input
            type="text"
            name="title"
            value={project.title}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">💡 Subtitle</label>
          <input
            type="text"
            name="subtitle"
            value={project.subtitle}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">📝 Description *</label>
          <textarea
            name="description"
            value={project.description}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded min-h-[100px]"
            required
          ></textarea>
        </div>

        <div>
  <label className="block font-semibold mb-1">✨ Features (fullstop separated)</label>
  <textarea
    name="features"
    value={project.features}
    onChange={handleChange}
    placeholder="Write each feature on a new line"
    className="w-full border px-4 py-2 rounded min-h-[80px] resize-none whitespace-pre-line"
  ></textarea>
</div>

        <div>
          <label className="block font-semibold mb-1">🛠️ Technologies (comma separated)</label>
          <textarea
            name="technologies"
            value={project.technologies}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded min-h-[80px]"
          ></textarea>
        </div>

        <div>
          <label className="block font-semibold mb-1">🔗 Live Site URL (optional)</label>
          <input
            type="text"
            name="liveLink"
            value={project.liveLink}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-semibold mb-1">Source Code URL (optional)</label>
          <input
            type="text"
            name="sourceCode"
            value={project.sourceCode}
            onChange={handleChange}
            placeholder="https://github.com/..."
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Project
        </button>
      </form>

      {project.title && (
        <div className="mt-10 border-t pt-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Preview</h3>
          <div className="bg-gray-100 p-4 rounded shadow">
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-56 object-cover rounded mb-4"
            />
            <h4 className="text-xl font-bold">{project.title}</h4>
            <p className="text-gray-600 italic">{project.subtitle}</p>
            <p className="mt-2">{project.description}</p>
            <p className="mt-2">{project.features}</p>
            <p className="mt-2">{project.technologies}</p>

            <div className="flex gap-4 mt-4">
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-1 rounded"
                >
                  Live View
                </a>
              )}
              {project.sourceCode && (
                <a
                  href={project.sourceCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-800 text-white px-4 py-1 rounded"
                >
                  Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddPjt;
