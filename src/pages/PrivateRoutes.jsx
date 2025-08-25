import React from 'react'
import { Navigate } from 'react-router-dom'

function PrivateRoutes({ children }) {
const reg = JSON.parse(localStorage.getItem("regdata"));
const login = JSON.parse(localStorage.getItem("logindata"));

  return (
    <>
    {!reg ? (
        <Navigate to="/reg" /> 
      ) : reg && !login ? (
        <Navigate to="/login" />  
      ) : (
        reg && login && children
      )}
    </> 
  ) 
}
export default PrivateRoutes
