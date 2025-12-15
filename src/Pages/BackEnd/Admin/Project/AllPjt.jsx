import React from "react";
import { useLoaderData, useNavigate, NavLink } from "react-router";
import Swal from "sweetalert2";

const AllPjt = () => {
  const projects = useLoaderData(); // Data from loader
  const navigate = useNavigate();

  // DELETE PROJECT FUNCTION
  const handleDelete = (id, title) => {
    Swal.fire({
      icon: "warning",
      title: `Delete "${title}"?`,
      text: "This action cannot be undone!",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        const res = await fetch(`http://localhost:3000/project/${id}`, {
          method: "DELETE",
        });

        if (res.ok) {
          Swal.fire("Deleted!", `"${title}" has been deleted.`, "success");
          navigate(0); // Reload page
        } else {
          Swal.fire("Error", "Failed to delete project", "error");
        }
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">All Projects</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <tr>
              <th className="py-2 px-4 border">#</th>
              <th className="py-2 px-4 border">Thumbnail</th>
              <th className="py-2 px-4 border">Title</th>
              <th className="py-2 px-4 border">Subtitle</th>
              <th className="py-2 px-4 border">Description</th>
              <th className="py-2 px-4 border">Live</th>
              <th className="py-2 px-4 border">Source</th>
              <th className="py-2 px-4 border">Action</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project, index) => (
              <tr key={project._id} className="hover:bg-gray-50 transition">
                <td className="py-2 px-4 border text-center">{index + 1}</td>

                <td className="py-2 px-4 border text-center">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-20 h-14 object-cover mx-auto rounded"
                  />
                </td>

                <td className="py-2 px-4 border font-semibold">{project.title}</td>

                <td className="py-2 px-4 border text-sm italic">
                  {project.subtitle || "N/A"}
                </td>

                <td className="py-2 px-4 border text-sm">
                  {project.description?.slice(0, 80)}...
                </td>

                <td className="py-2 px-4 border text-center">
                  {project.liveLink ? (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline text-sm"
                    >
                      Live
                    </a>
                  ) : (
                    <span className="text-gray-400">N/A</span>
                  )}
                </td>

                <td className="py-2 px-4 border text-center">
                  {project.sourceCode ? (
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline text-sm"
                    >
                      Source
                    </a>
                  ) : (
                    <span className="text-gray-400">N/A</span>
                  )}
                </td>

                {/* Action Buttons */}
                <td className="py-2 px-4 border text-center">
                  <div className="flex justify-center items-center gap-2">

                    {/* EDIT BUTTON */}
                    <NavLink
                      to={`/admindashboard/editPjt/${project._id}`}
                      className="bg-yellow-400 text-black px-3 py-1 rounded hover:opacity-90"
                    >
                      Edit
                    </NavLink>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => handleDelete(project._id, project.title)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:opacity-90"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* IF NO PROJECT */}
            {projects.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">
                  No projects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllPjt;
