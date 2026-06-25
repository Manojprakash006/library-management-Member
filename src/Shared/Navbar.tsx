
import { NavLink } from "react-router-dom";

import dashboardIcon from "../assets/dashboard.png";
import searchIcon from "../assets/browse.png";
import bookIcon from "../assets/book.png";
import requestIcon from "../assets/clock.png";
import userIcon from "../assets/profile.png";
import historyIcon from "../assets/history.png";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";
import { useAppSelector } from "../store/hooks";
import paymentIcon from "../assets/paymentIcon.png";
import progressIcon from "../assets/progressicon111.png";

const navItems = [
  { name: "Dashboard", path: "/", icon: dashboardIcon },
  { name: "Browse Books", path: "/books", icon: searchIcon },
  { name: "My Books", path: "/my-books", icon: bookIcon },
  { name: "My Requests", path: "/requests", icon: requestIcon },
  { name: "Payment", path: "/payment", icon: paymentIcon },
  { name: "Favourite", path: "/Favourite", icon: userIcon },
  { name: "Return History", path: "/history", icon: historyIcon },
  { name: "My Progress", path: "/my-progress", icon: progressIcon },
];

const Navbar = () => {

  const requests = useAppSelector((state) => state.recentRequests.data);
  const { data: myBooks } = useAppSelector((state) => state.myBooks);
  
  const totalMyRequest = requests?.length || 0;
  const totalMyBooks = myBooks?.filter((book) => book.status !== "Returned").length || 0;

  return (
    <div className="w-full py-2 sm:py-3 sticky top-0 z-50">
      <div className="w-full">
        <div
          className="flex items-center justify-around gap-2 sm:gap-4 lg:gap-8 
             overflow-x-auto whitespace-nowrap rounded-full p-2 shadow-sm"
          style={{ background: BACKGROUND.bg_white }}
        >
          {navItems.map((item) => (
            <NavLink key={item.name} to={item.path} className="shrink-0">
              {({ isActive }) => (
                <div
                  className="flex items-center gap-1 sm:gap-2 
                             px-3 sm:px-4 py-2 
                             rounded-full text-xs sm:text-sm md:text-base 
                             transition-all duration-200"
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
                    className="w-4 h-4 sm:w-5 sm:h-5"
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
                            : item.name === "Payment"
                            ? "Pay"
                              : item.name === "Favourite"
                                ? "Fav"
                                : item.name === "Dashboard"
                                  ? "Home"
                                  : item.name === "My Progress"
                                    ? "Progress"
                                  : item.name}
                  </span>

                  <span className="hidden sm:flex items-center gap-1">
                    {item.name}

                    {item.name === "My Books" && (
                      <span
                        className="text-xs"
                        style={{
                          ...FONTS.section_column2,
                          color: isActive ? COLORS.white : COLORS.information_subhead,
                        }}
                      >
                        ({totalMyBooks})
                      </span>
                    )}

                    {item.name === "My Requests" && (
                      <span
                        className="text-xs"
                        style={{
                          ...FONTS.section_column2,
                          color: isActive ? COLORS.white : COLORS.information_subhead,
                        }}
                      >
                        ({totalMyRequest})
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


