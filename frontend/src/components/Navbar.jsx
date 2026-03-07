import React, { useState } from "react";
import { Search, Feather, Eclipse, SunMoon } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { TfiMenuAlt } from "react-icons/tfi";
import { RxCross2 } from "react-icons/rx";
import { useContext } from "react";
import { MyContext } from "./../context/CreateContext";
import axios from "axios";
import { BACKEND_URI } from "../config";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const { user, setUser, theme, toggleTheme } = useContext(MyContext);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [userDrop, setUserDrop] = useState(false);

  //---------LOGOUT FUNCTION --------------
  const handleLogout = async () => {
    try {
      const res = await axios.post(
        `${BACKEND_URI}/api/v1/user/logout`,
        {},
        { withCredentials: true },
      );
      if (res.data.success) {
        setUser(null);
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  //---------IMAGE UPLOAD----------
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("profileImage", file);
    formData.append("userId", user._id); // 👈 এটা add করো

    const res = await axios.post(
      `${BACKEND_URI}/api/v1/user/upload_profile`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      },
    );

    setUser(res.data.user); // updated user object
    console.log(res.data.user.photoUrl);
    console.log(res.data.message);
    try {
      // fake delay (simulate upload)
      await new Promise((resolve) => setTimeout(resolve, 2000));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false); // spinner stop
    }
  };
  return (
    <div className="sticky top-0 z-50 w-full backdrop-blur-2xl bg-white dark:bg-gray-800 border-b border-b-gray-300 dark:border-b-gray-600 shadow-2xl transition-colors duration-500">
      <div className="flex h-16 items-center gap-2 md:justify-center px-5">
        {/* logo */}
        <div className="flex">
          <Feather className="bg-black text-white dark:invert size-10 p-1 rounded-full" />
        </div>

        {/* search */}
        <div className=" hidden  md:block  relative w-80">
          <input
            type="text"
            placeholder="search..."
            className="dark:bg-gray-900 dark:text-white text-black p-2 border border-gray-600 rounded-lg w-full"
          />
          <Search className="absolute right-0 top-0 bg-black text-white dark:invert p-2 size-10.5 rounded-lg" />
        </div>

        {/* desktop navbar */}
        <div className="hidden md:flex text-md items-center gap-5 ">
          {/* NavLinks */}
          <div className="flex ml-32 gap-6 items-center">
            <NavLink to={"/"} className="dark:invert text-black text-lg">
              Home
            </NavLink>
            <NavLink to={"/blog"} className="dark:invert text-black text-lg">
              Blogs
            </NavLink>
            <NavLink to={"/about"} className="dark:invert text-black text-lg">
              About
            </NavLink>
          </div>

          {/* Dark mode & Light mode */}
          <div
            className="flex items-center bg-gray-300 dark:bg-gray-500 w-24 h-10 rounded-full p-1 cursor-pointer mr-12 md:mr-0"
            onClick={toggleTheme}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center transform transition-all duration-700 ease-in-out
              ${
                theme === "dark"
                  ? "translate-x-14 bg-white"
                  : "translate-x-0 bg-black text-white"
              }`}
            >
              {theme === "dark" ? <Eclipse size={18} /> : <SunMoon size={18} />}
            </div>
          </div>

          {/* login & signup button */}
          <div className="hidden md:flex gap-5 ">
            {user ? (
              <div className="relative">
                {/* Spinner */}
                {loading && (
                  <div className="absolute w-13 h-13 border-5 -right-1.75 -bottom-1.5 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                )}
                <div
                  onClick={() => setUserDrop(!userDrop)}
                  className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white cursor-pointer "
                >
                  {user?.photoUrl ? (
                    <img
                      src={user.photoUrl}
                      alt="profile"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    user.firstName?.charAt(0).toUpperCase()
                  )}
                </div>

                {userDrop && (
                  <div className="absolute left-0 mt-2 w-40 bg-white  shadow-lg rounded-md p-2 dark:text-white text-black">
                    <Link
                      to={"/login"}
                      onClick={handleLogout}
                      className="flex items-center justify-center w-full  size-10 text-white px-2 hover:bg-red-700 bg-red-600 mb-0.5"
                    >
                      LogOut
                    </Link>

                    <label className="flex items-center justify-center w-full  size-10  px-2  dark:hover:bg-gray-700 hover:bg-gray-300 bg-gray-100 dark:bg-gray-600 cursor-pointer h-10 ">
                      My Profile
                      <input type="file" hidden onChange={handleImageUpload} />
                    </label>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <NavLink
                  to={"/login"}
                  className={({ isActive }) =>
                    `flex items-center justify-center bg-black text-white dark:invert size-10 w-12 px-2 rounded-md  ${
                      isActive ? "bg-blue-500" : ""
                    }`
                  }
                >
                  Login
                </NavLink>

                <NavLink
                  to={"/signup"}
                  className={({ isActive }) =>
                    `flex items-center justify-center bg-black text-white dark:invert size-10 rounded-md w-16 px-2  ${isActive ? "bg-blue-500" : ""}`
                  }
                >
                  Signup
                </NavLink>
              </div>
            )}
          </div>
        </div>

        {/* ****MOBILE ICONS****** */}
        <div className="absolute right-10 top-5 md:hidden z-20">
          {isOpen ? (
            <RxCross2
              className="text-2xl cursor-pointer text-black dark:invert"
              onClick={() => setIsOpen(false)}
            />
          ) : (
            <TfiMenuAlt
              className="text-2xl cursor-pointer text-black dark:invert"
              onClick={() => setIsOpen(true)}
            />
          )}
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <div
        className={`${isOpen ? "max-h-125 w-full px-5 opacity-100 bg-white dark:bg-gray-800" : "max-h-0 opacity-0"}  md:hidden w-full flex flex-col gap-4  rounded-b-lg
              overflow-x-hidden transition-all duration-700 ease-in-out `}
      >
        <div className="flex-3 relative md:block my-4">
          <div className="relative ">
            <input
              type="text"
              placeholder="search..."
              className="dark:bg-gray-900 dark:text-white text-black p-2  border border-gray-600 rounded-lg w-full"
            />
            <Search className="absolute right-0 top-0 bg-black text-white dark:invert p-2 size-10.5 rounded-lg" />
          </div>
          <div className="mt-10 flex justify-evenly">
            {/* Dark mode & Light mode */}
            <div
              className="flex items-center bg-gray-300 dark:bg-gray-500 w-24 h-10 rounded-full p-1 cursor-pointer mr-12 md:mr-0"
              onClick={toggleTheme}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center transform transition-all duration-700 ease-in-out
                  ${
                    theme === "dark"
                      ? "translate-x-14 bg-white"
                      : "translate-x-0 bg-black text-white"
                  }`}
              >
                {theme === "dark" ? (
                  <Eclipse size={18} />
                ) : (
                  <SunMoon size={18} />
                )}
              </div>
            </div>

            {/* MY PROFILE */}
            {/* login & signup button */}
            <>
              {user ? (
                <>
                  <Link
                    to={"/login"}
                    onClick={handleLogout}
                    className="px-2 flex items-center justify-center hover:bg-red-700 bg-red-600 rounded-md text-white"
                  >
                    LogOut
                  </Link>

                  <label className="px-2 flex items-center justify-center bg-black dark:bg-gray-600 rounded-md cursor-pointer text-white">
                    My Profile
                    <input type="file" hidden onChange={handleImageUpload} />
                  </label>

                  <div className="relative">
                    {/* Spinner */}
                    {loading && (
                      <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    )}
                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white cursor-pointer">
                      {user?.photoUrl ? (
                        <img
                          src={user.photoUrl}
                          alt="profile"
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        user.firstName?.charAt(0).toUpperCase()
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-4">
                  <NavLink
                    to={"/login"}
                    className={({ isActive }) =>
                      `flex items-center justify-center bg-black text-white dark:invert size-10 w-12 px-2 rounded-md  ${
                        isActive ? "bg-blue-500" : ""
                      }`
                    }
                  >
                    Login
                  </NavLink>

                  <NavLink
                    to={"/signup"}
                    className={({ isActive }) =>
                      `flex items-center justify-center bg-black text-white dark:invert size-10 rounded-md w-16 px-2  ${isActive ? "bg-blue-500" : ""}`
                    }
                  >
                    Signup
                  </NavLink>
                </div>
              )}
            </>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
