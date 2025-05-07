import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import AboutUs from "../pages/AboutUs";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import BillsDetails from "../pages/BillsDetails";
import Bills from "../pages/Bills";

const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout/>,
      children: [
        {
          path: "/",
          element: <Home/>
        },
        {
          path: "about-us",
          element: <AboutUs/>
        },
        {
          path: "/bills",
          element: <Bills/>,
          loader: () => fetch("/bills.json"),
        },
        {
          path: "/profile",
          element: <Profile/>
        },

      ],
    },
    {
      path: "/auth",
      element: <AuthLayout></AuthLayout>,
      children: [
        {
          path: "/auth/login",
          element: <Login></Login>,
        },
        {
          path: "/auth/register",
          element: <Register></Register>,
        },
      ],
    },
    {
      path: "/bills-details/:id",
      element: <BillsDetails></BillsDetails>,
      loader: () => fetch("/bills.json"),
    },

    {
      path: "/*",
      element: <h2>Error404</h2>,
    },
  ]);

  export default router;