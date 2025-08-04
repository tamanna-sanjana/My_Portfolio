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



export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [{ index: true, element: <Home></Home> },
    {path: "/about", element: <AboutSection></AboutSection>},   
    {path: "/project", element: <ProjectSection></ProjectSection>},   
    {path: "/project/:id", element: <SingleProject></SingleProject>},   
    {path: "/contact", element: <Contact></Contact>},
    ]
  },

  {
  path: "/admindashboard",
  element: (
    <PrivateRoute>
      <Dashboard></Dashboard>
    </PrivateRoute>
  ),
  children: [
    {
      index: true,
      element: <Dashboard></Dashboard>
    },
    {path: "/admindashboard/addServ", element: <AddServ></AddServ>},
    {path: "/admindashboard/allServ", element: <AllServices></AllServices>},
    {path: "/admindashboard/addEdu", element: <AddEdu></AddEdu>},
    {path: "/admindashboard/allEdu", element: <AllEdu></AllEdu>},

  ],
},

  {path: "/register", element: <Register></Register>},
  {path: "/login", element: <Login></Login>},
]);