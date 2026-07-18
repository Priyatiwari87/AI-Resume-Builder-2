import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getCurrentUser } from "../../services/auth";

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const user = getCurrentUser();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
