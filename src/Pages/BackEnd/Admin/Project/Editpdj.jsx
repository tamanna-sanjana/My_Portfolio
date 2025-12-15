// EditPjt.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import Swal from "sweetalert2";

const EditPjt = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState({
    coverImage: "",
    title: "",
    subtitle: "",
    description: "",
    features: "", // comma-separated string in form
    technologies: "", // comma-separated string in form
    liveLink: "",
    sourceCode: "",
  });

  const [loading, setLoading] = useState(false);

  // Fetch project on mount and populate form
  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        // Replace this URL with your actual GET endpoint for a single project
        const res = await fetch(`http://localhost:3000/addPjt/${id}`);
        if (!res.ok) throw new Error("Failed to fetch project");
        const data = await res.json();

        // Normalize incoming data: features & technologies may be arrays or strings
        const featuresString = Array.isArray(data.features)
          ? data.features.join(", ")
          : data.features || "";

        const techString = Array.isArray(data.technologies)
          ? data.technologies.join(", ")
          : data.technologies || "";

        setProject({
          coverImage: data.coverImage || "",
          title: data.title || "",
          subtitle: data.subtitle || "",
          description: data.description || "",
          features: featuresString,
          technologies: techString,
          liveLink: data.liveLink || "",
          sourceCode: data.sourceCode || "",
        });
      } catch (err) {
        console.error(err);
        Swal.fire({
          icon: "error",
          title: "Load failed",
          text: "Could not load project. Please try again later.",
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProject();
  }, [id]);

  // Simple handler to update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProject((prev) => ({ ...prev, [name]: value }));
  };

  // Submit updated project
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!project.title.trim() || !project.description.trim() || !project.coverImage.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing fields",
        text: "Please fill Title, Description and Thumbnail URL.",
      });
      return;
    }

    // Prepare payload: convert comma-separated strings to arrays
    const updatedProject = {
      ...project,
      features: project.features
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: project.technologies
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      setLoading(true);
      // Replace this URL with your actual update endpoint (PUT)
      const res = await fetch(`http://localhost:3000/addPjt/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProject),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || "Update failed");
      }

      // Assuming API responds with JSON
      const resData = await res.json();

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: "Project updated successfully.",
        timer: 1600,
        showConfirmButton: false,
      });

      // Redirect after a short delay
      setTimeout(() => navigate("/admindashboard/allPjt"), 1600);
    } catch (error) {
      console.error("Update error:", error);
      Swal.fire({
        icon: "error",
        title: "Update failed",
        text: error.message || "Something went wrong. Try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Edit Project</h2>

      {loading && (
        <p className="text-sm text-gray-600 mb-4">Loading / processing — please wait...</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Thumbnail */}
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

        {/* Title */}
        <div>
          <label className="block font-semibold mb-1">Title *</label>
          <input
            type="text"
            name="title"
            value={project.title}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
            required
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="block font-semibold mb-1">Subtitle</label>
          <input
            type="text"
            name="subtitle"
            value={project.subtitle}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold mb-1">Description *</label>
          <textarea
            name="description"
            value={project.description}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded min-h-[100px]"
            required
          ></textarea>
        </div>

        {/* Features */}
        <div>
          <label className="block font-semibold mb-1">Features (comma separated)</label>
          <textarea
            name="features"
            value={project.features}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded min-h-[80px]"
            placeholder="Feature 1, Feature 2, Feature 3"
          ></textarea>
        </div>

        {/* Technologies */}
        <div>
          <label className="block font-semibold mb-1">Technologies (comma separated)</label>
          <textarea
            name="technologies"
            value={project.technologies}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded min-h-[80px]"
            placeholder="React, Tailwind, Node.js"
          ></textarea>
        </div>

        {/* Live URL */}
        <div>
          <label className="block font-semibold mb-1">Live Site URL (optional)</label>
          <input
            type="text"
            name="liveLink"
            value={project.liveLink}
            onChange={handleChange}
            placeholder="https://..."
            className="w-full border px-4 py-2 rounded"
          />
        </div>

        {/* Source URL */}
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
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>

      {/* Preview Card */}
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
            {project.subtitle && <p className="text-gray-600 italic">{project.subtitle}</p>}
            <p className="mt-2">{project.description}</p>
            {project.features && <p className="mt-2">Features: {project.features}</p>}
            {project.technologies && <p className="mt-2">Technologies: {project.technologies}</p>}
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

export default EditPjt;
