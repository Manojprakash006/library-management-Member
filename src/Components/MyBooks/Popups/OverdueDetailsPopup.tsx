import book2 from "../../../assets/book2.png";
import warningicon from "../../../assets/warningicon.png";
import close from "../../../assets/close.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  book: any;
  onClose: () => void;
  onPayFine: () => void;
};

export default function OverdueDetailsPopup({ onClose, onPayFine }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{
            background: BACKGROUND.bg_renew1,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center">
              <img src={book2} className="w-7 h-7" alt="book" />
            </div>
            <h2
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Book Details
            </h2>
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
            <h1
              className="text-lg font-semibold mb-1"
              style={{
                ...FONTS.page_subheading,
                color: COLORS.black1,
              }}
            >
              You Don't Know JSaldkfcna;s23907132-
            </h1>
            <p
              className="font-medium text-gray-400 text-sm"
              style={{
                ...FONTS.sub_head,
                color: COLORS.sub_head,
              }}
            >
              By Kyle Simpson
            </p>
          </div>

          <div
            className="flex gap-3 border border-red-300 rounded-lg p-4"
            style={{
              background: BACKGROUND.bg_litepink1,
            }}
          >
            <img src={warningicon} className="w-5 h-5 mt-1" alt="!" />
            <div>
              <p
                className="font-semibold"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.alertoverdue_popup,
                }}
              >
                This book is overdue!
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.alertoverduesub_popup,
                }}
              >
                Overdue by 11 days. Current fine: ₹55 (₹5 per day)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-y-5 gap-x-6 sm:gap-x-10 text-sm">
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                ISS-082
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue Date
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                2023-12-28
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                ISBN
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                978-1491904244
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Due Date
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.red,
                }}
              >
                2024-01-18
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Category
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                Programming
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Overdue By
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.red,
                }}
              >
                11 days
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                className="font-medium"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                A-12
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue Type
              </p>
              <span
                className="px-3 py-1 rounded-full"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.locationtaghome,
                  background: BACKGROUND.bg_home,
                }}
              >
                Home
              </span>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Fine Amount
              </p>
              <p
                style={{
                  ...FONTS.Filter1,
                  color: COLORS.red,
                }}
              >
                ₹55
              </p>
            </div>

            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Status
              </p>
              <span
                className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-700"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.red,
                  background: BACKGROUND.bg_litepink1,
                }}
              >
                Overdue
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 p-6 pt-0">
          <button
            onClick={onClose}
            className="w-1/2 border border-[#99A1AF] hover:bg-gray-50 rounded-lg py-2"
            style={{
              ...FONTS.close,
              color: COLORS.close,
            }}
          >
            Close
          </button>

          <button
            onClick={onPayFine}
            className="w-1/2 hover:bg-red-700 rounded-lg py-2 text-sm font-medium"
            style={{
              ...FONTS.requestbutton,
              color: COLORS.white,
              background: BACKGROUND.bg_red,
            }}
          >
            Pay Fine ₹55
          </button>
        </div>
      </div>
    </div>
  );
}
