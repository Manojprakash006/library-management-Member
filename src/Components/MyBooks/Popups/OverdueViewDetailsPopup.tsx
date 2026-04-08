import close from "../../../assets/close.png";
import warningicon from "../../../assets/warningicon.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  onClose: () => void;
};

export default function OverdueViewDetailsPopup({ onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-lg shadow-xl">
      
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ background: BACKGROUND.bookdetail_pop }}
        >
          <h2 style={{ ...FONTS.page_heading, color: COLORS.black1 }}>
            Overdue Book Details
          </h2>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

      
        <div className="p-6 space-y-4 text-sm">
          <h3 style={{ ...FONTS.section_head, color: COLORS.black1 }}>
            You Don't Know JSad
          </h3>

          <div className="flex items-start gap-3 border border-red-300 bg-red-50 rounded-md p-3">
            <img src={warningicon} className="w-4 h-4 mt-1" />
            <div>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.alertoverdue_popup,
                }}
              >
                This book is overdue by 11 days.
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.red,
                }}
              >
                Current Fine: ₹55
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue ID
              </p>
              <p>ISS-087</p>
            </div>
            <div>
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Due Date
              </p>
              <p style={{ color: COLORS.red }}>2024-02-02</p>
            </div>
          </div>
        </div>

     
        <div className="flex justify-end gap-3 px-6 py-4">
          <button onClick={onClose} className="px-6 py-2 border rounded-md">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
