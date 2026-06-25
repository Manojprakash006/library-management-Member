import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import send from "../../../assets/send.png";
import close from "../../../assets/close.png";
import alerticon1 from "../../../assets/alerticon1.png";
import type { BookInfo } from "../../../DataTypes/type";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { fetchBookRequestThunk } from "../../../features/browseBooks/thunks/bookRequestThunk";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

interface Props {
  book: BookInfo;
  onClose: () => void;
  onSubmit: () => void;
}

const RequestPopup = ({book, onClose, onSubmit }: Props) => {
  console.log("log from history :", book.bookId);

  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.bookRequest.loading);

  const [requestType, setRequestType] = useState("");

  useEffect(() => {
    if (book.bookId.bookType === "Reference Book") {
      setRequestType("Reading Inside Library");
    } else {
      setRequestType("");
    }
  }, [book.bookId.bookType]);


  const handleSubmit = async () => {
    if (!requestType) {
      toast.error("Please select request type");
      return;
    }

     if (
      book.bookId.bookType === "Reference Book" &&
      requestType === "TAKE_HOME"
    ) {
      toast.error(
        "Reference books cannot be issued for taking home."
      );
      return;
    }

    try {
      const token = localStorage.getItem("authToken");

      if (!token) {
        toast.error("User not authenticated");
        return;
      }

      const decoded: any = jwtDecode(token);
      const memberId = decoded.userId;

      if (!book.bookId) {
        toast.error("Book information is missing");
        return;
      }

      const payload = {
        bookId: book.bookId._id,
        memberId,
        requestType,
      };

      const resultAction = await dispatch(fetchBookRequestThunk(payload));

      if (fetchBookRequestThunk.fulfilled.match(resultAction)) {
        toast.success("Book requested successfully");
        onSubmit();

      } else {
        const errorMessage =
          resultAction.payload || "Something went wrong";

        if (errorMessage.includes("already borrowed")) {
          toast.error("Already borrowed this book");
        } else if (errorMessage.includes("already requested")) {
          toast.error("Already requested this book");
        } else {
          toast.error(errorMessage);
        }
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white w-full max-w-175 rounded-xl shadow-xl mx-4 max-h-[90vh] flex flex-col">
        <div
          className="px-4 sm:px-5 md:px-6 py-3 sm:py-4 flex justify-between items-center"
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

        <div className="p-5 sm:p-6 space-y-5 sm:space-y-6 overflow-y-auto flex-1">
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
            <div className="flex flex-col sm:flex-row justify-between border-b-[1.17px] border-b-[#F3F4F6] pb-2 gap-1 sm:gap-2">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Book Title:
              </span>
              <span
                className="font-medium text-gray-800 break-words sm:text-right max-w-full sm:max-w-[60%]"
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
                Rack Number:
              </span>
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.rackNumber}
              </span>
            </div>

            <div className="px- py-4">
              <label
                className="block  mb-1 cursor-pointer "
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
                className="w-full rounded-lg bg-white shadow-[inset_0px_0px_4px_rgba(0,0,0,0.25)] px-3 py-2 text-sm sm:text-base outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="" disabled>
                  Select request type
                </option>
                <option 
                  value="TAKE_HOME"
                  disabled={book.bookId.bookType === "Reference Book"}>Taking Home
                </option>
                <option value="Reading Inside Library">
                  Reading Inside Library
                </option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4">
            <button
              onClick={onClose}
              className="flex-1  hover:bg-gray-300  py-2.5 rounded-md transition-colors cursor-pointer"
              style={{
                ...FONTS.overdue_sub3_pop,
                background: BACKGROUND.bg_dark_gray,
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled ={loading}
              className="flex-1   text-white py-2.5 rounded-md transition-colors cursor-pointer"
              style={{
                ...FONTS.overdue_sub3_pop,
                background: BACKGROUND.bg_purple,
              }}
            >
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestPopup;
