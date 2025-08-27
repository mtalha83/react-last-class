import { createBrowserRouter } from "react-router";
import AppLayout from "../components/AppLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import StudentDetail from "../pages/StudentsDetail";
import Login from "../pages/Login";
import Signup from "../pages/Signup";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children: [
      { index: true, element: <Home/> },
      { path: "about", element: <About/> },
      { path: "student/:id", element: <StudentDetail/>},
      { path: "login", element: <Login/> },
      { path : " signup", element: <Signup/> }
    ] 
    }
]);

export default router