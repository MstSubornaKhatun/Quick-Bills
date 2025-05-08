import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import userIcon from "../assets/user.png";

const Navbar = () => {
  const { user, logOut, balance } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut().then(() => {
      alert("Logged out successfully");
    });
  };

  

  const links = (
    <>
      <li><NavLink className={({ isActive }) =>
    isActive ? "text-blue-600 font-bold" : "text-gray-600" 
} to="/">Home</NavLink></li>
      <li><NavLink className={({ isActive }) =>
    isActive ? "text-blue-600 font-bold" : "text-gray-600" 
} to="/bills">My Bills</NavLink></li>
      <li><NavLink className={({ isActive }) =>
    isActive ? "text-blue-600 font-bold" : "text-gray-600" 
} to="/profile">Profile</NavLink></li>
    </>
  );

  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
      <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="text-xl font-bold">
          Quick<span className="text-blue-600">Bills</span>
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end space-x-2">
        {user ? (
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button">
              <img
                className="w-10 h-10 rounded-full border-2 border-indigo-500 cursor-pointer"
                src={user.photoURL || userIcon}
                alt="User"
              />
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-200 rounded-box z-10 mt-3 w-60 p-4 shadow"
            >
              <div className="text-center">
                <h5 className="font-bold">{user.displayName}</h5>
                <p className="text-sm">{user.email}</p>
                <hr className="my-2" />
                <h2 className="font-semibold">Balance: {balance} TK</h2>
                <button onClick={handleLogOut} className="btn btn-primary mt-2 w-full">
                  Logout
                </button>
              </div>
            </ul>
          </div>
        ) : (
          <>
            <Link to="/auth/login" className="btn bg-blue-600 text-white hover:bg-blue-700">Login</Link>
            <Link to="/auth/register" className="btn bg-blue-600 text-white hover:bg-blue-700">Register</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;