


import { Outlet } from "react-router-dom";
import header from "../assets/header.png";
import Navbar from "../Shared/Navbar";
import logoutIcon from "../assets/logout.png";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";
import picture from "../assets/pictute.png";
import { useNavigate } from "react-router-dom";


const DashboardLayout = () => {
  const navigate = useNavigate();

  return (
    <div
      className="w-full min-h-screen overflow-y-hidden"
      style={{ background: BACKGROUND.bg_white }}
    >
      <div className="fixed top-0 left-0 right-0 z-50">
        <div
          className="py-2 sm:py-5 shadow-md px-3 sm:px-4 md:px-6"
          style={{ background: BACKGROUND.bg_white }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl  flex items-center justify-center">
                <img src={header} alt="logo" className="w-15 h-12.5" />
              </div>

              <div>
                <h1
                  className="sm:text-2xl leading-8 tracking-normal"
                  style={{ ...FONTS.main_head, color: COLORS.black1 }}
                >
                  Member Portal
                </h1>

                <p
                  className="sm:text-sm"
                  style={{ ...FONTS.section_column2, color: COLORS.gray }}
                >
                  Welcome back, Benjamin Parker!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 flex-wrap sm:flex-nowrap ml-auto overflow-hidden">
              <div className="text-right">
                <p style={{ ...FONTS.section_column2, color: COLORS.black1 }}>
                  MEM-2024-0042
                </p>

                <p
                  className="sm:text-sm"
                  style={{ ...FONTS.section_column1, color: COLORS.gray }}
                >
                  ben.parker@gmail.com
                </p>
              </div>

              <img
                src={picture}
                alt="profile"
                onClick={() => navigate("/profile")}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain cursor-pointer"
              />

              <button
                className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:text-base rounded-lg border border-[#D12323]"
                style={{ background: BACKGROUND.bg_red, color: COLORS.white }}
              >
                <img src={logoutIcon} alt="Logout" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-3 sm:px-4 md:px-6">
          <Navbar  />
        </div>
      </div>

      <div
        className="w-full px-3 sm:px-4 md:px-6"
        style={{ paddingTop: "140px" }}
      >
        <div className="w-full p-4 mt-10 sm:p-6 overflow-y-hidden">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
