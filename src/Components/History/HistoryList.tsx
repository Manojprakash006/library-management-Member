import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import star from "../../assets/star.png";
import star1 from "../../assets/star1.png";
import tick from "../../assets/tick.png";
import review from "../../assets/review.png";
import type { BookInfo } from "../../DataTypes/type";
import historyIcon from "../../assets/historyIconGreen.png";
import { FONTWEIGHT } from "../../UiConstants/constantRegister";
import halfStarIcon from "../../assets/halfStarIcon.webp";

interface Props {
  books: BookInfo[];
  onView: (book: BookInfo) => void;
  onBorrow: (book: BookInfo) => void;
  onReview: (book: BookInfo) => void;
}

const HistoryList = ({ books, onView, onBorrow, onReview }: Props) => {
  if (!books || books.length === 0) return <p>No history Available</p>;

  return (
    <>
      <div className="bg-linear-to-r from-[#F0FDF4] to-[#EFF6FF] rounded-t-2xl mb-4 sm:mb-5 border-[#F3F4F6] border p-3 sm:p-4 md:p-5">
        <div className="flex gap-2 sm:gap-3 items-center">
          <img src={historyIcon} alt="History Icon" className="w-4 h-4 sm:w-5 sm:h-5" />
          <h1
            style={{ ...FONTWEIGHT[700] }}
            className="font-bold text-base sm:text-lg md:text-xl leading-6 sm:leading-7"
          >
            Reading History <span>({books.length} Books)</span>
          </h1>
        </div>
      </div>

      <div className="space-y-3 max-h-105 overflow-y-auto pr-1 custom-scrollbar">
        {[...books].sort((firstReturn, nextReturn) => {
            const dateA = firstReturn.returnDate
              ? new Date(firstReturn.returnDate).getTime()
              : 0;

            const dateB = nextReturn.returnDate
              ? new Date(nextReturn.returnDate).getTime()
              : 0;

            return dateB - dateA;
          })
          .map((book) => {

          const rating = book.bookId?.rating || 0;
          const fullStars = Math.floor(rating);
          const hasHalfStar = rating % 1 !== 0;
          
          return (
          <div
            key={book._id}
            className="bg-[#F9FAFB] rounded-xl shadow-md p-3 sm:p-4 md:p-6 w-full"
          >
            <div className="flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-6">

              <div className="space-y-2 flex-1">

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4">

                  <h3
                    className="text-sm sm:text-base md:text-lg"
                    style={{
                      ...FONTS.overdue_sub7,
                      color: COLORS.black1,
                    }}
                  >
                    {book.bookId?.title}
                  </h3>

                  <span
                    className={`px-3 sm:px-4 py-0.5 text-xs rounded-full whitespace-nowrap 
                      ${book.issueType === "Taking Home"
                        ? "bg-[#DBEAFE] text-[#193CB8]"
                        : "bg-[#F3E8FF] text-[#6E11B0]"}`}
                    style={{
                      ...FONTS.histort_home,
                    }}
                  >
                    {book.issueType === "Taking Home" ? "Taking Home" : "In-Library"}
                  </span>

                  <div className="flex items-center mt-2">
                    {[...Array(5)].map((_, i) => {
                      if (i < fullStars) {
                        return <img key={i} src={star} className="w-4 h-4" />;
                      } else if (i === fullStars && hasHalfStar) {
                        return <img key={i} src={halfStarIcon} className="w-4 h-4" />;
                      } else {
                        return <img key={i} src={star1} className="w-4 h-4" />;
                      }
                    })}

                    <span className="ml-2 text-sm" style={{ color: COLORS.close }}>
                      {rating}   
                    </span>
                  </div>

                  {book.reviewed && (
                    <span
                      className="px-2 py-0.5 rounded-full flex items-center gap-1"
                      style={{
                        ...FONTS.histort_home,
                        color: COLORS.green2,
                        background: BACKGROUND.bg_active,
                      }}
                    >
                      <img src={tick} className="w-3 h-3" alt="tick" />
                      Reviewed
                    </span>
                  )}
                </div>

                <p
                  className="text-xs sm:text-sm"
                  style={{
                    ...FONTS.overdue_sub2,
                    color: COLORS.information_subhead,
                  }}
                >
                  by {book.bookId?.author}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5 md:gap-8 text-xs mt-2">

                  <div className="space-y-1 sm:space-y-2">
                    <p
                      style={{
                        ...FONTS.cardsub_heading,
                        color: COLORS.gray,
                      }}
                    >
                      History ID
                    </p>
                    <p
                      className="text-xs sm:text-sm"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      {book.issueId}
                    </p>
                  </div>

                  <div className="space-y-1 sm:space-y-2">
                    <p
                      style={{
                        ...FONTS.cardsub_heading,
                        color: COLORS.gray,
                      }}
                    >
                      IssueDate
                    </p>
                    <p
                      className="text-xs sm:text-sm font-medium"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      {book.issueDate
                        ? new Date(book.issueDate).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>

                  <div className="space-y-1 sm:space-y-2">
                    <p
                      style={{
                        ...FONTS.cardsub_heading,
                        color: COLORS.gray,
                      }}
                    >
                      Returned
                    </p>
                    <p
                      className="text-xs sm:text-sm font-medium"
                      style={{
                        ...FONTS.overdue_sub3,
                        color: COLORS.black1,
                      }}
                    >
                      {book.status === "Returned" && book.returnDate
                        ? new Date(book.returnDate).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>

                  {(book.condition === 'Damaged' || book.condition === 'Lost') && (
                    <div className="space-y-1 sm:space-y-2 col-span-2 sm:col-span-1">
                      <p
                        style={{
                          ...FONTS.cardsub_heading,
                          color: COLORS.gray,
                        }}
                      >
                        Condition / Reason
                      </p>
                      <div className="flex flex-col gap-1">
                        <span className={`px-2 py-0.5 text-[10px] font-bold rounded w-fit ${
                          book.condition === 'Lost' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {book.condition}
                        </span>
                        {book.remarks && (
                          <p className="text-[11px] text-gray-500 italic line-clamp-2" title={book.remarks}>
                            {book.remarks}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-5 w-full lg:w-auto">

                <div className="flex flex-col sm:flex-row gap-2 w-full">
                  <button
                    onClick={() => onView(book)}
                    className="px-3 sm:px-4 py-2 cursor-pointer rounded-md whitespace-nowrap transition-colors w-full sm:w-auto text-xs sm:text-sm"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black2,
                      background: BACKGROUND.bg_dark_gray,
                    }}
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => onBorrow(book)}
                    disabled={book.requested}
                    className="px-3 sm:px-4 py-2 cursor-pointer rounded-md whitespace-nowrap transition-colors w-full sm:w-auto text-xs sm:text-sm"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.white,
                      background: BACKGROUND.bg_blue,
                    }}
                  >
                    {book.requested ? "Requested" : "Borrow Again"}
                  </button>
                </div>

                <button
                  onClick={() => onReview(book)}
                  className="px-3 sm:px-4 py-2 cursor-pointer rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto text-xs sm:text-sm"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.white,
                    background: book.reviewed
                      ? BACKGROUND.bg_green
                      : BACKGROUND.primaryGradient_nav,
                  }}
                >
                  <img src={review} className="w-3 h-3" alt="review" />
                  {book.reviewed ? "View My Review" : "Write Review"}
                </button>

              </div>
            </div>
          </div>
        )})}
      </div>
    </>
  );
};

export default HistoryList;