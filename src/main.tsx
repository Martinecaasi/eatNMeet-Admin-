import React from 'react';
import ReactDOM from 'react-dom/client';
import Register from './components/register';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';

ReactDOM.createRoot(document.getElementById('root')!).render(
          <React.StrictMode>
          <RouterProvider router={router}/>
          </React.StrictMode>
);