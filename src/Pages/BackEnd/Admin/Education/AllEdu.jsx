import React, { useState } from "react";
import { NavLink } from "react-router";
import Swal from "sweetalert2";

const AllEdu = () => {
  const [education, setEducation] = useState([
    {
      degree: "Bachelor of Science in Computer Science",
      scl_name: "Metropolitan University",
      passingyear: 2026,
      description:
        "Focused on software engineering, data science, and web development.",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      scl_name: "Sylhet Govt. Women's College",
      passingyear: 2021,
      description:
        "Studied science with a focus on Physics, Chemistry, and Mathematics.",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      scl_name: "Blue Bird High School & College",
      passingyear: 2019,
      description:
        "Completed SSC with distinction in General Science group.",
    },
  ]);


  const handleDelete = (degree) => {
    Swal.fire({
      icon: "warning",
      title: `Delete "${degree}"?`,
      text: "Are you sure you want to delete it?",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = education.filter((e) => e.degree !== degree);
        setEducation(updated); 
        Swal.fire("Deleted!", `"${degree}" has been removed.`, "success");
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        All Education
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <tr>
              <th className="py-2 px-4 border">#</th>
              <th className="py-2 px-4 border">Degree</th>
              <th className="py-2 px-4 border">Institution Name</th>
              <th className="py-2 px-4 border">Passing Year</th>
              <th className="py-2 px-4 border">Description</th>
              <th className="py-2 px-4 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {education.map((edu, index) => (
              <tr key={index} className="hover:bg-gray-100 transition">
                <td className="py-2 px-4 border text-center">{index + 1}</td>
                <td className="py-2 px-4 border font-semibold">{edu.degree}</td>
                <td className="py-2 px-4 border font-semibold">
                  {edu.scl_name}
                </td>
                <td className="py-2 px-4 border font-semibold">
                  {edu.passingyear}
                </td>
                <td className="py-2 px-4 border">{edu.description}</td>
                <td className="py-2 px-4 border text-center">
                  <div className="flex justify-center items-center gap-2">
                    <NavLink
                      to="/admindashboard/editEdu"
                      onClick={() => handleEdit(edu.degree)}
                      className="bg-yellow-400 text-black px-3 py-1 rounded hover:opacity-90"
                    >
                      Edit
                    </NavLink>
                    <button
                      onClick={() => handleDelete(edu.degree)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:opacity-90"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {education.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="py-4 text-center text-gray-500 border"
                >
                  No education records available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllEdu;
