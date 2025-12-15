import React, { useState } from "react";
import { FaDesktop, FaPencilRuler, FaEdit, FaTrash } from "react-icons/fa";
import AddService from "../Service/AddServ";
import Swal from "sweetalert2";

const iconMap = {
  FaDesktop: <FaDesktop size={24} className="text-[#00f9cc]" />,
  FaPencilRuler: <FaPencilRuler size={24} className="text-[#00f9cc]" />,
};

const AllServices = () => {
  const [services, setServices] = useState([
    {
      icon: "FaPencilRuler",
      title: "Front End Development",
      description:
        "Responsive and dynamic UI development using React for a smooth user experience.",
    },
    {
      icon: "FaDesktop",
      title: "Back End Development",
      description:
        "Building robust APIs and server-side logic using Node.js and Express.",
    },
  ]);

 

  // delete service handler
  const handleDelete = (index) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This service will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updated = services.filter((_, i) => i !== index);
        setServices(updated);
        Swal.fire("Deleted!", "Service has been deleted.", "success");
      }
    });
  };

  return (
    <section className="bg-white text-black py-16 px-4">
      <h2 className="text-3xl font-semibold text-center mb-10">
        All Services
      </h2>


      {/* Services Table */}
      <div className="max-w-6xl mx-auto mt-10 overflow-x-auto">
        <table className="w-full border border-gray-700 text-left">
          <thead>
            <tr className="bg-gray-900 text-gray-300">
              <th className="px-4 py-3 border border-gray-700">#</th>
              <th className="px-4 py-3 border border-gray-700">Icon</th>
              <th className="px-4 py-3 border border-gray-700">Title</th>
              <th className="px-4 py-3 border border-gray-700">Description</th>
              <th className="px-4 py-3 border border-gray-700 text-center">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => (
              <tr
                key={index}
                className="hover:bg-gray-800 transition-colors duration-200"
              >
                <td className="px-4 py-3 border border-gray-700">
                  {index + 1}
                </td>
                <td className="px-4 py-3 border border-gray-700">
                  {iconMap[service.icon] || (
                    <span className="text-gray-400">⚡</span>
                  )}
                </td>
                <td className="px-4 py-3 border border-gray-700 font-semibold">
                  {service.title}
                </td>
                <td className="px-4 py-3 border border-gray-700 text-gray-900">
                  {service.description}
                </td>
                <td className="px-4 py-3 border border-gray-700 text-center">
                  <button
                    onClick={() => handleDelete(index)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded inline-flex items-center gap-1"
                  >
                    <FaTrash /> Delete
                  </button>
                </td>
              </tr>
            ))}

            {services.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="text-center text-gray-400 py-6 border border-gray-700"
                >
                  No services available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AllServices;
