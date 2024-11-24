import { createBrowserRouter } from 'react-router-dom';
import Register from './pages/register'; 
import CreateEvent from './pages/createEvent';
import React from 'react';
import Homepage from './pages/Homepage';
import EditUser from './pages/EditUser';
import EditEvent from './pages/EditEvent';
import UserPage from './pages/UserPage';
import Login from './pages/loginPage';
import AdminTable from './pages/AdminTable';
import About from './pages/About';



export const router = createBrowserRouter([
  { path: '/', element: <Homepage/> },
  {path:'/Login', element:<Login/>},
  { path: '/Register', element: <Register/> },
  {path:'/EditUser/_id:', element:<EditUser _id={''}/>},
  { path: '/createEvent', element: <CreateEvent /> },
  {path:'/EditEvent/_id:', element:<EditEvent _id={''}/>},
  {path:'/UserPage',element:<UserPage/>},
  {path:'/AdminTable',element:<AdminTable/>},
  {path:'/About',element:<About/>},
]);
