import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import success from "../../assets/success.png";
import close from "../../assets/close.png";

interface Props {
  onClose: () => void;
  request: any;
}

const CancelSuccessPopup = ({ onClose, request }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ background: BACKGROUND.bg_success }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{ background: BACKGROUND.bg_green }}
            >
              <img src={success} alt="success" className="w-4 h-4" />
            </div>

            <h2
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
            className="hover:opacity-70"
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <div
            className="flex gap-3 rounded-lg p-4 text-sm"
            style={{
              background: BACKGROUND.bg_lightgreen,
              color: COLORS.green,
              ...FONTS.overdue_sub3,
            }}
          >
            <img
              src={success}
              alt="success"
              className="w-5 h-5 mt-1 shrink-0"
            />

            <p className="wrap-break-words">
              Request{" "}<span className="font-semibold">{request?.requestId }</span> for
              <span className="font-semibold">
                {" "}
                {request?.bookId?.title}
              </span>{" "}
              has been cancelled successfully.
            </p>
          </div>
        </div>

        <div className="p-5 pt-0">
          <button
            onClick={onClose}
            className="w-full py-2 rounded-lg "
            style={{
              background: BACKGROUND.bg_green,
              color: COLORS.white,
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelSuccessPopup;
