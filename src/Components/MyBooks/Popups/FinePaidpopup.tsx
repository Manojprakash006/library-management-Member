import successIcon from "../../../assets/tick.png";
import close from "../../../assets/close.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  onClose: () => void;
};

export default function FinePaidPopup({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg mx-auto">
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ background: BACKGROUND.bg_lightblue }}
        >
          <h2
            style={{
              ...FONTS.page_heading,
              color: COLORS.black1,
            }}
          >
            Payment Confirmed
          </h2>

          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <img src={close} className="w-4 h-4" alt="close" />
          </button>
        </div>

        <div className="p-4 text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <img src={successIcon} className="w-8 h-8" alt="success" />
            </div>
          </div>

          <h3
            style={{
              ...FONTS.page_subheading,
              color: COLORS.black1,
            }}
          >
            Fine Paid Successfully
          </h3>

          <p
            style={{
              ...FONTS.sub_head,
              color: COLORS.sub_head,
            }}
          >
            Your overdue fine of ₹55 has been cleared. Thank you for completing
            the payment.
          </p>

          <button
            onClick={onClose}
            className="w-full mt-4 rounded-lg py-2"
            style={{
              ...FONTS.requestbutton,
              background: BACKGROUND.bg_green,
              color: COLORS.white,
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
