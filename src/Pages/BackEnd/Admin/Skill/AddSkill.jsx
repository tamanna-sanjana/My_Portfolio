import React, { useState } from "react";

const AddSkill = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    value: "",
    category: "design", // "design" or "development"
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

    if (!formData.name || !formData.value) {
      alert("Please enter both skill name and value.");
      return;
    }

    onAdd({
      id: Date.now(), // unique id
      name: formData.name,
      value: parseInt(formData.value),
      category: formData.category,
    });

    // Reset form
    setFormData({ name: "", value: "", category: "design" });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Skill</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Skill Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Figma, React"
            className="w-full p-2 rounded text-black border-1 border-b-gray-400"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Skill Value (%) *</label>
          <input
            type="number"
            name="value"
            value={formData.value}
            onChange={handleChange}
            placeholder="e.g., 85"
            min="0"
            max="100"
            className="w-full p-2 rounded text-black border-1 border-b-gray-400"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full p-2 rounded text-black border-1 border-b-gray-400"
            required
          >
            <option value="design">Design</option>
            <option value="development">Development</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 py-2 rounded font-semibold hover:bg-green-600 transition"
        >
          Add Skill
        </button>
      </form>
    </div>
  );
};

export default AddSkill;
