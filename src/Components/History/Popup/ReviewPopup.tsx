import { FONTS,  BACKGROUND } from "../../../UiConstants";
import close from "../../../assets/close.png";

interface Props {
  onClose: () => void;
  onEdit: () => void;
}

const ReviewPopup = ({ onClose, onEdit }: Props) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl overflow-hidden">
        <div
          className="px-6 py-4 flex justify-between items-center"
          style={{ background: BACKGROUND.bg_his_pop2 }}
        >
          <h2 style={{ ...FONTS.sub_head }}>Your Review</h2>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-md"
            style={{ background: BACKGROUND.bg_dark_gray }}
          >
            Close
          </button>

          <button
            onClick={onEdit}
            className="flex-1 text-white py-2.5 rounded-md"
            style={{ background: BACKGROUND.bg_his_pop4 }}
          >
            Edit Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewPopup;
