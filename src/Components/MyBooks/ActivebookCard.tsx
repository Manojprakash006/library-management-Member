import toast from "react-hot-toast";
import { FONTS, BACKGROUND, COLORS } from "../../UiConstants";
import review from "../../assets/review.png";
import warningicon from "../../assets/warningicon.png";

type Props = {
  books: any[];
  onRenew: (book: any) => void;
  onView: (book: any) => void;
  onReview: (book: any) => void;
  onPayFine: (book: any) => void;
};


function BookCard({ onRenew, onView, onReview, onPayFine, books }: Props) {
  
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

  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if(!books || books.length === 0) {
    return <p className="text-gray-500 text-center">No Books found</p>;
  }

  return (
    <div className="space-y-4">
      {books.filter((book) => book.status !== "Returned").map((book) => {

        const isTakingHome = book.issueType === "Taking Home";
        const daysLeft = getDaysLeft(book.dueDate);
        const isOverdue = isTakingHome && daysLeft < 0;
        const fine = isTakingHome && book.daysOverdue > 0 ? book.daysOverdue * 10 : 0;
        const isReturned = book.status === "Returned";
        const isRenewLimitReached = book.renewCount >= 1;

        const location =
          book.issueType === "Reading Inside Library" ? "In-Library"
            : "Home";

        const locationStyles = location === "In-Library" ? "bg-[#C6D2FF] text-[#3F27FC]"
            : "bg-[#F3E4FF] text-[#9810FA]";

        return (
            <div
              key={book._id}
              className="rounded-xl p-4 space-y-4 shadow-[inset_0_0_4px_#00000040]"
              style={{ background: BACKGROUND.bg_litegray }}
            >
              <div className="flex flex-col md:flex-row md:justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 style={FONTS.section_head}>
                      {book.bookId?.title}
                    </h2>

                    <span className={`px-3 py-1 rounded-full ${locationStyles}`}>
                      {location}
                    </span>

                    {isReturned ? (
                      <span className="px-3 py-1 bg-gray-200 text-gray-600 rounded-full">
                        Returned
                      </span>
                    ) : !isOverdue ? (
                      <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full">
                        Active
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full">
                        Overdue
                      </span>
                    )}

                    {!isReturned && isTakingHome && (
                      <span
                        className={`px-3 py-1 rounded-full ${
                          isOverdue
                            ? "bg-red-100 text-red-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {isOverdue
                          ? `${Math.abs(daysLeft)} days overdue`
                          : daysLeft > 0
                          ? `${daysLeft} days left`
                          : "⚠️ Due today"}
                      </span>
                    )}

                    {isTakingHome && (
                      <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full">
                        Fine ₹{fine}
                      </span>
                    )}

                    {isTakingHome && (
                      <span className="px-3 py-1 bg-yellow-100 text-yellow-600 rounded-full">
                        Renew Remaining ({book.renewCount}/1)
                      </span>
                    )}
                  </div>

                  <p style={FONTS.section_column2}>
                    by {book.bookId?.author}
                  </p>
                </div>

                <div className="flex gap-2">
                  {!isReturned && !isOverdue && isTakingHome && (
                    <button
                      onClick={() => onRenew(book)}
                      disabled = {isRenewLimitReached}
                      className={`px-4 py-1 rounded-lg  ${isRenewLimitReached  ? 
                        "bg-gray-400 text-white cursor-not-allowed" : "bg-blue-600 text-white cursor-pointer"}`}
                    >
                      {isRenewLimitReached ? "Renew Limit Reached" : "Renew"}
                    </button>
                  )}

                  {!isReturned && isOverdue &&  (
                    <button
                      onClick={() => onPayFine(book)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg"
                    >
                      Pay Fine ₹{fine}
                    </button>
                  )}

                  <button
                    onClick={() => onView(book)}
                    className="px-4 py-1 rounded-lg shadow cursor-pointer"
                  >
                    View Details
                  </button>
                </div>
              </div>

              {isOverdue && (
                <div className="flex gap-3 border border-red-300 bg-red-50 p-3 rounded-lg">
                  <img src={warningicon} className="w-5 h-5" />
                  <div>
                    <p className="text-red-600 font-medium">
                      Book Overdue!
                    </p>
                    <p className="text-red-500 text-sm">
                      Please return immediately. Fine: ₹{fine}
                    </p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p style={{color: COLORS.gray}}>Issue ID</p>
                  <p>{book.issueId}</p>
                </div>

                <div >
                  <p style={{color: COLORS.gray}}>Issue Date</p>
                  <p>{formatDate(book.issueDate)}</p>
                </div>

                <div>
                  <p style={{color: COLORS.gray}}>Due Date</p>
                  <p className={isOverdue ? "text-red-600" : ""}>
                    {formatDate(book.dueDate)}
                  </p>
                </div>

                {(
                  <div>
                    <p style={{color: COLORS.gray}}>Category</p>
                    <p>{book.bookId?.category || "N/A"}</p>
                  </div>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => {
                    if (book.hasReview) {
                      toast.error(
                        "Review already exists for this book by this member."
                      );
                      return;
                    }
                    onReview(book);
                  }}
                  disabled = {book.reviewed}
                  className={`flex items-center gap-2 px-4 py-2  text-white rounded-lg 
                    ${book.reviewed ? "cursor-not-allowed bg-gray-500" : "cursor-pointer bg-purple-600"}`}
                >
                  <img src={review} className="w-4 h-4" />
                  {book.reviewed ? "Reviewed" : "Write Review"}
                </button>
              </div>
            </div>
        );
      })}
    </div>
  );
}

export default BookCard;