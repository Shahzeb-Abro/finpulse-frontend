import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "./routes";
import { useAuth } from "@/context/AuthContext";

export const PrivateRoutes = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }
  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.login} replace />;
};
