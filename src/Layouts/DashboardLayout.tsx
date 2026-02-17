import { Outlet } from "react-router-dom";
import header from "../assets/header.png";
import Navbar from "../Components/Navbar";
import logoutIcon from "../assets/logout.png";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";
import picture from "../assets/pictute.png";
const DashboardLayout = () => {
  return (
    <div
      className="px-4 sm:px-6 md:px-8 py-4 sm:py-5"
      style={{ background: BACKGROUND.bg_white }}
    >
      <div className="-mx-4 sm:-mx-6 md:-mx-8">
        <div
          className="py-2 sm:py-5 shadow-md relative z-10 mt-4 px-4 sm:px-6 md:px-8"
          style={{ background: BACKGROUND.bg_white }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className=" rounded-2xl  px-4 flex items-center justify-center">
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

            <div className="flex items-center gap-4 sm:gap-6 flex-wrap sm:flex-nowrap">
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
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
              />

              <button
                className="flex items-center gap-2 px-3 sm:px-4 py-2  sm:text-base rounded-lg  border border-[#D12323]
"
                style={{ background: BACKGROUND.bg_red, color: COLORS.white }}
              >
                <img src={logoutIcon} alt="Logout" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full mt-6 px-3 sm:px-4 md:px-6">
        <div className="-mx-4 sm:-mx-6 md:-mx-8 lg:-mx-10">
          <Navbar />
        </div>
      </div>

      <div className="w-full px-3 sm:px-4 md:px-6">
        <div className="w-full p-4 sm:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;


