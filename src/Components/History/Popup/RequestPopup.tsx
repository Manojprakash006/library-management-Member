import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import send from "../../../assets/send.png";
import close from "../../../assets/close.png";

interface Props {
  onClose: () => void;
  onSubmit: () => void;
}

const RequestPopup = ({ onClose, onSubmit }: Props) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl overflow-hidden">
        <div
          className="px-6 py-4 flex justify-between items-center"
          style={{ background: BACKGROUND.bg_his_pop1 }}
        >
          <div className="flex items-center gap-3">
            <img src={send} className="w-5 h-5" />
            <h2 style={{ ...FONTS.sub_head, color: COLORS.black1 }}>
              Request Book
            </h2>
          </div>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <button
            onClick={onSubmit}
            className="w-full text-white py-2.5 rounded-md"
            style={{ background: BACKGROUND.bg_purple }}
          >
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestPopup;
