import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import cancel from "../../assets/cancel.png";
import close from "../../assets/close.png";
import warningicon from "../../assets/warningicon.png";

interface Props {
  onClose: () => void;
  onConfirm: () => void;
  request: any;
}

export default function CancelPopup({
  onClose,
  onConfirm,
  request,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-4">
      
      {/* Popup */}
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden max-h-[95vh] flex flex-col">
        
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-4 shrink-0"
          style={{
            background: BACKGROUND.bg_yellow_request,
          }}
        >
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            
            <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
              <span className="inline-flex items-center justify-center">
                <img src={cancel} alt="close" className="w-8 h-8" />
              </span>
            </div>

            <h2
              className="truncate text-base sm:text-lg"
              style={{
                ...FONTS.section_head,
                color: COLORS.black1,
              }}
            >
              Cancel Request
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1 shrink-0 ml-2"
          >
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          
          {/* Warning Box */}
          <div
            className="flex gap-3 border border-red-300 rounded-lg p-4"
            style={{
              background: BACKGROUND.bg_litepink1,
            }}
          >
            <img
              src={warningicon}
              alt="warning"
              className="w-5 h-5 mt-1 shrink-0"
            />

            <div
              className="min-w-0"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.alertoverdue_popup,
              }}
            >
              <p
                className="font-semibold break-words"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.alertoverdue_popup,
                }}
              >
                Are you sure?
              </p>

              <p
                className="break-words"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.alertoverduesub_popup,
                }}
              >
                This action cannot be undone. You will need to submit a new
                request if you change your mind.
              </p>
            </div>
          </div>

          {/* Request Details */}
          <div className="space-y-4 text-sm">
            
            <div className="flex flex-col sm:flex-row justify-between sm:items-start pb-2 gap-2">
              <span
                className="shrink-0"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.sub_head,
                }}
              >
                Book Title:
              </span>

              <span
                className="break-words text-left sm:text-right"
                style={{
                  ...FONTS.cardheading,
                  color: COLORS.black1,
                }}
              >
                {request?.bookId?.title || "N/A"}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row justify-between sm:items-start pb-2 gap-2">
              <span
                className="shrink-0"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.sub_head,
                }}
              >
                Author:
              </span>

              <span
                className="break-words text-left sm:text-right"
                style={{
                  ...FONTS.cardheading,
                  color: COLORS.black1,
                }}
              >
                {request?.bookId?.author || "N/A"}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-2">
              <span
                className="shrink-0"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.sub_head,
                }}
              >
                Request ID:
              </span>

              <span
                className="break-all text-left sm:text-right"
                style={{
                  ...FONTS.cardheading,
                  color: COLORS.black1,
                }}
              >
                {request?.requestId || "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-4 sm:p-6 pt-0 shrink-0">
          
          <button
            onClick={onClose}
            className="w-full sm:w-1/2 py-2.5 rounded-lg"
            style={{
              ...FONTS.overdue_sub3_pop,
              background: BACKGROUND.bg_dark_gray,
            }}
          >
            Keep Request
          </button>

          <button
            onClick={onConfirm}
            className="w-full sm:w-1/2 py-2.5 rounded-lg"
            style={{
              ...FONTS.overdue_sub3_pop,
              color: COLORS.white,
              background: BACKGROUND.bg_red,
            }}
          >
            Cancel Request
          </button>
        </div>
      </div>
    </div>
  );
}