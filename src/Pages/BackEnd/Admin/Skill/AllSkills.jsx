import React, { useState } from "react";
import Swal from "sweetalert2";

const AllSkills = () => {
  const [designSkills, setDesignSkills] = useState([
    { id: 1, name: "Figma", value: 85 },
    { id: 2, name: "Adobe XD", value: 75 },
    { id: 3, name: "Photoshop", value: 70 },
    { id: 4, name: "Illustrator", value: 65 },
  ]);

  const [devSkills, setDevSkills] = useState([
    { id: 1, name: "HTML", value: 95 },
    { id: 2, name: "CSS", value: 90 },
    { id: 3, name: "JavaScript", value: 85 },
    { id: 4, name: "React", value: 80 },
    { id: 5, name: "Tailwind CSS", value: 85 },
  ]);

  // Delete skill
  const handleDelete = (id, category) => {
    const skill = category === "design"
      ? designSkills.find((s) => s.id === id)
      : devSkills.find((s) => s.id === id);

    Swal.fire({
      icon: "warning",
      title: `Delete "${skill.name}"?`,
      text: "Are you sure you want to delete this skill?",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        if (category === "design") {
          setDesignSkills(designSkills.filter((s) => s.id !== id));
        } else {
          setDevSkills(devSkills.filter((s) => s.id !== id));
        }
        Swal.fire("Deleted!", `"${skill.name}" has been removed.`, "success");
      }
    });
  };

  // Edit skill
  const handleEdit = (id, category) => {
    const skill = category === "design"
      ? designSkills.find((s) => s.id === id)
      : devSkills.find((s) => s.id === id);

    Swal.fire({
      title: `Edit "${skill.name}"`,
      html:
        `<input type="text" id="name" class="swal2-input" placeholder="Skill Name" value="${skill.name}">` +
        `<input type="number" id="value" class="swal2-input" placeholder="Skill Value" value="${skill.value}">`,
      showCancelButton: true,
      confirmButtonText: "Save",
      preConfirm: () => {
        const name = Swal.getPopup().querySelector("#name").value;
        const value = parseInt(Swal.getPopup().querySelector("#value").value);
        if (!name || isNaN(value)) {
          Swal.showValidationMessage(`Please enter valid name and value`);
        }
        return { name, value };
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedSkill = { ...skill, ...result.value };
        if (category === "design") {
          setDesignSkills(
            designSkills.map((s) => (s.id === id ? updatedSkill : s))
          );
        } else {
          setDevSkills(
            devSkills.map((s) => (s.id === id ? updatedSkill : s))
          );
        }
        Swal.fire("Updated!", `"${updatedSkill.name}" has been updated.`, "success");
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white text-black rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        All Skills
      </h2>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
            <tr>
              <th className="py-2 px-4 border">#</th>
              <th className="py-2 px-4 border">Skill Name</th>
              <th className="py-2 px-4 border">Value (%)</th>
              <th className="py-2 px-4 border">Category</th>
              <th className="py-2 px-4 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {designSkills.map((skill, index) => (
              <tr key={`d-${skill.id}`} className="hover:bg-gray-100 transition">
                <td className="py-2 px-4 border text-center">{index + 1}</td>
                <td className="py-2 px-4 border font-semibold">{skill.name}</td>
                <td className="py-2 px-4 border text-center">{skill.value}%</td>
                <td className="py-2 px-4 border text-center">Design</td>
                <td className="py-2 px-4 border text-center flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(skill.id, "design")}
                    className="bg-yellow-400 text-black px-3 py-1 rounded hover:opacity-90"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(skill.id, "design")}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:opacity-90"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {devSkills.map((skill, index) => (
              <tr key={`dev-${skill.id}`} className="hover:bg-gray-100 transition">
                <td className="py-2 px-4 border text-center">{index + 1}</td>
                <td className="py-2 px-4 border font-semibold">{skill.name}</td>
                <td className="py-2 px-4 border text-center">{skill.value}%</td>
                <td className="py-2 px-4 border text-center">Development</td>
                <td className="py-2 px-4 border text-center flex justify-center gap-2">
                  <button
                    onClick={() => handleEdit(skill.id, "development")}
                    className="bg-yellow-400 text-black px-3 py-1 rounded hover:opacity-90"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(skill.id, "development")}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:opacity-90"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {designSkills.length + devSkills.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No skills found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllSkills;
