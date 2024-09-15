import { createBrowserRouter } from "react-router-dom";
import Register from "./pages/register";
import React from "react";
import CreateEvent from "./pages/createEvent";

export const router=createBrowserRouter([
          {path:"/Register",element:<Register},
          {path:"CreateEvent",element:<CreateEvent/>},
          
])