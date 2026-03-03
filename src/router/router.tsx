import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
// 

import { PrivateRoute } from './PrivateRoute';
import { PublicRoute } from './PublicRoute';
import Layout from '../Layout';
// PAGES
const ErrorPage = lazy(() => import('../pages/ErrorPage'));
const Login = lazy(() => import('../pages/Login'));
const UserPage = lazy(() => import('../app/users/pages/UserPage'));

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PublicRoute >
        <Login />
      </PublicRoute>        
    ),
    errorElement: <ErrorPage />,
  },
  {
    path: "/auth",
    element: (
      <PrivateRoute >
        <Layout />
      </PrivateRoute>
    ),
    errorElement: <ErrorPage />,
    children: [      
      {
        path: "users",
        element: <UserPage />
      },
      
    ]
  },
]);
