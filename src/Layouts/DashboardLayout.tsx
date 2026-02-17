import { Outlet } from "react-router-dom";
import header from "../assets/header.png";
import Navbar from "../Components/Navbar";
import logoutIcon from "../assets/logout.png";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";
import picture from "../assets/pictute.png";
const DashboardLayout = () => {
  return (
    <div
      className="  px-4 sm:px-6 md:px-8 py-4 sm:py-5 "
      style={{
        background: BACKGROUND.bg_white,
      }}
    >
      <div className="w-full px-3 sm:px-4 md:px-6">
        <div
          className="  py-4 sm:py-5 shadow-md relative z-10  mt-4   w-full max-w-full px-1 sm:px-3 md:px-4

"
          style={{
            background: BACKGROUND.bg_white,
          }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl pt-4 px-4 flex items-center justify-center"
                style={{ color: COLORS.primaryGradient }}
              >
                <img src={header} alt="logo" className="w-12.5  h-12.5" />
              </div>

              <div>
                <h1
                  className="   sm:text-2xl leading-8 tracking-normal "
                  style={{
                    ...FONTS.main_head,
                    color: COLORS.black1,
                  }}
                >
                  Member Portal
                </h1>

                <p
                  className="text-xs sm:text-sm text-gray-500"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.gray,
                  }}
                >
                  Welcome back, Benjamin Parker!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 flex-wrap sm:flex-nowrap ">
              <div className="text-right">
                <p
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.black1,
                  }}
                >
                  MEM-2024-0042
                </p>
                <p
                  className="text-xs sm:text-sm text-gray-500"
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  ben.parker@gmail.com
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <img
                  src={picture}
                  alt="logo1"
                  className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                />
              </div>

              <button
                className="flex items-center gap-2  
                      px-3 sm:px-4 py-2
                      text-sm sm:text-base
                      rounded-lg font-medium
                       border border-[#D12323] cursor-pointer"
                style={{
                  background: BACKGROUND.bg_red,
                  color: COLORS.white,
                }}
              >
                <img
                  src={logoutIcon}
                  alt="Logout"
                  className="w-4 h-4 object-contain"
                />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full mt-6 px-3 sm:px-4 md:px-6">
        <div className=" ">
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
