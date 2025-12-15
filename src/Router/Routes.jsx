import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from "../Pages/FrontEnd/Root";
import Home from "../Pages/FrontEnd/Home";
import AboutSection from "../Components/FrontEnd/HomePage/AboutSection";
import Contact from "../Components/FrontEnd/HomePage/Contact";
import ProjectSection from "../Components/FrontEnd/ProjectSection";
import SingleProject from "../Pages/FrontEnd/Project/SingleProject";
import Register from "../Pages/BackEnd/Register";
import Login from "../Pages/BackEnd/Login";
import PrivateRoute from "./PrivateRoute";
import Dashboard from "../Pages/BackEnd/Admin/DashBoard";
import AddServ from "../Pages/BackEnd/Admin/Service/AddServ";
import AllServices from "../Pages/BackEnd/Admin/Service/AllServices";
import AddEdu from "../Pages/BackEnd/Admin/Education/AddEdu";
import AllEdu from "../Pages/BackEnd/Admin/Education/AllEdu";
import AdminProfile from "../Pages/BackEnd/Admin/AdminProfile";
import AddPjt from "../Pages/BackEnd/Admin/Project/AddPjt";
import EditEdu from "../Pages/BackEnd/Admin/Education/EditEdu";
import AddSkill from "../Pages/BackEnd/Admin/Skill/AddSkill";
import AllSkills from "../Pages/BackEnd/Admin/Skill/AllSkills";
import TermsAndPolicy from "../Pages/FrontEnd/TermsAndPolicy";
import Disclaimer from "../Pages/FrontEnd/Disclaimer";

import AllPjt from "../Pages/BackEnd/Admin/Project/AllPjt";
import EditPjt from "../Pages/BackEnd/Admin/Project/Editpdj";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "/about", element: <AboutSection /> },
      {
        path: "/project",
        loader: async () => {
          const res = await fetch("http://localhost:3000/addPjt");
          return res.json();
        },
        element: <ProjectSection />,
      },
      {
        path: "/project/:id",
        loader: async ({ params }) => {
          const response = await fetch(`http://localhost:3000/addPjt/${params.id}`);
          if (!response.ok) throw new Error("Failed to load project data");
          return response.json();
        },
        element: <SingleProject />,
      },
      { path: "/contact", element: <Contact /> },
      { path: "/terms", element: <TermsAndPolicy /> },
      { path: "/disclaimer", element: <Disclaimer /> },
    ],
  },

  {
    path: "/admindashboard",
    element: (
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    ),
    children: [
      { path: "profile", element: <AdminProfile /> },
      { path: "addServ", element: <AddServ /> },
      { path: "allServ", element: <AllServices /> },
      { path: "addEdu", element: <AddEdu /> },
      { path: "editEdu", element: <EditEdu /> },
      { path: "allEdu", element: <AllEdu /> },
      { path: "addPjt", element: <AddPjt /> },
      {
        path: "editPjt/:id",
        loader: async ({ params }) => {
          const response = await fetch(`http://localhost:3000/addPjt/${params.id}`);
          if (!response.ok) throw new Error("Failed to load project data");
          return response.json();
        },
        element: <EditPjt></EditPjt>,
      },
      {
        path: "allPjt",
        loader: () => fetch("http://localhost:3000/addPjt"),
        element: <AllPjt />,
      },
      { path: "addskill", element: <AddSkill /> },
      { path: "allskill", element: <AllSkills /> },
    ],
  },

  { path: "/register", element: <Register /> },
  { path: "/login", element: <Login /> },
]);
