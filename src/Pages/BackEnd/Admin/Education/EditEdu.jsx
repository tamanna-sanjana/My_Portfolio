import React, { useState} from "react";

const EditEdu = () => {
 const [formData, setFormData] = useState({
     degree: "",
     scl_name: "",
     passingyear: "",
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
 
     // ✅ SweetAlert2 instead of alert()
     Swal.fire({
       icon: "success",
       title: "Success!",
       text: "Education journey added successfully!",
       confirmButtonColor: "#6366F1", // optional: purple button
     });
 
     setFormData({ degree: "", scl_name: "", passingyear: "", description: "" });
   };
 
   return (
     <div className="max-w-lg mx-auto mt-10 bg-white text-black shadow-md rounded-lg p-6">
       <h2 className="text-4xl font-extrabold mb-4 text-center text-gray-800">Edit Your New Journey</h2>
 
       <form onSubmit={handleSubmit} className="space-y-4">
         {/* Degree */}
         <div>
           <label className="block text-sm font-medium text-gray-200">Degree</label>
           <input
             type="text"
             name="degree"
             placeholder="Enter new degree"
             value={formData.degree}
             onChange={handleChange}
             className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
             required
           />
         </div>
         {/* scl_name */}
         <div>
           <label className="block text-sm font-medium text-gray-200">School</label>
           <input
             type="text"
             name="scl_name"
             placeholder="Enter your new Institution"
             value={formData.scl_name}
             onChange={handleChange}
             className="w-full mt-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
             required
           />
         </div>
         {/* passingyear */}
         <div>
           <label className="block text-sm font-medium text-gray-200">Passing Year</label>
           <input
             type="number"
             name="passingyear"
             placeholder="Enter new passing year"
             value={formData.passingyear}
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
           className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-2 rounded-md hover:opacity-90 transition"
         >
           Save Changes
         </button>
       </form>
     </div>
   );
 };
export default EditEdu;
