import { createBrowserRouter } from "react-router-dom";
import Register from "./components/register";
import React from "react";

export const router=createBrowserRouter([
          {path:"/Register",element:<Register/>},
          
])