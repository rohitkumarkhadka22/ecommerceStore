import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
  const token = localStorage.getItem("token");

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    console.log("Invalid user data in localStorage");
  }

  console.log("ProtectedRoute token:", token);
  console.log("ProtectedRoute user:", user);
  console.log("ProtectedRoute role:", user?.role);

  if (!token) {
    console.log("NO TOKEN → LOGIN");
    return <Navigate to="/login" replace />;
  }

  if (!user || user.role !== "admin") {
    console.log("NOT ADMIN → HOME");
    return <Navigate to="/" replace />;
  }

  console.log("ADMIN ALLOWED");

  return <Outlet />;
}

export default ProtectedRoute;
