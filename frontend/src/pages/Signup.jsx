import React, { useState } from "react";
import auth from "../images/authentication.png";
import Card from "../components/ui/Card";
import { EyeOff, Eye } from "lucide-react";
import Button from "../components/ui/Button";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { BACKEND_URI } from "../config";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(user);
    try {
      const response = await axios.post(
        `${BACKEND_URI}/api/v1/user/signup`,
        user,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (response.data.success) {
        navigate("/login");
      }
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response.data.errors);
    }
  };

  return (
    <div className="dark:bg-gray-900 flex min-h-screen items-center justify-center px-4">
      <div className="hidden md:block">
        <img src={auth} alt="" className="h-140" />
      </div>
      <div className="flex justify-center items-center flex-1 px-4 md:px-0 ">
        <Card className="w-full max-w-md p-6 shadow-lg rounded-2xl dark:bg-gray-800 dark:border-gray-600 py-10">
          <h1 className="text-center text-xl font-semibold dark:text-gray-100 ">
            Create an account
          </h1>
          <p className="mt-2 text-sm font-serif text-center dark:text-gray-300 p-1">
            Enter your details below to create your account
          </p>
          <form onSubmit={handleSubmit}>
            <div className="flex gap-5 dark:text-gray-100 pt-5">
              <div>
                <label htmlFor="FirstName"> First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={user.firstName}
                  onChange={handleChange}
                  placeholder="firstName"
                  className="dark:border-gray-600 dark:bg-gray-900 border border-gray-200 focus:outline-0 focus:ring-1 focus:ring-gray-400 rounded-sm p-1"
                />
              </div>
              <div>
                <label htmlFor="lastName"> Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={user.lastName}
                  onChange={handleChange}
                  placeholder="lastName"
                  className="dark:border-gray-600 dark:bg-gray-900 border border-gray-200 focus:outline-0 focus:ring-1 focus:ring-gray-400 rounded-sm p-1"
                />
              </div>
            </div>
            <div className="my-5 dark:text-gray-100">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                placeholder="email"
                className="dark:border-gray-600 dark:bg-gray-900 border border-gray-200 focus:outline-0 focus:ring-1 focus:ring-gray-400 w-full rounded-sm p-1"
              />
            </div>
            <div className="relative dark:text-gray-100">
              <label htmlFor="password">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={user.password}
                onChange={handleChange}
                placeholder="create a password"
                className="dark:border-gray-600 dark:bg-gray-900 border border-gray-200 focus:outline-0 focus:ring-1 focus:ring-gray-400 w-full rounded-sm p-1"
              />
              <button
                onClick={() => setShowPassword((prev) => !prev)}
                type="button"
                className="absolute right-3 bottom-1"
              >
                {showPassword ? <Eye /> : <EyeOff />}
              </button>
            </div>
            <Button type="submit" className="w-full my-5 ">
              sign Up
            </Button>
            <p className="text-center text-gray-600 dark:text-gray-300">
              already have an account ?
              <Link to={"/login"}>
                <span className="underline cursor-pointer hover:text-gray-800 dark:hover:text-gray-500">
                  Sign in
                </span>
              </Link>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Signup;
