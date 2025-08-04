import React, { useEffect, useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { NavLink } from "react-router"; // 🔄 Corrected from "react-router"

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 shadow-lg" : "bg-transparent backdrop-blur-sm"
      }`}
    >
      <nav className="navbar px-4 md:px-10 py-3 text-white">
        {/* Navbar Start */}
        <div className="navbar-start flex items-center space-x-3">
          <div className="dropdown lg:hidden">
            <button tabIndex={0} className="btn btn-ghost p-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-black/80 rounded-box w-52"
            >
              <li><NavLink to="/">Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/project">Projects</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
          </div>

          <img
            src="https://i.ibb.co/fdB6WRsm/Whats-App-Image-2025-05-27-at-02-08-27-8bd61475.jpg"
            className="rounded-full w-10 h-10 object-cover"
            alt="Logo"
          />
          <h1 className="text-2xl md:text-3xl font-semibold">Tamanna</h1>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-lg font-medium space-x-3">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/project">Projects</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </div>

        {/* Navbar End - Social Icons */}
        <div className="navbar-end space-x-2 md:space-x-4">
          <a
            href="https://github.com/tamanna-sanjana"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-square bg-neutral bg-opacity-80 hover:bg-opacity-100 transition"
          >
            <FaGithub className="w-5 h-5 text-white" />
          </a>
          <a
            href="https://www.linkedin.com/in/tamanna-sanjana/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-square bg-neutral bg-opacity-80 hover:bg-opacity-100 transition"
          >
            <FaLinkedinIn className="w-5 h-5 text-white" />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
