import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import tick from "../../../assets/tick.png";
import close from "../../../assets/close.png";

interface Props {
  onClose: () => void;
}

const SuccessPopup = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-lg bg-white rounded-xl overflow-hidden">
        <div
          className="flex justify-between px-5 py-4"
          style={{ background: BACKGROUND.bg_success }}
        >
          <div className="flex items-center gap-2">
            <img src={tick} className="w-5 h-5" />
            <h2 style={{ ...FONTS.page_heading }}>Success!</h2>
          </div>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <button
            onClick={onClose}
            className="w-full py-2.5 text-white rounded-lg"
            style={{ background: BACKGROUND.bg_green }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessPopup;
