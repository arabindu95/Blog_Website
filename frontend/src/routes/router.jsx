import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "./../pages/Home";
import App from "./../App";
import About from "./../pages/About";
import Blog from "./../pages/Blog";
import Signup from "../pages/Signup";
import Login from "./../pages/Login";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
]);
