import { Outlet, useLocation } from "react-router-dom";
import header from "../assets/header.png";
import Navbar from "../Shared/Navbar";
import logoutIcon from "../assets/logout.png";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";
import picture from "../assets/pictute.png";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import StatusCard from "../Components/Dashboard/StatusCard";
import UserStats from "../Components/Dashboard/userStatus";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { jwtDecode } from "jwt-decode";
import { IoNotifications } from "react-icons/io5";
import { fetchDashboardData } from "../features/dashboard/thunks/dashboardThunk";
import { fetchOverdueBooksData } from "../features/dashboard/thunks/overDueBooksThunk";
import { fetchborrowedBooksData } from "../features/dashboard/thunks/borrowedBooksThuk";
import { fetchBrowseBooksData } from "../features/browseBooks/thunks/browseBooksThunk";
import { fetchRecentRequestData } from "../features/dashboard/thunks/recentRequestThunk";
import { fetchFavourites } from "../features/favourites/thunks/favouriteThunk";
import { fetchUnreadNotifications } from "../features/notifications/thunks/notificationsThunk";
import { registerPushNotifications } from "../services/pushService";
import { fetchBooksData } from "../features/myBooks/thunks/myBooksThunk";
import { APP_CONFIG } from "../Config/appConfig";
import { ClearLocalStorage } from "../utils/localStorage";
import { logoutMemberThunk } from "../features/member-Auth/thunks/authThunk";
import LogoutConfirmPopup from "../Components/Dashboard/LogoutConfirmPopup";
import { toast } from "react-hot-toast";
import { resetLogoutState } from "../store/slices/authSlice";
import { socketService } from "../api/socketService";
import { addNotification, setUnreadCount } from "../store/slices/notifications/notificationsSlice";
import { fetchLibraryInfo, setLibraryInfo } from "../store/slices/libraryInfoSlice";
import { fetchMemberProgressSummary, getAchievementsThunk, getDamageHistoryThunk, getOverdueBooksThunk } from "../features/myProgress/thunks/myProgressThunk";


