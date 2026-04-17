import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import tick from "../../../assets/tick.png";
import close from "../../../assets/close.png";

interface Props {
  onClose: () => void;
  book: any;
}

const SuccessPopup = ({ onClose, book }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div
          className="flex items-center justify-between  px-5 py-4"
          style={{
            background: BACKGROUND.bg_success,
          }}
        >
          <div className="flex items-center gap-3">
            <img src={tick} className="w-5 h-5" alt="tick" />
            <h2
              className=""
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Success!
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-green-200 rounded-full"
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <div
            className="flex items-start gap-3  border-[#00C950]  rounded-lg p-4 text-sm "
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.green,
              background: BACKGROUND.bg_lightgreen,
            }}
          >
            <img src={tick} className="w-4 h-4 mt-1 shrink-0" alt="tick" />
            <p>
              Book Request Submitted Successfully! You Will BE NOtified When{" "}
              <span className="font-semibold">
                "{book?.bookId?.title}"{" "}
              </span>{" "}
              is Ready to Pickup
            </p>
          </div>
        </div>

        <div className="p-5 pt-0">
          <button
            onClick={onClose}
            className="w-full  hover:bg-green-700 cursor-pointer py-2.5 rounded-lg text-sm font-medium transition-colors"
            style={{
              background: BACKGROUND.bg_green,
              color: COLORS.white,
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPopup;
