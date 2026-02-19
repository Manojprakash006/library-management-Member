import React from "react";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import bluebook from "../../assets/bluebook.png";
import close from "../../assets/close.png";
import warningicon from "../../assets/warningicon.png";
import damage from "../../assets/damage.png";

interface Props {
  onClose: () => void;
  onProcess: () => void;
}

const BookDetailsPopup: React.FC<Props> = ({ onClose, onProcess }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-lg shadow-xl flex flex-col max-h-[90vh]">
        <div
          className="flex items-center justify-between px-5 py-3 shrink-0"
          style={{ background: BACKGROUND.bookdetail_pop }}
        >
          <div
            className="flex items-center gap-2"
            style={{ ...FONTS.page_heading, color: COLORS.black1 }}
          >
            <img src={bluebook} className="w-4 h-4" />
            Book Details
          </div>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4 text-sm overflow-y-auto">
          <div>
            <h2
              className="text-base font-semibold text-gray-900"
              style={{
                ...FONTS.overdue,
                color: COLORS.black1,
              }}
            >
              You Don't Know JS
            </h2>
            <p
              className="text-xs text-gray-500 mt-1"
              style={{
                ...FONTS.overdue_sub1,
                color: COLORS.black1,
              }}
            >
              by Kyle Simpson
            </p>
          </div>
          <div className="border border-red-300 bg-red-50 rounded-md p-3 text-xs text-red-600">
            <div className="flex items-start gap-2">
              <img src={warningicon} className="w-4 h-4 mt-0.5" alt="" />
              <div>
                <p
                  className="font-medium"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.alertoverdue_popup,
                  }}
                >
                  This book is overdue!
                </p>
                <p
                  className="mt-1"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.alertoverduesub_popup,
                  }}
                >
                  Overdue by 11 days. Current Fine: ₹55 (₹5 per day)
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-8 text-xs">
            <div className="mt-1">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                ISS-082
              </p>
            </div>
            <div>
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue Date
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                2023-12-28
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                ISBN
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                978-1491904244
              </p>
            </div>
            <div>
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
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Category
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {" "}
                Programming
              </p>
            </div>
            <div>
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
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                B-15
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue Type
              </p>
              <p
                className="mt-1  w-10 h-5 text-center"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.locationtaghome,
                  background: BACKGROUND.bg_home1,
                }}
              >
                Home
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Fine Amount
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.requestbutton,
                  color: COLORS.red,
                }}
              >
                ₹55
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Status
              </p>
              <p className="mt-1 text-red-600">Overdue</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div
              className="border border-[#E7000B]
 rounded-md p-3 text-xs bg-white"
            >
              <div
                className="flex items-center gap-2 "
                style={{
                  ...FONTS.Know_js,
                }}
              >
                <img src={warningicon} className="w-4 h-4" alt="" />
                Lost
              </div>
              <p
                className=" mt-2"
                style={{
                  ...FONTS.overdue_sub3,
                }}
              >
                Book has been lost or reported as theft
              </p>
            </div>
            <div
              className="border border-[#F0B100]
                             rounded-md p-3 text-xs  shadow-[inset_0px_0px_14px_0px_#F0B100]
                        bg-white"
            >
              <div
                className="flex items-center gap-2 "
                style={{
                  ...FONTS.Know_js,
                }}
              >
                <img src={damage} className="w-4 h-4" alt="" />
                DAMAGED
              </div>
              <p
                className=" mt-2"
                style={{
                  ...FONTS.overdue_sub3,
                }}
              >
                Book requires maintenance or repair
              </p>
            </div>
          </div>

          <div className="mt-3">
            <h3
              className=" mb-2"
              style={{
                ...FONTS.pop_lasthead,
              }}
            >
              Damage Details
            </h3>

            <div className="bg-gray-100 rounded-md p-3 text-xs">
              <p
                className="flex justify-between"
                style={{
                  ...FONTS.section_column1,
                }}
              >
                <span>Lost Amount (₹) :</span>
                <span>₹200</span>
              </p>
              <p className="flex justify-between mt-1">
                <span>Fine Amount (₹) :</span>
                <span>₹100</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 px-6 py-4 bg-white shrink-0">
          <button
            onClick={onClose}
            className="px-9 py-2 rounded-md border border-[#99A1AF]"
            style={{ ...FONTS.close, color: COLORS.close }}
          >
            Close
          </button>

          <button
            onClick={onProcess}
            className="px-8 py-2 text-xs rounded-md"
            style={{
              ...FONTS.requestbutton,
              color: COLORS.white,
              background: BACKGROUND.bg_proceed_yellow,
            }}
          >
            Processed
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPopup;
