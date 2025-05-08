import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import BillsDetails from "../pages/BillsDetails";
import Bills from "../pages/Bills";
import PrivateRoute from "../provider/PrivateRoute";
import Loading from "../pages/Loading";
import ForgotPassword from "../components/ForgotPassword";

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
          path: "/bills",
          element: <Bills/>,
          loader: () => fetch("/bills.json"),
          hydrateFallbackElement: <Loading/>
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
          errorElement: <p className="text-red-500 text-center mt-10">Sorry, something went wrong during login. Please try again.</p>
        },
        {
          path: "/auth/register",
          element: <Register></Register>,
          errorElement: <p className="text-red-500 text-center mt-10">Sorry, something went wrong during registration. Please try again.</p>

        },
        {
        path: "/auth/forgot-password",
        element: <ForgotPassword />
        }
      ],
    },
    {
      path: "/bills-details/:id",
      element: <PrivateRoute> <BillsDetails></BillsDetails></PrivateRoute>,
      loader: () => fetch("/bills.json"),
      hydrateFallbackElement: <Loading/>
    },

    {
      path: "/*",
      element: <h2>Error404</h2>,
    },
  ]);

  export default router;