import { createBrowserRouter } from 'react-router-dom';
import Register from './pages/register'; 
import CreateEvent from './pages/createEvent';
import React from 'react';
import Homepage from './pages/Homepage';
import EditUser from './pages/EditUser';
import EditEvent from './pages/EditEvent';
import AdminTable from './pages/AdminTable';
import UserPage from './pages/UserPage';

export const router = createBrowserRouter([
  { path: '/', element: <Homepage/> },
  { path: '/Register', element: <Register/> },
  {path:'/Edit/_id:', element:<EditUser _id={''}/>},
  { path: '/createEvent', element: <CreateEvent /> },
  {path:'/Edit/_id:', element:<EditEvent _id={''}/>},
  {path:'/AdminTable',element:<AdminTable/>},
  {path:'/UserPage',element:<UserPage/>},  
]);
