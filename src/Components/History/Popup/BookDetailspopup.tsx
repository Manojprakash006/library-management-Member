import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import star from "../../../assets/star.png";
import historygreen from "../../../assets/historygreen.png";
import close from "../../../assets/close.png";

interface Props {
  onClose: () => void;
}

const BookDetailsPopup = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-xl flex flex-col max-h-[90vh]">
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ background: BACKGROUND.bg_renew1 }}
        >
          <div className="flex items-center gap-3">
            <img src={historygreen} className="w-6 h-6" />
            <h2 style={{ ...FONTS.page_heading, color: COLORS.black1 }}>
              Book Details
            </h2>
          </div>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto flex-1">
          <h3 style={{ ...FONTS.overdue, color: COLORS.black1 }}>
            Working Effectively with Legacy Code
          </h3>

          <div className="flex items-center gap-1 mt-3">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={star} className="w-4 h-4" />
            ))}
            <span className="text-xs ml-2">(4/5)</span>
          </div>
        </div>

        <div className="flex gap-3 px-5 py-4">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-lg"
            style={{ background: BACKGROUND.bg_dark_gray }}
          >
            Close
          </button>

          <button
            className="flex-1 text-white py-2.5 rounded-lg"
            style={{ background: BACKGROUND.bg_blue }}
          >
            Borrow Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPopup;
