// import { Routes, Route } from "react-router-dom";
// import DashboardLayout from "../Layouts/DashboardLayout";
// import Dashboard from "../Pages/Dashboard";
// import Books from "../Pages/Books";
// import MyBooks from "../Pages/Mybooks";
// import Requests from "../Pages/Request";
// import Reservations from "../Pages/Reservation"
// import Favourite from "../Pages/Favourite"
// import History from "../Pages/History"
// import ProfileDashboard from "../Pages/ProfileDashboard"
// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<DashboardLayout />}>
//         <Route path="/" element={<ProfileDashboard />} />
//         <Route index element={<Dashboard />} />
//         <Route path="/books" element={<Books />} />
//         <Route path="/my-books" element={<MyBooks />} />
//         <Route path="/requests" element={<Requests />} />
//         <Route path="/reservations" element={<Reservations />} />
//         <Route path="/favourite" element={<Favourite />} />
//         <Route path="/history" element={<History />} />
//       </Route>
//     </Routes>
//   );
// };

// export default AppRoutes;

import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../Layouts/DashboardLayout";

import ProfileDashboard from "../Pages/ProfileDashboard";
import Dashboard from "../Pages/Dashboard";
import Books from "../Pages/BrowseBooks";
import MyBooks from "../Pages/Mybooks";
import Requests from "../Pages/Request";
// import Reservations from "../Pages/Reservation";
import Favourite from "../Pages/Favourite";
import History from "../Pages/History";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        {/* DEFAULT PAGE */}
        <Route index element={<ProfileDashboard />} />

        {/* OTHER PAGES */}
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="books" element={<Books />} />
        <Route path="my-books" element={<MyBooks />} />
        <Route path="requests" element={<Requests />} />
        {/* <Route path="reservations" element={<Reservations />} /> */}
        <Route path="favourite" element={<Favourite />} />
        <Route path="history" element={<History />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;

