import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";

interface Props {
  onCancel: () => void;
  onViewDetails: () => void;
  onViewRejected: () => void;
  onViewEmail: () => void;
  onViewDecline: () => void;
}

const RequestCardsSection = ({
  onCancel,
  onViewDetails,
  onViewRejected,
  onViewEmail,
  onViewDecline,
}: Props) => {
  return (
    <div className="space-y-4 pt-1 ">
      {/* card1  */}
      <div
        className=" rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4"
        style={{
          background: BACKGROUND.lite_gray,
        }}
      >
        <div className="w-full sm:w-auto">
          <div className="flex flex-wrap items-center gap-6">
            <h3
              className="wrap-break-word "
              style={{
                ...FONTS.section_head,
                color: COLORS.black1,
              }}
            >
              The Art of Computer Programming
            </h3>
            <span
              className="px-3 py-1 rounded-full  ml-4  whitespace-nowrap"
              style={{
                ...FONTS.section_column2,
                color: COLORS.light_yellow,
                background: BACKGROUND.bg_lightyellow2,
              }}
            >
              Pending
            </span>
            <span
              className="px-3 py-1 rounded-full  whitespace-nowrap"
              style={{
                ...FONTS.section_column2,
                color: COLORS.locationtaghome,
                background: BACKGROUND.bg_home,
              }}
            >
              Normal
            </span>
          </div>
          <p
            className="text-xs text-gray-500 mt-1"
            style={{
              ...FONTS.section_column2,
              color: COLORS.sub_head,
            }}
          >
            by Donald Knuth
          </p>
          <p
            className="mt-2 "
            style={{
              ...FONTS.section_column1,
              color: COLORS.gray,
            }}
          >
            Request ID:
            <span
              className="ml-4"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              REQ-145
            </span>
            <span className="ml-4">
              Date:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                2024-01-28
              </span>
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3 w-full sm:w-auto">
          <button
            onClick={onCancel}
            className="px-3 py-1.5  rounded-md  hover:bg-red-200 transition w-full sm:w-auto"
            style={{
              ...FONTS.section_column2,
              color: COLORS.cancel_request,
              background: BACKGROUND.bg_litepink3,
            }}
          >
            Cancel Request
          </button>

          <button
            onClick={onViewDetails}
            className="px-3 py-1.5  rounded-lg  shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
            style={{
              ...FONTS.section_column2,
              color: COLORS.black1,
            }}
          >
            View Details
          </button>
        </div>
      </div>

      {/* card2*/}
      <div
        className=" rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4"
        style={{
          background: BACKGROUND.lite_gray,
        }}
      >
        <div className="w-full sm:w-auto">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className=" wrap-break-words"
              style={{
                ...FONTS.section_head,
                color: COLORS.black1,
              }}
            >
              Clean Code
            </h3>
            <span
              className="px-3 py-1 ml-4 rounded-full  whitespace-nowrap"
              style={{
                ...FONTS.section_column2,
                color: COLORS.green,
                background: BACKGROUND.bg_lightgreen1,
              }}
            >
              Approved
            </span>
            <span
              className="px-3 py-1 rounded-full  whitespace-nowrap"
              style={{
                ...FONTS.section_column2,
                color: COLORS.red,
                background: BACKGROUND.bg_litepink4,
              }}
            >
              High
            </span>
          </div>
          <p
            className=" mt-1"
            style={{
              ...FONTS.section_column2,
              color: COLORS.sub_head,
            }}
          >
            by Robert C. Martin
          </p>
          <p
            className="mt-2 "
            style={{
              ...FONTS.section_column1,
              color: COLORS.gray,
            }}
          >
            Request ID:
            <span
              className="ml-4"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              REQ-145
            </span>
            <span className="ml-4">
              Date:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                2024-01-28
              </span>
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3 w-full sm:w-auto">
          <button
            onClick={onViewEmail}
            className="px-3 py-1.5  rounded-lg   shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
            style={{
              ...FONTS.section_column2,
              color: COLORS.black1,
            }}
          >
            View Details
          </button>
        </div>
      </div>

      {/* card-3*/}
      <div
        className=" rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4"
        style={{
          background: BACKGROUND.lite_gray,
        }}
      >
        <div className="w-full sm:w-auto">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className=" wrap-break-words"
              style={{
                ...FONTS.section_head,
                color: COLORS.black1,
              }}
            >
              Refactoring
            </h3>
            <span
              className="px-3 py-1  ml-4 rounded-full whitespace-nowrap"
              style={{
                ...FONTS.section_column2,
                color: COLORS.locationtaghome,
                background: BACKGROUND.bg_home,
              }}
            >
              Normal
            </span>
            <span
              className="px-3 py-1  rounded-full  whitespace-nowrap"
              style={{
                ...FONTS.section_column2,
                color: COLORS.red,
                background: BACKGROUND.bg_litepink4,
              }}
            >
              Rejected
            </span>
          </div>
          <p
            className=" mt-1"
            style={{
              ...FONTS.section_column2,
              color: COLORS.sub_head,
            }}
          >
            by Martin Fowler
          </p>
          <p
            className=" mt-2 wrap-break-words"
            style={{
              ...FONTS.section_column2,
              color: COLORS.red,
            }}
          >
            Reason: Book already issued to you
          </p>
          <p
            className="mt-2 "
            style={{
              ...FONTS.section_column1,
              color: COLORS.gray,
            }}
          >
            Request ID:
            <span
              className="ml-4"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              REQ-145
            </span>
            <span className="ml-4">
              Date:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                2024-01-28
              </span>
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3 w-full sm:w-auto">
          <button
            onClick={onViewRejected}
            className="px-3 py-1.5  rounded-lg shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
            style={{
              ...FONTS.section_column2,
              color: COLORS.black1,
            }}
          >
            View Details
          </button>
        </div>
      </div>

      {/* card-4*/}
      <div
        className=" rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4"
        style={{
          background: BACKGROUND.lite_gray,
        }}
      >
        <div className="w-full sm:w-auto">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className=" wrap-break-words"
              style={{
                ...FONTS.section_head,
                color: COLORS.black1,
              }}
            >
              Structure and Interpretation of Computer Programs
            </h3>
            <span
              className="px-3 py-1 ml-4 rounded-full whitespace-nowrap"
              style={{
                ...FONTS.overdue_sub4,
                color: COLORS.black,
                background: BACKGROUND.bg_gray,
              }}
            >
              Completed
            </span>
            <span
              className="px-3 py-1  rounded-full  whitespace-nowrap"
              style={{
                ...FONTS.section_column2,
                color: COLORS.locationtaghome,
                background: BACKGROUND.bg_home,
              }}
            >
              Normal
            </span>
          </div>
          <p
            className=" mt-1"
            style={{
              ...FONTS.section_column2,
              color: COLORS.sub_head,
            }}
          >
            by Harold Abelson
          </p>
          <p
            className="mt-2 "
            style={{
              ...FONTS.section_column1,
              color: COLORS.gray,
            }}
          >
            Request ID:
            <span
              className="ml-4"
              style={{
                ...FONTS.section_column2,
                color: COLORS.black1,
              }}
            >
              REQ-145
            </span>
            <span className="ml-4">
              Date:
              <span
                className="ml-4"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                2024-01-28
              </span>
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3 w-full sm:w-auto">
          <button
            onClick={onViewDecline}
            className="px-3 py-1.5  rounded-lg shadow-[inset_0_0_7px_#00000059]    w-full sm:w-auto"
            style={{
              ...FONTS.section_column2,
              color: COLORS.black1,
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestCardsSection;
