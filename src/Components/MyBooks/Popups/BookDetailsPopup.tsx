import bookcard from "../../../assets/bookcard.png";
import close from "../../../assets/close.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  onClose: () => void;
  onRenew: () => void;
};

export default function BookDetailsPopup({ onClose, onRenew }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-3 sm:px-0">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div className="flex items-center justify-between bg-gray-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: BACKGROUND.bg_blue,
              }}
            >
              <img src={bookcard} className="w-4 h-4" alt="" />
            </div>
            <h2 className="text-lg font-semibold">Book Details</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <img src={close} className="w-4 h-4" alt="close" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <h3 className="text-xl font-semibold">Design Patterns</h3>
            <p className="text-sm text-gray-500">by Gang of Four</p>
          </div>

          <div className="grid grid-cols-2 gap-y-5 gap-x-6 sm:gap-x-10 text-sm">
            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue ID
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>ISS-089</p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue Date
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>
                2024-01-15
              </p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                ISBN
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>
                978-0201633610
              </p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Days Remaining
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.green }}>7 days</p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Rack Location
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>A-12</p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue Type
              </p>
              <span
                className="px-3 py-1 rounded-full"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.blue,
                  background: BACKGROUND.bg_home,
                }}
              >
                Home
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 p-8 pt-0">
          <button
            onClick={onClose}
            className="w-1/2 border border-gray-300 hover:bg-gray-50 rounded-lg py-2 text-sm font-medium"
          >
            Close
          </button>

          <button
            onClick={onRenew}
            className="w-1/2 text-white rounded-lg py-2"
            style={{
              ...FONTS.Request,
              background: BACKGROUND.bg_blue,
            }}
          >
            Renew Book
          </button>
        </div>
      </div>
    </div>
  );
}
