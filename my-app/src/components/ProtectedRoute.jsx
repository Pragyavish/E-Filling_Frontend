import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children, allowedRole }) => {
  const rawUser = localStorage.getItem("fillit_user");
  const user = rawUser ? JSON.parse(rawUser) : null;

  // ❌ Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Role mismatch
  if (
    allowedRole &&
    user.role?.toLowerCase() !== allowedRole.toLowerCase()

  ) {
      return children;
  } else{
     return <Navigate to="/unauthorized" replace />;
  }
  
  // ✅ Authorized → render page

};

export default ProtectedRoute;
