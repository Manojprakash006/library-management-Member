import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import clockwhite from "../../assets/clock white.png";
import close from "../../assets/close.png";

interface Props {
  onClose: () => void;
}

const RequestDetailsPopup = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div
          className="flex items-center justify-between  px-5 py-4"
          style={{
            background: BACKGROUND.bg_yellow_request1,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#F54900] rounded-full flex items-center justify-center shrink-0">
              <img src={clockwhite} alt="icon" className="w-4 h-4" />
            </div>
            <h2
              className="text-lg font-semibold text-gray-800"
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Request Details
            </h2>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 "
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <h3
              className="text-lg font-semibold text-gray-800 wrap-break-words"
              style={{
                ...FONTS.page_subheading,
                color: COLORS.black1,
              }}
            >
              Clean Code
            </h3>
            <p
              style={{
                ...FONTS.overdue_sub1,
                color: COLORS.sub_head,
              }}
            >
              by Robert C. Martin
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
                REQ-142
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
                2024-01-26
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
                className="wrap-break-words"
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                978-0132350884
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
                className="px-3 py-1  rounded-full inline-block"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.green,
                  background: BACKGROUND.bg_lightgreen1,
                }}
              >
                Approved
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
                className="px-3 py-1  rounded-full  inline-block"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.brown,
                  background: BACKGROUND.bg_litepink3,
                }}
              >
                High
              </span>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                B-03
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Approved Date
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.green,
                }}
              >
                2024-01-27
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 pt-0">
          <button
            onClick={onClose}
            className="w-full  py-2 rounded-lg hover:bg-gray-300 transition"
            style={{
              ...FONTS.overdue_sub3_pop,
              background: BACKGROUND.bg_gray,
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestDetailsPopup;
