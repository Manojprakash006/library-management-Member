import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import close from "../../assets/close.png";
import success from "../../assets/success.png";
import python from "../../assets/python.png";
import { AiOutlineCheck } from "react-icons/ai";

interface Props {
  onClose: () => void;
}

const EmailPreviewPopup = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-6 py-4 gap-2">
          <div>
            <h2
              className="text-lg font-semibold text-gray-800"
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Email Preview
            </h2>
            <p
            
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.gray3,
              }}
            >
              Live preview of approval email
            </p>
          </div>

          <button onClick={onClose} className="text-gray-500 ">
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-[#06B34E] text-white text-center py-4 max-w-xl mx-auto mt-2 rounded-lg px-4">
          <div className="flex flex-col items-center gap-1">
            <img src={success} alt="icon" className="w-8 h-8" />
            <h3
              style={{
                ...FONTS.email_approved,
              }}
            >
              Book Approved!
            </h3>
            <p
              className="text-sm"
              style={{
                ...FONTS.overdue_sub3,
              }}
            >
              Your rental has been approved
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <p
            style={{
              ...FONTS.Request,
            }}
          >
            Hi Arun Kumar ,
          </p>
          <p
            style={{
              ...FONTS.overdue_sub6,
              color: COLORS.sub_head,
            }}
          >
            Great news! Your book rental request has been{" "}
            <span
              className=" font-semibold"
              style={{
                ...FONTS.approved,
                color: COLORS.green,
              }}
            >
              Approved
            </span>
            . Here are the details of the book you'll be renting:
          </p>

          <div
            className=" rounded-xl p-4 flex flex-col sm:flex-row items-center gap-4"
            style={{
              background: BACKGROUND.bg_gray1,
            }}
          >
            <div className="w-20 h-24 bg-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
              <img
                src={python}
                alt="book"
                className="w-14 h-20 object-contain"
              />
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <h4
                  className=" wrap-break-words"
                  style={{
                    ...FONTS.browseBooks_cardhead,
                    color: COLORS.black1,
                  }}
                >
                  The Pragmatic Programmer
                </h4>
                <span
                  className="px-3 py-1 text-xs rounded-full  flex items-center gap-1 whitespace-nowrap"
                  style={{
                    ...FONTS.approved,
                    color: COLORS.green,
                    background: BACKGROUND.bg_lightgreen1,
                  }}
                >
                  <img src={success} className="w-3 h-3" />
                  Approved
                </span>
              </div>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub6,
                  color: COLORS.sub_head,
                }}
              >
                by Steve McConnell
              </p>
              <p
                className=" mt-1"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sub_head,
                }}
              >
                Total No of Pages : 205
              </p>
              <span
                className="inline-flex items-center gap-1 mt-2 px-3 py-1 text-xs text-white rounded-md"
                style={{
                  background: BACKGROUND.bg_green,
                }}
              >
                <AiOutlineCheck className="w-3 h-3" />
                Ready to Rent
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailPreviewPopup;
