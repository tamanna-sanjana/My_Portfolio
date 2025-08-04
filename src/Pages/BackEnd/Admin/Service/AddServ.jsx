import React, { useState } from "react";

const AddServ = () => {
  const [formData, setFormData] = useState({
    icon: "",
    title: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Service Data:", formData);
    alert("Service added!");
    setFormData({ icon: "", title: "", description: "" });
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white text-black shadow-md rounded-lg p-6">
      <h2 className="text-4xl font-extrabold mb-4 text-center text-gray-800">Add New Service</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Icon */}
        <div>
          <label className="block text-sm font-medium text-gray-200">Icon</label>
          <input
            type="text"
            name="icon"
            placeholder="icon FaCode"
            value={formData.icon}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-200">Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter service title"
            value={formData.title}
            onChange={handleChange}
            className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-200">Description</label>
          <textarea
            name="description"
            placeholder="Enter service description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-md hover:opacity-90 transition"
        >
          Add Service
        </button>
      </form>
    </div>
  );
};

export default AddServ;
