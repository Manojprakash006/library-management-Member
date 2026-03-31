import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import review from "../../assets/review.png";
import { useAppSelector } from "../../store/hooks";

type Book = {
  title: string;
  locationTag: string;
  locationColor: string;
};

type Props = {
  onRenew: () => void;
  onView: () => void;
  onReview: () => void;
};

function ActiveBookCard({ onRenew, onView, onReview }: Props) {

  const { borrowedBooks, loading, error } = useAppSelector((state) => state.borrowBooks);

  const totalMyBooks = borrowedBooks.length;

  const getDaysLeft = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const formatDate = (date?: string) => {
    if (!date) return "N/A"; 

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };
  
  const books: Book[] = [
    {
      title: "Design Patterns",
      locationTag: "Home",
      locationColor: "bg-blue-100 text-blue-600",
    },
    {
      title: "JavaScript: The Good Parts",
      locationTag: "Home",
      locationColor: "bg-blue-100 text-blue-600",
    },
    {
      title: "Design Patterns",
      locationTag: "In-Library",
      locationColor: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="space-y-3">
      {borrowedBooks.map((book, index) => { 

        const daysLeft = getDaysLeft(book.dueDate);
        const location = book.issueType === "Reading Inside Library" ? "In-Library" : "Home";

        const locationStyles = location === "In-Library"
          ? "bg-[#C6D2FF] text-[#3F27FC] border-[#C6D2FF]"
          : "bg-[#F3E4FF] text-[#9810FA] border-[#F3E4FF]";

        return (
        <div
          key={`active-${index}`}
          className="rounded-xl px-4 py-3 sm:py-4 space-y-3 shadow-[inset_0_0_4px_#00000040]"
          style={{ background: BACKGROUND.bg_litegray }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  className="text-base sm:text-lg truncate"
                  style={{
                    ...FONTS.section_head,
                    color: COLORS.black1,
                  }}
                >
                  {book.bookId.title}
                </h2>

                <span className={`px-5 py-2 text-xs border-2 rounded-full whitespace-nowrap ${locationStyles}`}
                  style={{ ...FONTS.overdue_sub4 }}>
                  {location}
                </span>

                <span
                  className="px-5 py-2 text-xs rounded-full whitespace-nowrap bg-blue-100 text-blue-600"
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.locationtagactive,
                    background: BACKGROUND.bg_active,
                  }}
                >
                  {book.status}
                </span>

                <span
                  className="px-5 py-2 text-xs rounded-full whitespace-nowrap bg-purple-100 text-purple-600"
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.locationtagdays,
                    background: BACKGROUND.bg_days,
                  }}
                >
                  {daysLeft > 0 ? ( <p>{daysLeft} days left</p>) : daysLeft === 0 ? (
                      <p>⚠️ Due today</p>
                    ) : ( <p style={{ color: 'red' }}>  Overdue by {Math.abs(daysLeft)} days </p>
                  )}
                </span>
              </div>

              <p
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.information_subhead,
                }}
              >
                by {book.bookId.author}
              </p>
            </div>

            <div className="flex gap-2 w-full md:w-auto shrink-0">
              <button
                onClick={onRenew}
                className="flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
                style={{
                  color: COLORS.white,
                  background: BACKGROUND.bg_blue,
                }}
              >
                Renew
              </button>

              <button
                onClick={onView}
                className="flex-1 md:flex-none px-4 py-2 rounded-lg text-sm font-medium shadow-[inset_0_0_7px_#00000059] hover:bg-gray-50"
              >
                View Details
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm w-full">
            {[
              { label: "Issue ID", value: book._id },
              { label: "Issue Date", value: formatDate(book.issueDate) },
              { label: "Due Date", value: formatDate(book.dueDate) },
            ].map((item, index) => (
              <div key={index} className="space-y-1">
                <p className="text-gray-500">{item.label}</p>
                <p style={{ ...FONTS.section_column2, color: COLORS.black1 }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              onClick={onReview}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium hover:opacity-90"
              style={{
                color: COLORS.white,
                background: BACKGROUND.bg_write_review_btn,
              }}
            >
              <img src={review} alt="review" className="w-4 h-4" />
              Write Review
            </button>
          </div>
        </div>
      )})}
    </div>
  );
}

export default ActiveBookCard;
