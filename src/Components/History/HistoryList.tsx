import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import star from "../../assets/star.png";
import star1 from "../../assets/star1.png";
import tick from "../../assets/tick.png";
import review from "../../assets/review.png";

interface Props {
  onView: () => void;
  onBorrow: () => void;
  onReview: () => void;
}

 const HistoryList = ({ onView, onBorrow, onReview }: Props) => {
  return (
    <div className="-mx-6 md:-mx-8 space-y-4">
      {[1, 2, 3].map((_, index) => (
        <div
          key={index}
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
                  {index === 0
                    ? "The Pragmatic Programmer"
                    : index === 1
                      ? "Code Complete"
                      : "Working Effectively with Legacy Code"}
                </h3>
                <span
                  className="px-5 py-0.5 text-xs  ml-9  rounded-full whitespace-nowrap"
                  style={{
                    ...FONTS.histort_home,
                    color: COLORS.locationtaghome,
                    background: BACKGROUND.bg_home_history,
                  }}
                >
                  Home
                </span>

                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <img
                      key={i}
                      src={i < (index === 0 ? 4 : 3) ? star : star1}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                      alt="star"
                    />
                  ))}
                </div>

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
              </div>

              <p
                className=" sm:text-sm "
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.information_subhead,
                }}
              >
                by Author Name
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
                    HIST-089
                  </p>
                </div>
                <div className="space-y-3">
                  <p
                    style={{
                      ...FONTS.cardsub_heading,
                      color: COLORS.gray,
                    }}
                  >
                    Borrowed
                  </p>
                  <p
                    className=" sm:text-sm  mt-1 font-medium"
                    style={{
                      ...FONTS.overdue_sub3,
                      color: COLORS.black1,
                    }}
                  >
                    2023-12-01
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
                    2023-12-20
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-3 w-full lg:w-auto">
              <div className="flex flex-col sm:flex-row gap-2 w-full">
                <button
                  onClick={onView}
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
                  onClick={onBorrow}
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
                onClick={onReview}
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
export default HistoryList