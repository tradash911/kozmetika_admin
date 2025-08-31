import { Navigate, Outlet } from "react-router-dom";
import { useAuthUser } from "../hooks/AuthUser";

function ProtectedRoutes() {
  const { data: user, isLoading, isError } = useAuthUser();

  if (isLoading) return <p>..loading</p>;
  if (isError || !user) return <Navigate to="/" replace />;

  return <Outlet />;
}

export default ProtectedRoutes;
