import { NavLink } from "react-router-dom";

import dashboardIcon from "../assets/dashboard.png";
import searchIcon from "../assets/browse.png";
import bookIcon from "../assets/book.png";
import requestIcon from "../assets/clock.png";
// import calendarIcon from "../assets/calender.png";
import userIcon from "../assets/profile.png";
import historyIcon from "../assets/history.png";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: dashboardIcon },

  { name: "Browse Books", path: "/books", icon: searchIcon },
  { name: "My Books", path: "/my-books", icon: bookIcon, count: 7 },
  { name: "My Requests", path: "/requests", icon: requestIcon, count: 4 },
  // { name: "Reservations", path: "/reservations", icon: calendarIcon, count: 1 },
  { name: "Favourite", path: "/Favourite", icon: userIcon },
  { name: "History", path: "/history", icon: historyIcon },
];

const Navbar = () => {
  return (
    <div className="py-3">
      <div
        className="
        flex items-center gap-2
         rounded-full p-2 shadow-sm
        overflow-x-auto whitespace-nowrap
        scrollbar-hide w-full
        "
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2
              px-3 sm:px-4 py-2
              rounded-full
              text-xs sm:text-sm font-medium
              transition
          ${isActive ? "text-white" : "text-gray-600 hover:bg-purple-100"}`
            }
            style={({ isActive }) =>
              isActive ? { background: BACKGROUND.primaryGradient_nav } : {}
            }
          >
            <img
              src={item.icon}
              alt={item.name}
              className="w-4 h-4 sm:w-5 sm:h-5"
            />

            <div className="flex items-center gap-2">
              <span>{item.name}</span>

              {item.count && (
                <span className="text-xs text-gray-700">({item.count})</span>
              )}
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Navbar;
