import { NavLink } from "react-router-dom";

import dashboardIcon from "../assets/dashboard.png";
import searchIcon from "../assets/browse.png";
import bookIcon from "../assets/book.png";
import requestIcon from "../assets/clock.png";
import userIcon from "../assets/profile.png";
import historyIcon from "../assets/history.png";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: dashboardIcon },
  { name: "Browse Books", path: "/books", icon: searchIcon },
  { name: "My Books", path: "/my-books", icon: bookIcon, count: 7 },
  { name: "My Requests", path: "/requests", icon: requestIcon, count: 4 },
  { name: "Favourite", path: "/Favourite", icon: userIcon },
  { name: "History", path: "/history", icon: historyIcon },
];

const Navbar = () => {
  return (
    <div className="w-full py-2 sm:py-3 fixed top-17.5 sm:top-20 md:top-22.5 lg:top-25 left-0 z-40">
      <div className="w-full px-1 sm:px-2 md:px-4">
        <div
          className="flex items-center justify-start md:justify-between gap-2 sm:gap-3 md:gap-5 lg:gap-10 overflow-x-auto md:overflow-x-visible rounded-full p-1 sm:p-2 shadow-sm whitespace-nowrap scrollbar-hide"
          style={{ background: BACKGROUND.bg_white }}
        >
          {navItems.map((item) => (
            <NavLink key={item.name} to={item.path} className="shrink-0">
              {({ isActive }) => (
                <div
                  className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm md:text-base transition-all duration-200"
                  style={{
                    ...FONTS.section_column2,
                    background: isActive
                      ? BACKGROUND.primaryGradient_nav
                      : "transparent",
                    color: isActive ? COLORS.white : COLORS.information_subhead,
                  }}
                >
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5"
                    style={{
                      filter: isActive ? "brightness(0) invert(1)" : "none",
                    }}
                  />
                  <span className="sm:hidden">
                    {item.name === "Browse Books"
                      ? "Browse"
                      : item.name === "My Books"
                        ? "Books"
                        : item.name === "My Requests"
                          ? "Req"
                          : item.name === "Favourite"
                            ? "Fav"
                            : item.name === "Dashboard"
                              ? "Home"
                              : item.name}
                  </span>
                  <span className="hidden sm:flex items-center gap-0.5 sm:gap-1">
                    {item.name}
                    {item.count && (
                      <span
                        className="text-[10px] sm:text-xs"
                        style={{
                          ...FONTS.section_column2,
                          color: COLORS.information_subhead,
                        }}
                      >
                        ({item.count})
                      </span>
                    )}
                  </span>
                </div>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
