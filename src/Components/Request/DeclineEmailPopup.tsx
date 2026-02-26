import { FONTS, COLORS, BACKGROUND, } from "../../UiConstants";
import close from "../../assets/close.png";
import warningicon from "../../assets/warningicon.png";
import python from "../../assets/python.png";

interface Props {
  onClose: () => void;
}

const DeclineEmailPopup = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 gap-2">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Email Preview
            </h2>
            <p
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.gray3,
              }}
            >
              Live preview of Decline email
            </p>
          </div>

          <button onClick={onClose} className="text-gray-500 ">
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-red-600 text-white text-center py-4 max-w-xl mx-auto mt-2 rounded-lg px-4">
          <div className="flex flex-col items-center gap-1">
            <img src={warningicon} alt="icon" className="w-8 h-8" />
            <h3
              style={{
                ...FONTS.email_approved,
              }}
            >
              Book Declined!
            </h3>
            <p
              className="text-sm"
              style={{
                ...FONTS.overdue_sub6,
              }}
            >
              Your rental has been declined
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <p
            style={{
              ...FONTS.requestbutton,
            }}
          >
            Hi Arun Kumar ,
          </p>
          <p
            className="  wrap-break-words"
            style={{
              ...FONTS.overdue_sub6,
              color: COLORS.sub_head,
            }}
          >
            Apologies! Your book rental request has been{" "}
            <span
              className=" font-semibold"
              style={{
                ...FONTS.overdue_sub6,
                color: COLORS.red,
              }}
            >
              Declined
            </span>{" "}
            due to insufficient stock. New books will be arriving next Monday.
          </p>

          <div className="bg-gray-100 rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-20 h-24 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
              <img
                src={python}
                alt="book"
                className="w-14 h-20 object-contain"
              />
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <h4 className="font-semibold wrap-break-words">
                  The Pragmatic Programmer
                </h4>
                <span
                  className="px-3 py-1 text-xs rounded-full  flex items-center gap-1 whitespace-nowrap"
                  style={{
                    ...FONTS.overdue_sub6,
                    color: COLORS.red,
                    background: BACKGROUND.bg_red1,
                  }}
                >
                  <img src={warningicon} className="w-3 h-3" />
                  Declined
                </span>
              </div>
              <p
                className="text-sm text-gray-500 mt-1"
                style={{
                  ...FONTS.overdue_sub6,
                  color: COLORS.sub_head,
                }}
              >
                by Steve McConnell
              </p>
              <p
                className="text-xs text-gray-400 mt-1"
                style={{
                  ...FONTS.overdue_sub6,
                  color: COLORS.sub_head,
                }}
              >
                Total No of Pages : 205
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeclineEmailPopup;
