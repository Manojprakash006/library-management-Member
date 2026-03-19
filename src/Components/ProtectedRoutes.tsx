import { useEffect } from "react";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {

    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "http://localhost:5173";
      return null;
    }

  return <>{children}</>;
};

export default ProtectedRoute;