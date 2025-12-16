import React from "react";
import { Navigate } from "react-router-dom";

interface Props { children: React.ReactElement; }

export default function PrivateRoute({ children }: Props) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (!token) return <Navigate to="/login" replace />;
  return children;
}