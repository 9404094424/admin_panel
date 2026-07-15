import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
 const adminToken = localStorage.getItem("adminToken");

  return adminToken ? children : <Navigate to="/dashboard" replace />;
}

export default ProtectedRoute;