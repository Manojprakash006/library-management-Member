import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../Layouts/DashboardLayout";
import ProfileDashboard from "../Pages/ProfileDashboard";
import Dashboard from "../Pages/Dashboard";
import Books from "../Pages/BrowseBooks";
import MyBooks from "../Pages/Mybooks";
import Requests from "../Pages/Request";
import Favourite from "../Pages/Favourite";
import History from "../Pages/History";
import Notifications from "../Pages/Notifications";
import ProtectedRoute from "../Components/ProtectedRoutes";
import PaymentHistory from "../Pages/PaymentHistory";
import { MyProgress } from "../Pages/MyProgress";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>} />

        <Route path="profile" element={<ProfileDashboard />} />
        <Route path="books" element={<Books />} />
        <Route path="my-books" element={<MyBooks />} />
        <Route path="requests" element={<Requests />} />
        <Route path="payment" element={<PaymentHistory />}/>
        <Route path="favourite" element={<Favourite />} />
        <Route path="history" element={<History />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="my-progress" element={<MyProgress />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;

