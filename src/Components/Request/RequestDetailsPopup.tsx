import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import clockwhite from "../../assets/clock white.png";
import close from "../../assets/close.png";
import type { BookRequest } from "../../DataTypes/Request";
interface Props {
  onClose: () => void;
  request: BookRequest;
}

const RequestDetailsPopup = ({ onClose, request }: Props) => {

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

        <div className="p-6 space-y-5">
          <div>
            <h3
              className="text-lg  wrap-break-words"
              style={{
                ...FONTS.page_subheading,
                color: COLORS.black1,
              }}
            >
              {request.bookId.title}
            </h3>
            <p
              style={{
                ...FONTS.overdue_sub1,
                color: COLORS.sub_head,
              }}
            >
              by {request.bookId.author}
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
                Request Id
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                {request.requestId}
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                RequestDate
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                
                {new Date(request.requestDate).toLocaleDateString("en-GB")}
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
                {request.bookId.isbn ?? "N/A"}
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
                {request.status}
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
                {request.bookId.category ?? "N/A"}
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Price
              </p>
              <span
                className="px-3 py-1  rounded-full  inline-block"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.brown,
                  background: BACKGROUND.bg_litepink3,
                }}
              >
                ₹{request.bookId.price ?? 0}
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
                {request.bookId.rackNumber ?? "N/A"}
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
                {request.status === "Rejected" || request.status === "Cancelled" ? 
                  request.status : request.processedDate ? 
                  new Date(request.processedDate).toLocaleDateString("en-GB") : "Pending"}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 pt-0">
          <button
            onClick={onClose}
            className="w-full  py-2 rounded-lg "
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
