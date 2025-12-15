import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import Swal from "sweetalert2";

const AddService = ({ onAdd }) => {
  const [icon, setIcon] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!icon || !title || !description) {
      Swal.fire("Error", "Please fill in all fields", "error");
      return;
    }

    const newService = { icon, title, description };
    onAdd(newService);

    Swal.fire("Success", "Service added successfully!", "success");

    // reset form
    setIcon("");
    setTitle("");
    setDescription("");
  };

  return (
    <section className="bg-white text-black py-12 px-4">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <FaPlus /> Add New Service
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto bg-gray-300 p-6 rounded-lg shadow-md"
      >
        <div className="mb-4">
          <label className="block mb-2">Icon (React Icon name)</label>
          <input
            type="text"
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            placeholder="Example: FaDesktop"
            className="w-full p-2 rounded bg-gray-200 border border-gray-700"
          />
          <p className="text-sm text-gray-400 mt-1">
            (Use any icon name from react-icons)
          </p>
        </div>

        <div className="mb-4">
          <label className="block mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Service Title"
            className="w-full p-2 rounded bg-gray-200 border border-gray-700"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Service Description"
            className="w-full p-2 rounded bg-gray-200 border border-gray-700"
          />
        </div>

        <button
          type="submit"
          className="bg-green-800 hover:bg-green-600 text-black font-semibold py-2 px-4 rounded w-full"
        >
          Add Service
        </button>
      </form>
    </section>
  );
};

export default AddService;
