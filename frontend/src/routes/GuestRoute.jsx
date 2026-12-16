import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function GuestRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="p-10 text-center text-sm text-slate-500">Loading...</p>;
  }

  if (user) {
    const defaultRoute = user.role === "admin" ? "/admin/dashboard" : "/dashboard";
    const destination = location.state?.from?.pathname || defaultRoute;
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}
