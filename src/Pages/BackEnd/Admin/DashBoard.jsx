import React from "react";
import Sidebar from "../../../Components/BackEnd/Admin/Sidebar";
import Topbar from "../../../Components/BackEnd/Admin/Topbar";
import { Outlet } from "react-router";


const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar></Sidebar>
      <div className="flex-1 flex flex-col">
        <Topbar></Topbar>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-100">
          <Outlet></Outlet>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
