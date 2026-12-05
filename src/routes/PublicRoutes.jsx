import { useAuth } from "@/context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "./routes";

export const PublicRoutes = () => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) {
    return <div>Loading...</div>;
  }

  return !isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={ROUTES.overview} replace />
  );
};
