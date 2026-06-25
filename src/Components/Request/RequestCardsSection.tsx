import { useAppSelector } from "../../store/hooks";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import type { BookRequest } from "../../DataTypes/Request";

interface Props {
  onCancel: (req: BookRequest) => void;
  onViewDetails: (req: BookRequest) => void;
  onViewRejected: () => void;
  onViewEmail: () => void;
  onViewDecline: () => void;
}

const RequestCardsSection = ({ onCancel, onViewDetails }: Props) => {

  const requests = useAppSelector((state) => state.recentRequests.data);
  const formattedDate = (data: string): string => { return new Date(data).toLocaleDateString('en-GB').replace(/\//g, '-');};

  return (
    <div className="space-y-4 pt-1 ">
      {requests.map((req) => {

        const typeOfReq = req.requestType === "TAKE_HOME" ? "Taking Home" : "In-Library"
        
        return (
          <div
            key={req._id}
            className=" rounded-lg p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row justify-between items-start gap-4"
            style={{
              background: BACKGROUND.lite_gray,
            }}
          >
            <div className="w-full sm:w-auto">
              <div className="flex flex-wrap items-center mb-2 gap-6">
                <h3
                  className="wrap-break-word "
                  style={{
                    ...FONTS.section_head,
                    color: COLORS.black1,
                  }}
                >
                  {req?.bookId?.title}
                </h3>
                

                <span
                  className="px-3 py-1 rounded-full ml-4 whitespace-nowrap"
                  style={{
                    ...FONTS.section_column2,

                    color:
                      req.status === "APPROVED"
                        ? "#00A63E"
                        : req.status === "REJECTED"
                          ? "#842029"
                          : req.status === "CANCELLED"
                            ? "#BD1414"
                            : "#894B00",

                    background:
                      req.status === "APPROVED"
                        ? "#CBF9DD"
                        : req.status === "REJECTED"
                          ? "f8d7da"
                          : req.status === "CANCELLED"
                            ? "#FDCED0"
                            : "#FEF9C2",
                  }}
                >
                  {req.status}
                </span>
              </div>
              <p
                className="text-xs text-gray-500 mt-1 mb-2"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sub_head,
                }}
              >
                by {req?.bookId?.author}
              </p>
              <div
                className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm"
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                <div className="flex items-center gap-4">
                  <span>Request ID:</span>
                  <span
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.black1,
                    }}
                  >
                    {req.requestId}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span>Date:</span>
                  <span
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.black1,
                    }}
                  >
                    {formattedDate(req.createdAt)}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span>Request Type:</span>
                  <span
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.black1,
                    }}
                  >
                    {typeOfReq}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 w-full sm:w-auto">
              {req.status.toLowerCase() === "pending" && (
                <button
                  onClick={() => onCancel(req)}
                  className="px-3 py-1.5 rounded-md hover:bg-red-200 cursor-pointer transition w-full sm:w-auto"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.cancel_request,
                    background: BACKGROUND.bg_litepink3,
                  }}
                >
                  Cancel Request
                </button>
              )}

              <button
                onClick={() => onViewDetails(req as BookRequest)}
                className="px-3 py-1.5  rounded-lg cursor-pointer shadow-[inset_0_0_7px_#00000059]  hover:bg-gray-50 transition w-full sm:w-auto"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.black1,
                }}
              >
                View Details
              </button>
            </div>
          </div>
        );
      })}
      
    </div>
  );
};

export default RequestCardsSection;