const DashboardLayout = () => {

  const dispatch = useAppDispatch();
  const { status } = useAppSelector((state) => state.dashboard);
  const { unreadCount } = useAppSelector((state) => state.notifications);
  const { info: libInfo } = useAppSelector((state) => state.libraryInfo);


  useEffect(() => {
    dispatch(fetchLibraryInfo());
    const token = localStorage.getItem("authToken");

    if (!token) {
      navigate("/?login=true", { replace: true });
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (!token) return;

    let userId = "";

    try {
      const decoded: any = jwtDecode(token);
      userId = decoded.userId;
    } catch (error) {
      console.error("Token decode failed", error);
      return;
    }

    if (status === "idle") {
      dispatch(fetchDashboardData());
      dispatch(fetchOverdueBooksData());
      dispatch(fetchRecentRequestData());
      dispatch(fetchborrowedBooksData());
      dispatch(fetchBrowseBooksData());
      dispatch(fetchUnreadNotifications());
      dispatch(fetchBooksData());

      dispatch(fetchMemberProgressSummary(userId));
      dispatch(getDamageHistoryThunk(userId));
      dispatch(getOverdueBooksThunk(userId));
      dispatch(getAchievementsThunk());

      if (userId) {
        dispatch(fetchFavourites(userId));
      }
    }
  }, [dispatch, status]);

  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          registerPushNotifications();
        }
      });
    }
    socketService.connect();

    socketService.on('newNotification', (notification) => {
      dispatch(addNotification(notification));
      toast.success(notification.message || 'New notification');

      // Browser Desktop Notification
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(notification.title || "Library Member Update", {
          body: notification.message,
          icon: "/favicon.ico"
        });
      }
    });

    socketService.on("setUnreadCount", (count: number) => {
      dispatch(setUnreadCount(count));
    });

    socketService.on("library_info_updated", (updatedConfig: any) => {
      dispatch(setLibraryInfo(updatedConfig));
    });

    socketService.on('unreadCount', (count) => {
      dispatch(setUnreadCount(count));
    });

    socketService.on('BOOKS_UPDATED', () => {
      dispatch(fetchDashboardData());
      dispatch(fetchBrowseBooksData());
      dispatch(fetchBooksData());
    });

    socketService.on('ISSUES_UPDATED', () => {
      dispatch(fetchDashboardData());
      dispatch(fetchborrowedBooksData());
      dispatch(fetchOverdueBooksData());
    });

    socketService.on('REQUESTS_UPDATED', () => {
      dispatch(fetchRecentRequestData());
    });

    socketService.on('FINES_UPDATED', () => {
      dispatch(fetchDashboardData());
    });

    return () => {
      // socketService.disconnect();
    };
  }, [dispatch]);

  const { name, email, memId } = useAppSelector(
    (state) => state.member.footerStats);
  const { logoutLoading, logoutSuccess, logoutError } = useAppSelector(
    (state) => state.auth);

  const navigate = useNavigate();

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (logoutSuccess) {
      toast.success("Logged out successfully");
      ClearLocalStorage();
      localStorage.removeItem("authToken");
      dispatch(resetLogoutState());
      window.location.href = `${APP_CONFIG.WEBSITE_URL}/?login=true`;
    }
  }, [logoutSuccess, dispatch]);

  useEffect(() => {
    if (logoutError) {
      toast.error(logoutError);
      dispatch(resetLogoutState());
    }
  }, [logoutError, dispatch]);

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    dispatch(logoutMemberThunk());
    setShowLogoutConfirm(false);
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  const hideStatsRoutes = ["/Favourite", "/my-progress"];
  const shouldHideStats = hideStatsRoutes.includes(location.pathname);

  return (
   

    <div
      className="flex flex-col w-full h-screen overflow-hidden"
      style={{ background: BACKGROUND.bg_white }}
    >
      
      <div className="sticky top-0 z-40 bg-white shrink-0">
        <div
          className="py-2 sm:py-5 shadow-md px-3 sm:px-4 md:px-6"
          style={{ background: BACKGROUND.bg_white }}
        >
          <div className="flex items-center justify-between flex-wrap md:flex-nowrap gap-4">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl  flex items-center justify-center">
                <img src={header} alt="logo" className="w-15 h-12.5" />
              </div>

              <div>
                <h1
                  className="sm:text-3xl font-bold leading-8 tracking-normal"
                  style={{ ...FONTS.main_head, color: COLORS.black1 }}
                >
                  {libInfo?.libraryName || "Member Portal"}
                </h1>

                <p
                  className="sm:text-lg font-semibold"
                  style={{ ...FONTS.section_column2, color: COLORS.gray }}
                >
                  Welcome back, {name.toUpperCase() || 'Member'}!
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-6 flex-wrap md:flex-nowrap">
              <div className="text-right">
                <p style={{ ...FONTS.section_column2, color: COLORS.black1 }}>
                  {memId}
                </p>

                <p
                  className="sm:text-sm"
                  style={{ ...FONTS.section_column1, color: COLORS.gray }}
                >
                  {email}
                </p>
              </div>

              <img
                src={picture}
                alt="profile"
                onClick={() => navigate("/profile")}
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain cursor-pointer"
              />

              {/* Notification Bell */}
              <button
                onClick={() => navigate("/notifications")}
                className="relative p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <IoNotifications className="w-6 h-6 text-gray-700" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                onClick={handleLogoutClick}
                className="flex items-center gap-2 cursor-pointer px-3 sm:px-4 py-2 sm:text-base rounded-lg border border-[#D12323]"
                style={{ background: BACKGROUND.bg_red, color: COLORS.white }}
              >
                <img src={logoutIcon} alt="Logout" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-3 sm:px-4 mt-5 md:px-12">
          <Navbar />
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto  scrollbar-hide ">
        {!shouldHideStats && (
          <div className="space-y-6 mt-5 px-3 sm:px-4 md:px-12">
            <StatusCard />
          </div>
        )}

        
        <div className="w-full p-4 sm:p-6">
          <Outlet />
        </div>

        {!shouldHideStats && (
          <div className="   space-y-6 px-3 sm:px-4 md:px-12 mb-8">
            <UserStats />
          </div>
        )}




        <LogoutConfirmPopup
          isOpen={showLogoutConfirm}
          onClose={handleLogoutCancel}
          onConfirm={handleLogoutConfirm}
          loading={logoutLoading}
        />
      </div>
    </div>
  );
};

export default DashboardLayout;