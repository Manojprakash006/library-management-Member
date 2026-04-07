import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {

    const token = localStorage.getItem("authToken");

    if (!token) {
      window.location.href = "http://localhost:5173";
    }

  return <>{children}</>;
};

export default ProtectedRoute;