import warningicon from "../../assets/warningicon.png";
import book2 from "../../assets/book2.png";
import close from "../../assets/close.png";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import review from "../../assets/review.png";

type Book = {
  title: string;
  locationTag: string;
  locationColor: string;
};

type Props = {
  onView: () => void;
};

function OverdueBookCard({ onView }: Props) {
  const Books: Book[] = [
    {
      title: "You Don't Know JS",
      locationTag: "Home",
      locationColor: "bg-blue-100 text-blue-600",
    },
    {
      title: "You Don't Know JS",
      locationTag: "Home",
      locationColor: "bg-blue-100 text-blue-600",
    },
    {
      title: "You Don't Know JS",
      locationTag: "In-Library",
      locationColor: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    // <div className="space-y-5">
    //   {Books.map((book, index) => (
    //     <div
    //       key={`overdue-${index}`}
    //       className="rounded-xl p-4 sm:p-5 space-y-4"
    //       style={{
    //         background: BACKGROUND.bg_litegray,
    //       }}
    //     >
    //       <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
    //         <div className="space-y-2">
    //           <div className="flex flex-wrap items-center gap-2">
    //             <h2
    //               className="text-base sm:text-lg"
    //               style={{
    //                 ...FONTS.section_head,
    //                 color: COLORS.black1,
    //               }}
    //             >
    //               {book.title}
    //             </h2>

    //             <span
    //               className={`px-2.5 py-1 rounded-full ${book.locationColor}`}
    //               style={{
    //                 ...FONTS.overdue_sub4,
    //                 color: COLORS.locationtaghome,
    //                 background: BACKGROUND.bg_home,
    //               }}
    //             >
    //               {book.locationTag}
    //             </span>

    //             <span
    //               className="px-2.5 py-1 text-xs rounded-full"
    //               style={{
    //                 ...FONTS.overdue_sub4,
    //                 color: COLORS.red,
    //                 background: BACKGROUND.bg_overdue,
    //               }}
    //             >
    //               Overdue
    //             </span>

    //             <span
    //               className="px-2.5 py-1 text-xs rounded-full"
    //               style={{
    //                 ...FONTS.overdue_sub4,
    //                 color: COLORS.red,
    //                 background: BACKGROUND.bg_overdue,
    //               }}
    //             >
    //               11 days overdue
    //             </span>

    //             <span
    //               className="px-2.5 py-1 text-xs rounded-full"
    //               style={{
    //                 ...FONTS.overdue_sub5,
    //                 color: COLORS.red,
    //                 background: BACKGROUND.bg_overdue,
    //               }}
    //             >
    //               Fine: ₹55
    //             </span>
    //           </div>

    //           <p
    //             className="text-sm text-gray-500"
    //             style={{
    //               ...FONTS.section_column2,
    //               color: COLORS.sub_head,
    //             }}
    //           >
    //             by Gang of Four
    //           </p>
    //         </div>

    //         <div className="flex gap-2 sm:gap-3 w-full md:w-auto">
    //           <button
    //             onClick={onView}
    //             className="flex-1 md:flex-none hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
    //             style={{
    //               background: BACKGROUND.bg_red,
    //             }}
    //           >
    //             Pay Fine ₹55
    //           </button>

    //           <button className="flex-1 md:flex-none shadow-[inset_0_0_7px_#00000059] hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
    //             View Details
    //           </button>
    //         </div>

    //       </div>
    //     </div>
    //   ))}

    // </div>

    <div className="space-y-5">
      {Books.map((book, index) => (
        <div
          key={`overdue-${index}`}
          className=" box-shadow: 0px 0px 4px 0px #00000040 inset;
rounded-xl p-4 sm:p-5 space-y-4"
          style={{
            background: BACKGROUND.bg_litegray,
          }}
        >
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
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
                  className={`px-2.5 py-1  rounded-full  box-shadow: 0px 0px 7px 0px #4F39F640 inset
                    ${book.locationColor}`}
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.locationtaghome,
                    background: BACKGROUND.bg_home,
                  }}
                >
                  {book.locationTag}
                </span>
                <span
                  className="px-2.5 py-1 text-xs rounded-full  whitespace-nowrap box-shadow: 0px 0px 7px 0px #4F39F640 inset"
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.red,
                    background: BACKGROUND.bg_overdue,
                  }}
                >
                  Overdue
                </span>
                <span
                  className="px-2.5 py-1 text-xs rounded-full  whitespace-nowrap  box-shadow: 0px 0px 7px 0px #4F39F640 inset"
                  style={{
                    ...FONTS.overdue_sub4,
                    color: COLORS.red,
                    background: BACKGROUND.bg_overdue,
                  }}
                >
                  11 days overdue
                </span>
                <span
                  className="px-2.5 py-1 text-xs rounded-full  whitespace-nowrap  box-shadow: 0px 0px 7px 0px #4F39F640 inset"
                  style={{
                    ...FONTS.overdue_sub5,
                    color: COLORS.red,
                    background: BACKGROUND.bg_overdue,
                  }}
                >
                  Fine: ₹55
                </span>
              </div>
              <p
                className="text-sm text-gray-500"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sub_head,
                }}
              >
                by Gang of Four
              </p>
            </div>

            <div className="flex gap-2 sm:gap-3 w-full md:w-auto">
              <button
                onClick={onView}
                className="flex-1 md:flex-none  hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  background: BACKGROUND.bg_red,
                }}
              >
                Pay Fine ₹55
              </button>
              <button className="flex-1 md:flex-none shadow-[inset_0_0_7px_#00000059] hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                View Details
              </button>
            </div>
          </div>

        
          <div
            className="flex items-start gap-5  border-2 border-red-300 rounded-lg p-3 "
            style={{
              background: BACKGROUND.bg_litepink,
            }}
          >
            <img src={warningicon} alt="alert" className="w-5 h-5 mt-0.5" />
            <div
              style={{
                ...FONTS.section_column2,
              }}
            >
              <p
                className="space-y-3"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.alertoverdue_popup,
                }}
              >
                Book Overdue!
              </p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.dark_red,
                }}
              >
                {" "}
                Please return immediately. Fine: ₹55 (₹5/day × 11 days)
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 ">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2 gap-x-6 text-sm mt-4">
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
                    ...FONTS.section_column2,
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
                    ...FONTS.section_column2,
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
                    ...FONTS.section_column2,
                    color: COLORS.red,
                  }}
                >
                  2024-02-02
                </p>
              </div>
              <div className="space-y-3  space-x-15 ">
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
                    ...FONTS.section_column2,
                    color: COLORS.black1,
                  }}
                >
                  B-07
                </p>
              </div>
            </div>

            <button
              className="inline-flex items-center gap-2  hover:opacity-90  px-5 py-2 rounded-lg text-sm font-medium self-start sm:self-center transition-opacity"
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

export default OverdueBookCard;
