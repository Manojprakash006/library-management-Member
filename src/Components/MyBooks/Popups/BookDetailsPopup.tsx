import bookcard from "../../../assets/bookcard.png";
import close from "../../../assets/close.png";
import { useAppSelector } from "../../../store/hooks";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  book: any;
  onRenew: () => void;
  onClose: () => void;
};

export default function BookDetailsPopup({ onClose, onRenew, book }: Props) {
  console.log(book)

  const { loading, error } = useAppSelector((state) => state.borrowBooks);
  
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    const formatDate = (date?: string) => {
      if (!date) return "N/A";
      return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    };

    const getDaysLeft = (dueDate: string) => {
      const today = new Date();
      const due = new Date(dueDate);

      const todayOnly = new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
      );
      const dueOnly = new Date(
        due.getFullYear(),
        due.getMonth(),
        due.getDate()
      );

      const diffTime = dueOnly.getTime() - todayOnly.getTime();
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    };

    const daysLeft = getDaysLeft(book.dueDate);
    const isOverdue = daysLeft < 0;
    const isReadingLibrary = book.issueType === "Reading Inside Library";
    const isRenewLimitReached = book.renewCount >= 1;
    
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 px-3 sm:px-0">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-lg overflow-hidden mx-auto">

        
        <div className="flex items-center justify-between bg-gray-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{
                background: BACKGROUND.bg_blue,
              }}
            >
              <img src={bookcard} className="w-4 h-4" alt="" />
            </div>
            <h2 className="text-lg font-semibold">Book Details</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <img src={close} className="w-4 h-4" alt="close" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex gap-x-22">
            <div>
              <h3 className="text-xl font-semibold">{book?.bookId?.title}</h3>
              <p className="text-sm text-gray-500">{book?.bookId?.author}</p>
            </div>

          </div>

          <div className="grid grid-cols-2 gap-y-5 gap-x-6 sm:gap-x-10 text-sm">
            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue ID
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>{book?.issueId}</p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue Date
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>
                {formatDate(book.issueDate)}
              </p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                ISBN
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>
                {book?.bookId?.isbn}
              </p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Days Remaining
              </p>
              { !isReadingLibrary ? (
                <p style={{ ...FONTS.Filter, color: COLORS.green }}>{daysLeft}</p>
                ) : (<p>N/A</p>)
              }
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Rack Location
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>{book?.bookId?.rackNumber}</p>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Issue Type
              </p>
              <span
                className="px-3 py-1 rounded-full"
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.blue,
                  background: BACKGROUND.bg_home,
                }}
              >
                {book?.issueType}
              </span>
            </div>

            <div className="space-y-3">
              <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                Copy ID (Accession)
              </p>
              <p style={{ ...FONTS.Filter, color: COLORS.black1 }}>{book?.copyNumber || "N/A"}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 p-8 pt-0">
          <button
            onClick={onClose}
            className="w-1/2 border border-gray-300 cursor-pointer hover:bg-gray-50 rounded-lg py-2 text-sm font-medium"
          >
            Close
          </button>

          {!isReadingLibrary ? (
            <button
              onClick={onRenew}
              disabled = {isOverdue || book.renewCount >= 1}
              className= {`w-1/2 text-white rounded-lg py-2  ${
                isOverdue || isRenewLimitReached ? "bg-gray-500 text-gray-500 cursor-not-allowed" : 
                "text-white cursor-pointer"
              }`}
              style={!isOverdue || isRenewLimitReached ? {...FONTS.Request, background: BACKGROUND.bg_blue } : {}}
            >
              {isOverdue ? "Renew (Overdue)" : isRenewLimitReached ? "No Renew available" : 
              "Renew Book"}
            </button>
            ) : (<button></button>)
          }
        </div>
      </div>
    </div>
  );
}
