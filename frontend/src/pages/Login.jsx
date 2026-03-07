import React, { useState } from "react";
import auth from "../images/authentication.png";
import Card from "../components/ui/Card";
import { EyeOff, Eye } from "lucide-react";
import Button from "../components/ui/Button";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { BACKEND_URI } from "../config";
import { useContext } from "react";
import { MyContext } from "../context/CreateContext";

const Login = () => {
  const { setUser } = useContext(MyContext);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [input, setInput] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(input);
    try {
      const response = await axios.post(
        `${BACKEND_URI}/api/v1/user/login`,
        input,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (response.data.success) {
        setUser(response.data.user);
        navigate("/blog");
      }
      toast.success(response.data.message);
      console.log(response.data.message);
      console.log("coonsole", response.data.user);
    } catch (error) {
      toast.error(
        error.response?.data?.errors ||
          error.response?.data?.message ||
          error.message,
      );
      console.log(error.response.data.message);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center px-4 dark:bg-gray-900">
      <div className="hidden md:block">
        <img src={auth} alt="" className="h-140" />
      </div>
      <div className="flex justify-center items-center flex-1 px-4 md:px-0 ">
        <Card className="w-full max-w-md p-6 shadow-lg rounded-2xl dark:bg-gray-800 dark:border-gray-600 py-10">
          <h1 className="text-center text-xl font-semibold dark:text-gray-100 ">
            Login to your account
          </h1>
          <p className="mt-2 text-sm font-serif text-center dark:text-gray-300 p-1">
            Enter your details below to login your account
          </p>
          <form onSubmit={handleSubmit}>
            <div className="my-5 dark:text-gray-100">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                name="email"
                placeholder="email"
                value={input.email}
                onChange={handleChange}
                className="dark:border-gray-600 dark:bg-gray-900 border border-gray-200 focus:outline-0 focus:ring-1 focus:ring-gray-400 w-full rounded-sm p-1"
              />
            </div>
            <div className="relative dark:text-gray-100 ">
              <label htmlFor="password">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="create a password"
                value={input.password}
                onChange={handleChange}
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
            <Button type="submit" className="w-full my-5">
              Login
            </Button>
            <p className="text-center text-gray-600 dark:text-gray-300">
              don't have an account ?
              <Link to={"/signup"}>
                <span className="underline cursor-pointer hover:text-gray-800 dark:hover:text-gray-500">
                  Sign up
                </span>
              </Link>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;
