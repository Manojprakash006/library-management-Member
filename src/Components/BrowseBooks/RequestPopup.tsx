import type { Book } from "../../DataTypes/type";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import close from "../../assets/close.png";
import alerticon1 from "../../assets/alerticon1.png";
import send from "../../assets/send.png";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect, useState } from "react";
import { fetchBookRequestThunk } from "../../features/browseBooks/thunks/bookRequestThunk";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

interface Props {
  book: Book;
  onClose: () => void;
  onSubmit: () => void;
}

const RequestPopup = ({ book, onClose, onSubmit }: Props) => {

  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => 
    state.bookRequest.loading);

  const [requestType, setRequestType] = useState("");

  useEffect(() => {
  if (book.bookType === "Reference Book") {
    setRequestType("READING_INSIDE_LIBRARY");
  } else {
    setRequestType("");
  }
}, [book.bookType]);

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("authToken");

      if (!token) {

        return;
      }

      const decoded: any = jwtDecode(token);
      const memberId = decoded.userId;

      const payload = {
        bookId: book._id,
        memberId: memberId,
        requestType: requestType,
      };

      const resultAction = await dispatch(fetchBookRequestThunk(payload));

      if (fetchBookRequestThunk.fulfilled.match(resultAction)) {
        onSubmit();
        toast.success("Book Requested successfully");

        if (
          book.bookType === "Reference Book" &&
          requestType === "Taking Home"
        ) {
          toast.error(
            "Reference books cannot be issued for taking home."
          );
          return;
        }
      } else {
        const errorMessage =
          resultAction.payload || "Something went wrong";

        console.error("Request failed :", errorMessage);

        if (
          errorMessage.includes("already borrowed")
        ) {
          toast.error(
            "You have already borrowed this book. Please return it before requesting again."
          );
        } else if (
          errorMessage.includes("already requested")
        ) {
          toast.error(
            "You already requested this book. Your request is still pending."
          );
        }
        else if (
          errorMessage.includes("already approved")
        ) {
          toast.error(
            "Book request already approved. Please visit the library to collect the book."
          );
        } else {
          toast.error(errorMessage);
        }
      }
    } catch (error) {
      console.error("Error :", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="w-[95%] max-w-lg rounded-xl 
            
            shadow-lg overflow-hidden"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div
          className="flex items-center justify-between  px-5 py-3 "
          style={{
            background: BACKGROUND.browse_books,
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full "
              style={{
                background: BACKGROUND.bg_purple,
              }}
            >
              <img src={send} alt="request" className="h-4 w-4" />
            </div>
            <h2
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Request Book
            </h2>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div
          className="m-4 flex gap-3 rounded-lg   shadow-[inset_0px_0px_4px_0px_#72B0FE66]
  p-3 text-sm "
          style={{
            background: BACKGROUND.bg_lightblue3,
          }}
        >
          <div className="mt-1">
            <img src={alerticon1} alt="info" className="h-5 w-5" />
          </div>
          <div>
            <p
              className="font-medium mb-1"
              style={{
                ...FONTS.section_column2,
                color: COLORS.blue_text,
              }}
            >
              Request Information
            </p>
            <p
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.blue_text,
              }}
            >
              Your request will be reviewed by the library staff. You'll be
              notified via email once approved.
            </p>
          </div>
        </div>

        <div className="px-4 text-sm space-y-2">
          <div
            className="flex justify-between gap-x-4 border-b border-[#ACACB280]
  py-2 px-4  "
          >
            <span
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              Book Title:
            </span>
            <span
              className="font-medium"
              style={{
                ...FONTS.section_column3,
                color: COLORS.black1,
              }}
            >
              {book.title}
            </span>
          </div>
          <div
            className="flex justify-between gap-x-4 border-b border-[#ACACB280]
 py-2 px-4"
          >
            <span
              style={{
                ...FONTS.section_column2,
                color: COLORS.gray,
              }}
            >
              Author:
            </span>
            <span>{book.author.replace("by ", "")}</span>
          </div>
          <div
            className="flex justify-between gap-x-4 border-b border-[#ACACB280]
 py-2 px-4"
          >
            <span
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              Category:
            </span>
            <span>{book.category}</span>
          </div>
          <div
            className="flex justify-between gap-x-4 border-b border-[#ACACB280]
 py-2 px-4"
          >
            <span
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              Availability:
            </span>
            <span
              style={{
                ...FONTS.section_column2,
                color: COLORS.green,
              }}
            >
              {book.available} of {book.quantity} available
            </span>
          </div>
          <div
            className="flex justify-between gap-x-4 border-b border-[#ACACB280]
              py-2 px-4"
          >
            <span
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              Rack Number:
            </span>
            <span
              style={{
                ...FONTS.section_column3,
                color: COLORS.black1,
              }}
            >
              {book.rackNumber}
            </span>
          </div>
        </div>

        {book.bookType === "Reference Book" ? (
          <div className="px-5 py-4">
            <label
              className="block mb-1"
              style={{
                ...FONTS.section_column2,
                color: COLORS.sub_head,
              }}
            >
              Request Type
            </label>

            <div className="w-full rounded-lg bg-gray-100 px-3 py-2">
              Reading Inside Library
            </div>
          </div>
            ) : (
              <div className="px-5 py-4">
                <label
                  className="block mb-1"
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
                  className="w-full rounded-lg cursor-pointer bg-white shadow-[inset_0px_0px_4px_rgba(0,0,0,0.25)] px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="" disabled>
                    Select request type
                  </option>

                  <option value="TAKE_HOME">
                    Taking Home
                  </option>

                  <option value="READING_INSIDE_LIBRARY">
                    Reading Inside Library
                  </option>
                </select>
              </div>
            )}

        <div className="flex gap-3 px-5 pb-5">
          <button
            onClick={onClose}
            className="w-1/2 rounded-lg border border-[#99A1AF] py-2 cursor-pointer"
            style={{
              ...FONTS.section_column2,
            }}
          >
            Cancel
          </button>
          <button
            disabled={loading}
            onClick={handleSubmit}
            className="w-1/2 rounded-lg bg-purple-600 py-2 text-white hover:bg-purple-700 cursor-pointer"
            style={{
              ...FONTS.Request,
              color: COLORS.white,
              background: BACKGROUND.bg_purple,
            }}
          >
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestPopup;
