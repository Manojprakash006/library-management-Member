import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import review from "../../assets/review.png";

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
        {books.map((book, index) => (
          <div
            key={`active-${index}`}
            className="rounded-xl px-4 py-3 sm:py-4 space-y-3 shadow-[inset_0_0_4px_#00000040]"
            style={{ background: BACKGROUND.bg_litegray }}
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    className="text-base sm:text-lg"
                    style={{
                      ...FONTS.section_head,
                      color: COLORS.black1,
                    }}
                  >
                    {book.title}
                  </h2>

                  <span
                    className={`px-2.5 py-1 text-xs rounded-full whitespace-nowrap ${book.locationColor}`}
                    style={{
                      ...FONTS.overdue_sub4,
                      background: BACKGROUND.bg_home,
                    }}
                  >
                    {book.locationTag}
                  </span>

                  <span
                    className="px-2.5 py-1 text-xs rounded-full whitespace-nowrap"
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.locationtagactive,
                      background: BACKGROUND.bg_active,
                    }}
                  >
                    Active
                  </span>

                  <span
                    className="px-2.5 py-1 text-xs rounded-full whitespace-nowrap"
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.locationtagdays,
                      background: BACKGROUND.bg_days,
                    }}
                  >
                    7 Days Left
                  </span>
                </div>

                <p
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.information_subhead,
                  }}
                >
                  by Gang of Four
                </p>
              </div>

              <div className="flex gap-2 w-full md:w-auto">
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              {[
                { label: "Issue ID", value: "ISS-087" },
                { label: "Issue Date", value: "2024-01-12" },
                { label: "Due Date", value: "2024-02-02" },
                { label: "Rack Location", value: "B-07" },
              ].map((item, i) => (
                <div key={i} className="space-y-1">
                  <p style={{ ...FONTS.section_column1, color: COLORS.gray }}>
                    {item.label}
                  </p>
                  <p style={{ ...FONTS.section_column1, color: COLORS.black1 }}>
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
        ))}
      </div>
   
  );
}

export default ActiveBookCard;
