import React, { useState } from "react";
import { FONTS, COLORS } from "../../UiConstants";
import close from "../../assets/close.png";
import logoutIcon from "../../assets/logout.png";

interface LogoutConfirmPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

const LogoutConfirmPopup: React.FC<LogoutConfirmPopupProps> = ({
  isOpen,
  onClose,
  onConfirm,
  loading = false,
}) => {

  const [redirecting, setRedirecting] = useState(false);

  if (redirecting) {
    return (
      <div
        className="fixed inset-0 z-9999 flex flex-col items-center justify-center"
        style={{
          background: "linear-gradient(to bottom right, #0F172A, #111827)",
        }}
      >
        <div className="relative flex items-center justify-center">

          <div className="w-20 h-20 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>

          <div className="absolute w-14 h-14 bg-red-500/20 rounded-full animate-pulse"></div>

        </div>

        <h2
          className="mt-8 text-2xl text-white"
          style={FONTS.page_heading}
        >
          Logging Out
        </h2>

        <p
          className="mt-2 text-sm text-gray-300"
          style={FONTS.section_column1}
        >
          Redirecting to login page...
        </p>

        <div className="flex gap-2 mt-6">
          <span className="w-2 h-2 bg-white rounded-full animate-bounce"></span>

          <span
            className="w-2 h-2 bg-white rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></span>

          <span
            className="w-2 h-2 bg-white rounded-full animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></span>
        </div>
      </div>
    );
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md rounded-lg shadow-lg flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 style={{ ...FONTS.page_heading, color: COLORS.black }}>
            Confirm Logout
          </h2>
          <button onClick={onClose} className="cursor-pointer hover:bg-red-200 transition-all duration-200 p-1 rounded-full">
            <img src={close} className="w-4 h-4" alt="Close" />
          </button>
        </div>

        <div className="px-6 py-6 text-center">
          <div className="mb-4 flex justify-center">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: "#FEE2E2" }}
            >
              <img src={logoutIcon} alt="Logout" className="w-8 h-8" style={{ filter: "brightness(0) saturate(100%) invert(31%) sepia(94%) saturate(4783%) hue-rotate(348deg) brightness(91%) contrast(95%)" }} />
            </div>
          </div>

          <h3
            className="text-lg mb-2"
            style={{ ...FONTS.page_heading2, color: COLORS.black }}
          >
            Are you sure you want to logout?
          </h3>
          <p
            className="text-sm"
            style={{ ...FONTS.section_column1, color: COLORS.gray }}
          >
            You will be redirected to the login page.
          </p>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-5 py-2 text-sm rounded-md border cursor-pointer disabled:opacity-50"
            style={{
              ...FONTS.requestbutton,
              color: COLORS.black,
              borderColor: COLORS.gray,
            }}
          >
            Cancel
          </button>
          <button
            onClick={() => {
              setRedirecting(true);
              setTimeout(() => {
                onConfirm();
              }, 1200);
            }}
            disabled={loading}
            className="px-5 py-2 text-sm rounded-md cursor-pointer disabled:opacity-50 flex items-center gap-2"
            style={{
              ...FONTS.requestbutton,
              background: COLORS.red,
              color: COLORS.white,
            }}
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Logging out...
              </>
            ) : (
              "Logout"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmPopup;
