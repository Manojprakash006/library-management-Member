import { useEffect, useState } from "react";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const params = new URLSearchParams(window.location.search);

    const tokenFromUrl = params.get("token");

    if (tokenFromUrl) {

      localStorage.setItem("authToken", tokenFromUrl);

      window.history.replaceState({}, document.title, window.location.pathname);
    }

    const token = localStorage.getItem("authToken");

    if (!token) {
      window.location.href = "http://localhost:5173";
    } else {
      setTimeout(() => {
        setLoading(false);
      }, 800);
    }

  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-slate-950">
        
        <div className="relative">
          <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">
          Loading Dashboard
        </h2>

        <p className="text-slate-400 mt-2 text-sm">
          Preparing your workspace...
        </p>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;