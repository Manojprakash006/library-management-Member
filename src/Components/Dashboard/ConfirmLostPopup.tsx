import React from "react";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import close from "../../assets/close.png";

interface Props {
  onClose: () => void;
}

const ConfirmLostPopup: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="bg-white w-full max-w-2xl rounded-lg flex flex-col max-h-[90vh]">
      <div className="overflow-y-auto px-6 py-3 space-y-6 text-sm">
       
        <div className="flex items-center justify-between px-5 py-3 bg-[#EDF0F5] shrink-0">
          <h2
            style={{
              ...FONTS.page_heading,
              color: COLORS.black,
              background: BACKGROUND.bg_white,
            }}
          >
            Confirm Not Returned Status
          </h2>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-6 text-sm">
          <div>
            <h3
              className="font-semibold text-gray-800 mb-3"
              style={{
                ...FONTS.page_heading2,
                color: COLORS.black,
              }}
            >
              Book Details
            </h3>
            <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
              <div>
                <p
                  className="text-gray-400"
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Issue ID
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black1,
                  }}
                >
                  ISS-082
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Issue Date
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  ISBN
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  Due Date
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  Category
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black1,
                  }}
                >
                  Programming
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Overdue by
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  Rack Location
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  Issue Type
                </p>
                <span
                  className=" px-2 py-0.5 rounded-full text-xs inline-block w-fit"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.blue,
                    background: BACKGROUND.bg_home,
                  }}
                >
                  Home
                </span>
              </div>
            </div>
          </div>
          <div>
            <h3
              className=" mb-3"
              style={{
                ...FONTS.page_heading2,
                color: COLORS.black,
              }}
            >
              Member Information
            </h3>
            <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Member ID
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  2026001
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Name
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  Arun Kumar
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Email
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  arun@gmail.com
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Phone
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  +91-9876543210
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Member Since
                </p>
                <p
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.black,
                  }}
                >
                  15 Jun 2026
                </p>
              </div>
            </div>
          </div>
          <div>
            <h3
              className=" mb-3"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray3,
              }}
            >
              Damage Book Bill Details
            </h3>
            <div className="bg-[#EDF0F5] p-4 text-xs space-y-3  rounded-lg">
              <div className="flex justify-between px-3 py-3   border-b border-b-[#90A1B9]">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  Reason
                </span>
                <span
                  className=" "
                  style={{
                    ...FONTS.pop_lasthead,
                    color: COLORS.black1,
                  }}
                >
                  Damaged
                </span>
              </div>
              <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  Book Amount :
                </span>
                <span
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.red,
                  }}
                >
                  ₹500
                </span>
              </div>
              <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  Fine Amount :
                </span>
                <span
                  className="text-red-600"
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.red,
                  }}
                >
                  ₹40
                </span>
              </div>
              <div
                className="flex justify-between px-3 py-3 border-b border-b-[#90A1B9]"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.gray3,
                }}
              >
                <span>Total Amount :</span>
                <span
                  className="text-red-600"
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.red,
                  }}
                >
                  ₹540
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-y-auto px-6 py-5 space-y-6 text-sm">
          <h3
            style={{
              ...FONTS.page_heading2,
              color: COLORS.black,
            }}
          >
            Book Details
          </h3>

          <div className="bg-gray-100 rounded-lg p-4 text-xs">
            <p>ISS-082</p>
            <p>Programming</p>
          </div>
        </div>

        <div className="flex justify-between px-6 py-4 bg-white border shrink-0">
          <button
            onClick={onClose}
            className="px-8 py-2 text-xs rounded-md bg-gray-100"
            style={{
              ...FONTS.close,
              color: COLORS.close,
            }}
          >
            Back
          </button>

          <button
            className="px-6 py-2 text-xs rounded-md"
            style={{
              ...FONTS.requestbutton,
              color: COLORS.white,
              background: BACKGROUND.bg_proceed_yellow,
            }}
          >
            Confirm & Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmLostPopup;
