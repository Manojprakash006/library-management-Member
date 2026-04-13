import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import send from "../../../assets/send.png";
import close from "../../../assets/close.png";
import alerticon1 from "../../../assets/alerticon1.png";
import type { BookInfo } from "../../../DataTypes/type";
import { useState } from "react";
interface Props {
  book: BookInfo;
  onClose: () => void;
  onSubmit: () => void;
}

const RequestPopup = ({book, onClose, onSubmit }: Props) => {

  const [requestType, setRequestType] = useState("");
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-175 rounded-xl shadow-xl overflow-hidden mx-4">
        <div
          className=" px-5 sm:px-6 py-4 flex justify-between items-center"
          style={{
            background: BACKGROUND.bg_his_pop1,
          }}
        >
          <div className="flex  items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#9810FA] flex items-center justify-center">
              <img src={send} className="w-5 h-5 sm:w-6 sm:h-6" alt="send" />
            </div>

            <h2
              className=" font-semibold text-base sm:text-lg"
              style={{
                ...FONTS.sub_head,
                color: COLORS.black1,
              }}
            >
              Request Book
            </h2>
          </div>

          <button
            onClick={onClose}
            style={{
              color: COLORS.gray,
            }}
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 sm:space-y-6">
          <div
            className=" border-t-[1.17px] border-t-[#BEDBFF] rounded-lg p-3 sm:p-4"
            style={{
              background: BACKGROUND.bg_lightblue3,
            }}
          >
            <div className="flex items-start gap-3">
              <img
                src={alerticon1}
                className="w-5 h-5 mt-0.5 shrink-0"
                alt="alert"
              />
              <div>
                <p
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.blue_text,
                  }}
                >
                  Request Information
                </p>
                <p
                  className=" sm:text-sm  mt-1"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.text_blue1,
                  }}
                >
                  Your request will be reviewed by the library staff. You'll be
                  notified via email once approved.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4 text-sm">
            <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Book Title:
              </span>
              <span
                className="font-medium text-gray-800"
                style={{
                  ...FONTS.cardheading,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.title }
              </span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Author:
              </span>
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.author }
              </span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Category:
              </span>
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.category }
              </span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Availability:
              </span>
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.green,
                }}
              >
                {book?.bookId?.available || 0} of {book?.bookId?.quantity }{" "}
                available
              </span>
            </div>
            <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Rack Location:
              </span>
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.rackNumber}-{book?.bookId?.shelfNumber }
              </span>
            </div>

            {/* <div>
              <label
                className=" sm:text-sm"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Request Type
              </label>
              <input
                type="text"
                placeholder="Enter request type..."
                className="w-full mt-2 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div> */}

            <div className="px-5 py-4">
              <label
                className="block  mb-1 "
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sub_head,
                }}
              >
                Request Type
              </label>
              <select
                value={requestType}
                onChange={(e) => setRequestType(e.target.value)}
                className="w-full rounded-lg bg-white shadow-[inset_0px_0px_4px_rgba(0,0,0,0.25)] px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="" disabled>
                  Select request type
                </option>
                <option value="Taking Home">Taking Home</option>
                <option value="Reading Inside Library">
                  Reading Inside Library
                </option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
            <button
              onClick={onClose}
              className="flex-1  hover:bg-gray-300  py-2.5 rounded-md transition-colors"
              style={{
                ...FONTS.overdue_sub3_pop,
                background: BACKGROUND.bg_dark_gray,
              }}
            >
              Cancel
            </button>
            <button
              onClick={onSubmit}
              className="flex-1   text-white py-2.5 rounded-md transition-colors"
              style={{
                ...FONTS.overdue_sub3_pop,
                background: BACKGROUND.bg_purple,
              }}
            >
              Submit Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestPopup;
