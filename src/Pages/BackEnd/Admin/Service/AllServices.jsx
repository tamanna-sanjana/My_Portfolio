import React, { useState } from "react";
import * as FaIcons from "react-icons/fa";
import Swal from "sweetalert2";

const AllServices = () => {
  const [services] = useState([
    {
      icon: "FaCode",
      title: "Web Development",
      description: "We provide modern web development services.",
      status: "Inactive",
    },
    {
      icon: "FaPaintBrush",
      title: "UI/UX Design",
      description: "Clean and user-friendly design services.",
      status: "Active",
    },
    {
      icon: "FaChartLine",
      title: "SEO Optimization",
      description: "Boost your website ranking on search engines.",
      status: "Inactive",
    },
  ]);

  const handleEdit = (title) => {
    Swal.fire({
      icon: "info",
      title: `Editing "${title}"`,
      text: "Successfull Edited!",
    });
  };

  const handleDelete = (title) => {
    Swal.fire({
      icon: "warning",
      title: `Delete "${title}"?`,
      text: "Are you Sure want to Delete it!",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Deleted!", `"${title}" has been removed.`, "success");
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">All Services</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <tr>
              <th className="py-2 px-4 border">#</th>
              <th className="py-2 px-4 border">Icon</th>
              <th className="py-2 px-4 border">Title</th>
              <th className="py-2 px-4 border">Description</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => {
              const IconComponent = FaIcons[service.icon] || FaIcons.FaQuestionCircle;

              return (
                <tr key={index} className="hover:bg-gray-100 transition">
                  <td className="py-2 px-4 border text-center">{index + 1}</td>
                  <td className="py-2 px-4 border text-center">
                    <IconComponent className="text-2xl text-blue-500 mx-auto" />
                  </td>
                  <td className="py-2 px-4 border font-semibold">{service.title}</td>
                  <td className="py-2 px-4 border">{service.description}</td>
                  <td className="py-2 px-4 border">{service.status}</td>
                  <td className="py-2 px-4 border text-center space-x-2">
                    <button
                      onClick={() => handleEdit(service.title)}
                      className="bg-yellow-400 text-black px-3 py-1 rounded hover:opacity-90"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(service.title)}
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

export default AllServices;
