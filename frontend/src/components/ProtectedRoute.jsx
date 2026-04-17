import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();

  if (loading) {
    return <div className="grid min-h-screen place-items-center text-sand-100">Loading ERP...</div>;
  }

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return children;
}
