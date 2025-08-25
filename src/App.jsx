import React, { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import Register from './components/Register'
import Login from './components/Login'
import './App.css'
import Homepage from './pages/Homepage'
import AboutPage from './pages/AboutPage'
import AlltodoPage from './pages/AlltodoPage'
import About from './components/about/About'
import Alltodo from './components/alltodo/Alltodo'
import Header from './components/Header'
import Detailspage from './pages/Detailspage'
import PrivateRoutes from './pages/PrivateRoutes'
import NotFound from './pages/NotFound'

import './App.css';
import Layout from './pages/layout/Layout'
function App() {
  
// path all
  const router = createBrowserRouter([{
    path: '/', element:<PrivateRoutes> <Layout /></PrivateRoutes>,
     children: [{ path: '/Header', element: <Header /> },
    { path: '/', element: <Homepage /> }, { path: '/About', element: <About /> },
    { path: '/Alltodo', element: <Alltodo /> },
    { path: '/details/:id', element: <Detailspage /> },
    { path: "*", element: <NotFound /> },
    ]
  }, { path: '/reg', element: <Register /> },
  { path: '/login', element: <Login /> },])
  return (
    <>
    <div>
      <RouterProvider router={router}/>
    </div>
    </>
  )
}

export default App
