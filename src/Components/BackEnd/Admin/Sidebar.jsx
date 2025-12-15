import React, { useState } from "react";
import {
  FaHome,
  FaUser,
  FaProjectDiagram,
  FaEnvelope,
  FaCogs,
  FaGraduationCap,
  FaCode,
  FaInfoCircle,
  FaPlus,
  FaList,
  FaEdit,
} from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import { NavLink } from "react-router";

const Sidebar = () => {
  const [open, setOpen] = useState({
    services: false,
    education: false,
    skills: false,
    projects: false,
    about: false,
  });

  const toggle = (key) => {
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-64 min-h-screen bg-gray-900 text-white p-4 space-y-6">
      <h2 className="text-2xl font-bold text-center">Admin Panel</h2>
      <nav className="flex flex-col space-y-4">

        {/* Dashboard */}
        <NavLink to="/admindashboard/profile" className="flex items-center gap-2 hover:text-yellow-400">
          <FaHome /> Dashboard
        </NavLink>

        {/* Services Dropdown
        <div className="relative">
          <button onClick={() => toggle("services")} className="flex items-center justify-between w-full hover:text-yellow-400">
            <span className="flex items-center gap-2">
              <FaCogs /> Services
            </span>
            {open.services ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>
          {open.services && (
            <div className="ml-6 mt-1 space-y-2">
              <NavLink to="addServ" className="flex items-center gap-2 hover:text-yellow-400">
                <FaPlus /> Add Service
              </NavLink>
              <NavLink to="/admindashboard/allServ" className="flex items-center gap-2 hover:text-yellow-400">
                <FaList /> All Services
              </NavLink>
            </div>
          )}
        </div>  */}

        {/* Education Dropdown 
        <div className="relative">
          <button onClick={() => toggle("education")} className="flex items-center justify-between w-full hover:text-yellow-400">
            <span className="flex items-center gap-2">
              <FaGraduationCap /> Education
            </span>
            {open.education ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>
          {open.education && (
            <div className="ml-6 mt-1 space-y-2">
              <NavLink to="/admindashboard/addEdu" className="flex items-center gap-2 hover:text-yellow-400">
                <FaPlus /> Add Education
              </NavLink>
              <NavLink to="/admindashboard/editEdu" className="flex items-center gap-2 hover:text-yellow-400">
                <FaPencil /> Edit Education
              </NavLink>
              <NavLink to="/admindashboard/allEdu" className="flex items-center gap-2 hover:text-yellow-400">
                <FaList /> All Education
              </NavLink>
            </div>
          )}
        </div> */}

        {/* Skills Dropdown 
        <div className="relative">
          <button onClick={() => toggle("skills")} className="flex items-center justify-between w-full hover:text-yellow-400">
            <span className="flex items-center gap-2">
              <FaCode /> Skills
            </span>
            {open.skills ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>
          {open.skills && (
            <div className="ml-6 mt-1 space-y-2">
              <NavLink to="/admindashboard/addskill" className="flex items-center gap-2 hover:text-yellow-400">
                <FaPlus /> Add Skill
              </NavLink>
              
              <NavLink to="/admindashboard/allskill" className="flex items-center gap-2 hover:text-yellow-400">
                <FaList /> All Skills
              </NavLink>
            </div>
          )}
        </div>*/}

        {/* Projects Dropdown */}
        <div className="relative">
          <button onClick={() => toggle("projects")} className="flex items-center justify-between w-full hover:text-yellow-400">
            <span className="flex items-center gap-2">
              <FaProjectDiagram /> Projects
            </span>
            {open.projects ? <IoIosArrowUp /> : <IoIosArrowDown />}
          </button>
          {open.projects && (
            <div className="ml-6 mt-1 space-y-2">
              <NavLink to="/admindashboard/addPjt" className="flex items-center gap-2 hover:text-yellow-400">
                <FaPlus /> Add Project
              </NavLink>
              <NavLink to="/admindashboard/editPjt" className="flex items-center gap-2 hover:text-yellow-400">
                <FaEdit /> Edit Project
              </NavLink>
              <NavLink to="/admindashboard/allPjt" className="flex items-center gap-2 hover:text-yellow-400">
                <FaList /> All Projects
              </NavLink>
            </div>
          )}
        </div>

      </nav>
    </div>
  );
};

export default Sidebar;
