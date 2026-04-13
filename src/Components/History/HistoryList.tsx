import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import star from "../../assets/star.png";
import star1 from "../../assets/star1.png";
import tick from "../../assets/tick.png";
import review from "../../assets/review.png";
import type { BookInfo } from "../../DataTypes/type";



interface Props {
  books: BookInfo[];
  onView: (book: BookInfo) => void;
  onBorrow: (book: BookInfo) => void;
  onReview: (book: BookInfo) => void;
}

const HistoryList = ({ books, onView, onBorrow, onReview }: Props) => {
  if (!books || books.length === 0) return <p>No history Available</p>;
 
return (
  <div className=" space-y-3">
    {books.map((book, ) => (
      <div
        key={book._id }
        className="bg-[#F9FAFB] rounded-xl shadow-md p-4 sm:p-6 w-full"
      >
        <div className="flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-6">
          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-1 sm:gap-3">
              <h3
                className=" text-sm sm:text-base"
                style={{
                  ...FONTS.overdue_sub7,
                  color: COLORS.black1,
                }}
              >
                {book.bookId?.title }
              </h3>
              <span
                className="px-5 py-0.5 text-xs  ml-9  rounded-full whitespace-nowrap"
                style={{
                  ...FONTS.histort_home,
                  color: COLORS.locationtaghome,
                  background: BACKGROUND.bg_home_history,
                }}
                
              >
                {book.location || "Home"}
              </span>

              <div className="flex gap-1">
                {[...Array(4)].map((_, i) => (
                  <img
                    key={i}
                    src={i < (book.rating ) ? star : star1}
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    alt="star"
                  />
                ))}
              </div>

              {book.reviewed && (
                <span
                  className="px-2 py-0.5  rounded-full flex items-center gap-1"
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
              className=" sm:text-sm "
              style={{
                ...FONTS.overdue_sub2,
                color: COLORS.information_subhead,
              }}
            >
              by {book.bookId?.author }
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 lg:gap-10 text-xs  mt-2">
              <div className="space-y-3">
                <p
                  style={{
                    ...FONTS.cardsub_heading,
                    color: COLORS.gray,
                  }}
                >
                  History ID
                </p>
                <p
                  className=" sm:text-sm "
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.black1,
                  }}
                >
                  {book._id }
                </p>
              </div>
              <div className="space-y-3">
                <p
                  style={{
                    ...FONTS.cardsub_heading,
                    color: COLORS.gray,
                  }}
                >
                  IssueDate
                </p>
                <p
                  className=" sm:text-sm  mt-1 font-medium"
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
              <div className="space-y-3">
                <p
                  style={{
                    ...FONTS.cardsub_heading,
                    color: COLORS.gray,
                  }}
                >
                  Returned
                </p>
                <p
                  className=" sm:text-sm mt-1 font-medium"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.black1,
                  }}
                >
                  {book.status === "Returned" && book.dueDate
                    ? new Date(book.dueDate).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-3 w-full lg:w-auto">
            <div className="flex flex-col sm:flex-row gap-2 w-full">
              <button
                onClick={() => onView(book)}
                className="px-3 sm:px-4 py-2    rounded-md whitespace-nowrap transition-colors w-full sm:w-auto"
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
                className="px-4 py-2    rounded-md whitespace-nowrap transition-colors w-full sm:w-auto"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.white,
                  background: BACKGROUND.bg_blue,
                }}
              >
                Borrow Again
              </button>
            </div>
            <button
              onClick={() => onReview(book)}
              className="px-4 py-2 mt-7  rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.white,
                background: BACKGROUND.bg_green,
              }}
            >
              <img src={review} className="w-3 h-3" alt="review" />
              View My Review
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

};
export default HistoryList;
