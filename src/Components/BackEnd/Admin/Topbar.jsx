import { signOut } from "firebase/auth";
import React from "react";
import { useNavigate } from "react-router";
import { auth } from "../../../Provider/firebase.init";
import Swal from "sweetalert2";

const Topbar = () => {
    const navigate = useNavigate();
 

   const handleLogout = () => {
    signOut(auth)
      .then(() => {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Logout Successful",
          showConfirmButton: false,
          timer: 1500,
        }).then(() => {
          navigate("/");
        });
      })
      .catch((error) => {
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Logout Failed",
          showConfirmButton: false,
          timer: 1500,
        });
        console.error("Error signing out:", error);
      });
  };
  return (
    <div className="w-full bg-gradient-to-bl from-blue-950 via-gray-950 to-black shadow px-6 py-4 text-white flex justify-between items-center">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <button 
      onClick={handleLogout}
      className="bg-red-700 font-bold text-xl text-white px-4 py-1 rounded hover:bg-red-500 transition">
        Logout
      </button>
    </div>
  );
};

export default Topbar;
