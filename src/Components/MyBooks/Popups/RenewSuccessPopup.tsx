import success from "../../../assets/success.png";
import close from "../../../assets/close.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  book: any;
  onClose: () => void;
};

export default function RenewSuccessPopup({ onClose, book }: Props) {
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
            <img src={success} alt="success" className="w-6 h-6" />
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
            <img src={success} alt="success" className="w-5 h-5 mt-1" />
            <p>
              Book <span className="font-semibold">{book?.bookId.title}</span> has
              been renewed successfully! New due date: 2024-02-19
            </p>
          </div>
        </div>

        <div className="p-5 pt-0">
          <button
            onClick={onClose}
            className="w-full  hover:bg-green-700  py-2.5 rounded-lg text-sm font-medium transition-colors"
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
}
