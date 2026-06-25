import bookcard from "../../../assets/bookcard.png";
import close from "../../../assets/close.png";
import alerticon2 from "../../../assets/alerticon2.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  book: any;
  onClose: () => void;
  onConfirm: () => void;
};

export default function RenewPopup({ onClose, onConfirm, book }: Props) {

  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getNewDueDate = (date?: string) => {
    if (!date) return "N/A";

    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + 7);

    return newDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <div
        className="w-full max-w-xl  rounded-xl shadow-lg overflow-hidden mx-auto"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div
          className="flex items-center justify-between  px-5 py-4"
          style={{
            background: BACKGROUND.bg_renew,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8  rounded-full flex items-center justify-center"
              style={{
                background: BACKGROUND.bg_blue,
              }}
            >
              <img src={bookcard} alt="book" className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800">Renew Book</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div
            className="flex gap-3 border border-[#E3CF07] shadow-[inset_0px_0px_4px_0px_#E3CF07] rounded-lg p-4"
            style={{
              background: BACKGROUND.bg_lightyellow,
            }}
          >
            <img src={alerticon2} alt="info" className="w-5 h-5 mt-1" />
            <div
              style={{
                color: COLORS.light_yellow,
              }}
            >
              <p
                className="font-semibold"
                style={{
                  ...FONTS.section_column2,
                }}
              >
                Renewal Information
              </p>
              <p
                className="font-semibold"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.light_yellow1,
                }}
              >
                Renew request will be sent for admin approval.
                Default renewal period is 7 days .
                RenewCount : {book.renewCount}/2
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div
              className="flex justify-between   border-b border-[#ACACB280]
                  px-4 py-2.5"
            >
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.information_subhead,
                }}
              >
                Book Title:
              </span>
              <span
                className="font-medium text-gray-800"
                style={{
                  ...FONTS.section_column3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.title}
              </span>
            </div>
            <div className="flex justify-between  border-b border-[#ACACB280] px-4 py-2.5">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.information_subhead,
                }}
              >
                Author:
              </span>
              <span
                className="text-gray-800"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.author}
              </span>
            </div>
            <div className="flex justify-between  border-b border-[#ACACB280] px-4 py-2.5">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.information_subhead,
                }}
              >
                Current Due Date:
              </span>
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {formatDate(book.dueDate)}
              </span>
            </div>
            <div className="flex justify-between  border-b border-[#ACACB280] px-4 py-2.5">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.information_subhead,
                }}
              >
                New Due Date:
              </span>
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.green,
                }}
              >
                {getNewDueDate(book?.dueDate)}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-[#ACACB280] px-4 py-2.5">
              <span
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.information_subhead,
                }}
              >
                Issue Type:
              </span>
              <span
                className="px-3 py-1  rounded-full "
                style={{
                  ...FONTS.Request,
                  color: COLORS.locationtaghome,
                  background: BACKGROUND.bg_home,
                }}
              >
                {book?.issueType}
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 p-5 pt-0">
          <button
            onClick={onClose}
            className="w-1/2 border border-[#99A1AF] hover:bg-gray-50 cursor-pointer rounded-lg py-2.5 text-sm font-medium  transition-colors"
            style={{
              ...FONTS.section_column2,
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="w-1/2 bg-blue-600 hover:bg-blue-700 cursor-pointer text-white rounded-lg py-2.5 text-sm font-medium transition-colors"
            style={{
              ...FONTS.Request,
              background: BACKGROUND.bg_blue,
            }}
          >
            Submit Renew Request
          </button>
        </div>
      </div>
    </div>
  );
}
