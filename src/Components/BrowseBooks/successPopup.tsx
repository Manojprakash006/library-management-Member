import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import close from "../../assets/close.png";
import whitetick from "../../assets/whitetick.png";

interface Props {
  requestedBook: string | null;
  onClose: () => void;
}

const SuccessPopup = ({ requestedBook, onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-[95%] max-w-md rounded-xl bg-white shadow-lg overflow-hidden">
        <div
          className="flex items-center justify-between  px-4 py-3"
          style={{
            background: BACKGROUND.bg_success,
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex h-6 w-6 items-center justify-center rounded-full "
              style={{
                background: BACKGROUND.bg_green,
              }}
            >
              <img src={whitetick} alt="success" className="w-3 h-3" />
            </div>

            <p
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Success!
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-5">
          <div
            className="rounded-lg border border-[#00C950]   box-shadow: 0px 0px 4px 0px #00C950 inset;
  p-3 "
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.green,
              background: BACKGROUND.bg_lightgreen,
            }}
          >
            Book request submitted successfully! You will be notified when
            <span className="font-semibold"> "{requestedBook}"</span> is ready
            for pickup.
          </div>
        </div>

        <div className="px-4 pb-4">
          <button
            onClick={onClose}
            className="w-full rounded-lg  py-2  font-medium hover:bg-green-700"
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
