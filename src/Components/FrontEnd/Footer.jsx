import React from "react";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-xl text-gray-300 py-6 px-4 md:px-10 h-auto">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="text-center md:text-left">
          <span>Copyright © 2025 </span>
          <span className="text-green-400 font-semibold">Tamanna</span>
          <span>. All Rights Reserved.</span>
        </div>
        <div className="flex items-center space-x-4">
          <NavLink href="/terms" className="text-green-400 hover:underline">
            Terms & Policy
          </NavLink>
          <span className="text-gray-400">|</span>
          <NavLink href="/disclaimer" className="hover:underline text-amber-400">
            Disclaimer
          </NavLink>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
