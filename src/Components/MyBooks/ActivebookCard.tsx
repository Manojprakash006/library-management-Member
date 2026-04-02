import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import review from "../../assets/review.png";
import warningicon from "../../assets/warningicon.png";
import { useAppSelector } from "../../store/hooks";

type Props = {
  onRenew: (book: any) => void;
  onView: (book: any) => void;
  onReview: (book: any) => void;
  onPayFine: (book: any) => void;
};

function BookCard({ onRenew, onView, onReview, onPayFine }: Props) {
  const { borrowedBooks, loading } = useAppSelector(
    (state) => state.borrowBooks
  );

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

  if (loading) return <p>Loading Books...</p>;

  return (
    <div className="space-y-4">
      {borrowedBooks.map((book, index) => {
        const daysLeft = getDaysLeft(book.dueDate);
        const isOverdue = daysLeft < 0;

        const location =
          book.issueType === "Reading Inside Library"
            ? "In-Library"
            : "Home";

        const locationStyles =
          location === "In-Library"
            ? "bg-[#C6D2FF] text-[#3F27FC]"
            : "bg-[#F3E4FF] text-[#9810FA]";

        return (
          <div
            key={index}
            className="rounded-xl p-4 space-y-4 shadow-[inset_0_0_4px_#00000040]"
            style={{ background: BACKGROUND.bg_litegray }}
          >
            <div className="flex flex-col md:flex-row md:justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 style={FONTS.section_head}>
                    {book.bookId.title}
                  </h2>

                  <span className={`px-3 py-1 rounded-full ${locationStyles}`}>
                    {location}
                  </span>

                  {!isOverdue ? (
                    <>
                      <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full">
                        {book.status}
                      </span>

                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full">
                        {daysLeft > 0
                          ? `${daysLeft} days left`
                          : "⚠️ Due today"}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full">
                        Overdue
                      </span>

                      <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full">
                        {Math.abs(daysLeft)} days overdue
                      </span>
                    </>
                  )}

                  <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full">
                    Fine ₹{book.fine}
                  </span>
                </div>

                <p style={FONTS.section_column2}>
                  by {book.bookId.author}
                </p>
              </div>

              <div className="flex gap-2">
                {!isOverdue ? (
                  <>
                    <button
                      onClick={() => onRenew(book)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                    >
                      Renew
                    </button>

                    <button
                      onClick={() => onView(book)}
                      className="px-4 py-2 rounded-lg shadow"
                    >
                      View Details
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => onPayFine(book)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg"
                    >
                      Pay Fine ₹{book.fine}
                    </button>

                    <button
                      onClick={() => onView(book)}
                      className="px-4 py-2 rounded-lg shadow"
                    >
                      View Details
                    </button>
                  </>
                )}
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
                    Please return immediately. Fine: ₹{book.fine}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p>Issue ID</p>
                <p>{book._id}</p>
              </div>

              <div>
                <p>Issue Date</p>
                <p>{formatDate(book.issueDate)}</p>
              </div>

              <div>
                <p>Due Date</p>
                <p className={isOverdue ? "text-red-600" : ""}>
                  {formatDate(book.dueDate)}
                </p>
              </div>

              {isOverdue && (
                <div>
                  <p>Rack</p>
                  <p>{book.bookId.rackNumber}</p>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => onReview(book)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg"
              >
                <img src={review} className="w-4 h-4" />
                Write Review
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BookCard;