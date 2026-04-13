import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { IoNotifications, IoCheckmarkDone } from "react-icons/io5";
import { IoMdCheckmarkCircle } from "react-icons/io";
import { COLORS, FONTS, BACKGROUND } from "../UiConstants/index";
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../features/notifications/thunks/notificationsThunk";
import { type Notification } from "../features/notifications/services/notifications";
 
export default function Notifications() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { notifications, unreadCount, isLoading } = useAppSelector(
    (state) => state.notifications
  );

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  const handleMarkAsRead = async (id: string, read: boolean) => {
    if (read) return;
    await dispatch(markNotificationAsRead(id));
  };

  const handleMarkAllRead = async () => {
    await dispatch(markAllNotificationsAsRead());
  };

  const handleNotificationClick = (notification: Notification) => {
    switch (notification.type) {
      case "book":
        navigate("/browse");
        break;
      case "issue":
      case "return":
        navigate("/my-books");
        break;
      case "request":
        navigate("/requests");
        break;
      case "FINE_ADDED":
      case "PAYMENT_SUCCESS":
      case "PAYMENT_RECEIVED":
        navigate("/payment");
        break;
      default:
        navigate("");
    }
    if (!notification.read) {
      handleMarkAsRead(notification._id, notification.read);
    }
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return isNaN(date.getTime())
      ? ""
      : new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(date);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div
        className="rounded-2xl p-4 sm:p-6 text-white"
        style={{ background: BACKGROUND.bg_blue }}
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div
              className="p-3 rounded-xl"
              style={{ background: "rgba(255,255,255,0.2)" }}
            >
              <IoNotifications className="w-6 h-6" />
            </div>
            <div>
              <h1
                className="text-xl sm:text-2xl font-bold"
                style={{ ...FONTS.main_head }}
              >
                Your Notifications
              </h1>
              <p
                className="text-white/80 text-sm mt-1"
                style={{ ...FONTS.section_column2 }}
              >
                You have {unreadCount} unread message{unreadCount !== 1 && "s"}.
              </p>
            </div>
          </div>

          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              style={{ background: "rgba(255,255,255,0.2)" }}
            >
              <IoCheckmarkDone className="w-4 h-4" />
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {isLoading && notifications.length === 0 ? (
          <div
            className="text-center p-12 rounded-xl border"
            style={{ background: COLORS.white, borderColor: COLORS.gray3 }}
          >
            <div className="animate-pulse flex justify-center">
              <div
                className="h-8 w-8 rounded-full"
                style={{ background: COLORS.gray3 }}
              ></div>
            </div>
            <p className="mt-4" style={{ color: COLORS.gray, ...FONTS.section_column2 }}>
              Loading notifications...
            </p>
          </div>
        ) : notifications.length === 0 ? (
          <div
            className="text-center p-12 rounded-xl border"
            style={{ background: COLORS.white, borderColor: COLORS.gray3 }}
          >
            <IoNotifications
              className="w-12 h-12 mx-auto mb-4"
              style={{ color: COLORS.gray3 }}
            />
            <p style={{ color: COLORS.gray, ...FONTS.section_column2 }}>
              You don't have any notifications right now.
            </p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification._id}
              onClick={() => handleNotificationClick(notification)}
              className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer flex gap-4 ${
                notification.read
                  ? "hover:shadow-md"
                  : "shadow-sm hover:shadow-md"
              }`}
              style={{
                background: notification.read ? COLORS.white : BACKGROUND.bg_lightblue,
                borderColor: notification.read ? COLORS.gray3 : COLORS.blue,
              }}
            >
              <div className="pt-1">
                {notification.read ? (
                  <IoMdCheckmarkCircle
                    className="w-4 h-4"
                    style={{ color: COLORS.gray3 }}
                  />
                ) : (
                  <div
                    className="w-3 h-3 rounded-full animate-pulse"
                    style={{ background: COLORS.blue }}
                  />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3
                    className={`text-base ${
                      notification.read
                        ? "font-medium"
                        : "font-semibold"
                    }`}
                    style={{
                      color: notification.read ? COLORS.gray : COLORS.black1,
                      ...FONTS.section_column1,
                    }}
                  >
                    {notification.title ||
                      (notification.type === "Overdue"
                        ? "Overdue Notice"
                        : "System Notification")}
                  </h3>
                  <span
                    className="text-xs whitespace-nowrap ml-4"
                    style={{ color: COLORS.gray, ...FONTS.section_column2 }}
                  >
                    {formatDate(notification.createdAt)}
                  </span>
                </div>
                <p
                  className="text-sm"
                  style={{
                    color: notification.read ? COLORS.gray : COLORS.black1,
                    ...FONTS.section_column2,
                  }}
                >
                  {notification.message}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
