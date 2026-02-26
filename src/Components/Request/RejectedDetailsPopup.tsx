import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import clockwhite from "../../assets/clock white.png";
import close from "../../assets/close.png";

interface Props {
  onClose: () => void;
}

const RejectedDetailsPopup = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div className="flex items-center justify-between bg-yellow-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F54900] rounded-full flex items-center justify-center shrink-0">
              <img src={clockwhite} alt="icon" className="w-4 h-4" />
            </div>
            <h2
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Request Details
            </h2>
          </div>

          <button onClick={onClose} className="text-gray-500 ">
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3
              className=" wrap-break-words"
              style={{
                ...FONTS.page_subheading,
                color: COLORS.black1,
              }}
            >
              Refactoring
            </h3>
            <p
              style={{
                ...FONTS.overdue_sub1,
                color: COLORS.sub_head,
              }}
            >
              by Martin Fowler
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 text-sm">
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Request ID
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                REQ-138
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Request Date
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                2024-01-20
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                ISBN
              </p>
              <p
                className=" wrap-break-words"
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                978-0134757599
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Status
              </p>
              <span
                className="px-3 py-1 text-xs rounded-lg   inline-block"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.brown,
                  background: BACKGROUND.bg_litepink1,
                }}
              >
                Rejected
              </span>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Category
              </p>
              <p
                className=" wrap-break-words"
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                Software Engineering
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Priority
              </p>
              <span
                className="px-3 py-1  rounded-lg inline-block"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.blue,
                  background: BACKGROUND.bg_home,
                }}
              >
                Normal
              </span>
            </div>
          </div>

          <div
            className=" border border-red-300 rounded-lg p-4"
            style={{
              background: BACKGROUND.bg_litepink1,
            }}
          >
            <p
              className=" mb-1"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.brown,
              }}
            >
              Rejection Reason
            </p>
            <p
              className="text-sm  wrap-break-words"
              style={{
                
                color: COLORS.red,
              }}
            >
              Book already issued to you
            </p>
          </div>
        </div>

        <div className="p-5 pt-0">
          <button
            onClick={onClose}
            className="w-full   py-2 rounded-lg "
            style={{
              background: BACKGROUND.bg_dark_gray,
              color: COLORS.black2,
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default RejectedDetailsPopup;
