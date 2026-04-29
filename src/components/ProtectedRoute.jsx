import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../lib/useAuth";
import NeonLoader from "./ui/NeonLoader";

export default function ProtectedRoute({ children }) {
  const { user, loading, authAvailable } = useAuth();

  if (loading) {
    return <NeonLoader text="Authenticating..." />;
  }

  if (!authAvailable) {
    return <Navigate to="/auth" replace />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}