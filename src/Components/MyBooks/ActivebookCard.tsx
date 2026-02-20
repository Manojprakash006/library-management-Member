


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

function ActiveBookCard({ onRenew, onView, onReview }: Props) 
 {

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
            className=" rounded-xl p-4 sm:p-5  box-shadow: 0px 0px 4px 0px #00000040 inset  ;
 space-y-4"
            style={{
              background: BACKGROUND.bg_litegray,
            }}
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <h2
                    className="text-base sm:text-lg "
                    style={{
                      ...FONTS.section_head,
                      color: COLORS.black1,
                    }}
                  >
                    {book.title}
                  </h2>
                  <span
                    className={`px-2.5 py-1 text-xs  rounded-full   shadow-[inset_0px_0px_7px_0px_#4F39F640]
 font-medium whitespace-nowrap ml-6  ${book.locationColor}`}
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.locationtaghome,
                      background: BACKGROUND.bg_home,
                    }}
                  >
                    {book.locationTag}
                  </span>
                  <span
                    className="px-2.5 py-1 text-xs rounded-full   whitespace-nowrap ml-3"
                    style={{
                      ...FONTS.overdue_sub4,
                      color: COLORS.locationtagactive,
                      background: BACKGROUND.bg_active,
                    }}
                  >
                    Active
                  </span>
                  <span
                    className="px-2.5 py-1   rounded-full     shadow-[inset_0px_0px_7px_0px_#00000040]
 whitespace-nowrap  ml-3"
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

              <div className="flex gap-2 sm:gap-3 self-start md:self-start w-full md:w-auto">
                <button
                  onClick={onRenew}
                  className="flex-1 md:flex-none  hover:bg-blue-700  px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.white,
                    background: BACKGROUND.bg_blue,
                  }}
                >
                  Renew
                </button>
                <button
                  onClick={onView}
                  className="flex-1 md:flex-none shadow-[inset_0_0_7px_#00000059]
            hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  View Details
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2 gap-x-4 sm:gap-x-8 md:gap-x-12 mt-2 text-sm">
              <div className="space-y-3">
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  Issue ID
                </p>

                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.black1,
                  }}
                >
                  ISS-087
                </p>
              </div>

              <div className="space-y-3">
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  Issue Date
                </p>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.black1,
                  }}
                >
                  2024-01-12
                </p>
              </div>
              <div className="space-y-3">
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  Due Date
                </p>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.black1,
                  }}
                >
                  2024-02-02
                </p>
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
                  B-07
                </p>
              </div>
            </div>

            <div className="flex justify-end mt-2">
              <button
                onClick={onReview}
                className="inline-flex items-center gap-2  hover:opacity-90 text-white px-5 py-2 rounded-lg text-sm font-medium transition-opacity"
                style={{
                  ...FONTS.section_column3,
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
export default ActiveBookCard