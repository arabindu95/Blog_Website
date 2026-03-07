import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";
import { Toaster } from "react-hot-toast";
import "./index.css";
import { MyContextprovider } from "./context/ContextProvide";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Toaster position="top-center" />
    <MyContextprovider>
      <RouterProvider router={router} />
    </MyContextprovider>
  </StrictMode>,
);
