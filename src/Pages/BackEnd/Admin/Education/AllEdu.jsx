import React, { useState } from "react";
import * as FaIcons from "react-icons/fa";
import Swal from "sweetalert2";

const AllEdu = () => {
  const [education] = useState([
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

  const handleEdit = (degree) => {
    Swal.fire({
      icon: "info",
      title: `Editing "${degree}"`,
      text: "Successfull Edited!",
    });
  };

  const handleDelete = (degree) => {
    Swal.fire({
      icon: "warning",
      title: `Delete "${degree}"?`,
      text: "Are you Sure want to Delete it!",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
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
            {education.map((education, index) => {
              const IconComponent = FaIcons[education.icon] || FaIcons.FaQuestionCircle;

              return (
                <tr key={index} className="hover:bg-gray-100 transition">
                  <td className="py-2 px-4 border text-center">{index + 1}</td>
                  <td className="py-2 px-4 border font-semibold">{education.degree}</td>
                  <td className="py-2 px-4 border font-semibold">{education.scl_name}</td>
                  <td className="py-2 px-4 border font-semibold">{education.passingyear}</td>
                  <td className="py-2 px-4 border">{education.description}</td>
                  <td className="py-2 px-4 border text-center space-x-2">
                    <button
                      onClick={() => handleEdit(education.degree)}
                      className="bg-yellow-400 text-black px-3 py-1 rounded hover:opacity-90"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(education.degree)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:opacity-90"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllEdu;
