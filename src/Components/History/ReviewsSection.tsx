import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import star from "../../assets/star.png";
import star1 from "../../assets/star1.png";
import eye from "../../assets/eye.png";
import edit from "../../assets/edit.png";
import tick from "../../assets/tick.png";

interface Props {
  onViewReview: () => void;
  onEditReview: () => void;
}

const ReviewsSection = ({ onViewReview, onEditReview }: Props) => {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((_, index) => (
        <div
          key={index}
          className=" rounded-xl border-t-[1.17px] border-t-[#E9D4FF]  p-4 sm:p-5 shadow-sm w-full"
          style={{
            ...FONTS.overdue_sub3,
            color: COLORS.black2,
            background: BACKGROUND.bg_historycard,
          }}
        >
          <h3
            className="text-sm sm:text-base font-semibold text-gray-800"
            style={{
              ...FONTS.Request,
              color: COLORS.black1,
            }}
          >
            The Pragmatic Programmer
          </h3>
          <p
            className=" sm:text-sm mb-2"
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.sub_head,
            }}
          >
            by Author
          </p>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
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
              style={{
                ...FONTS.cardsub_heading,
                color: COLORS.gray,
              }}
            >
              2023-11-29
            </span>
            <span
              className="text-xs   px-2 py-0.5 rounded-full"
              style={{
                ...FONTS.histort_home,
                color: COLORS.green2,
                background: BACKGROUND.bg_active,
              }}
            >
              Published
            </span>
          </div>

          <div className="bg-white border-t-[1.17px] border-t-[#E9D4FF] p-3 sm:p-4 rounded-md mb-3">
            <p
              className=" mb-1"
              style={{
                ...FONTS.Request,
                color: COLORS.black1,
              }}
            >
              An Absolute Must-Read Fot every Developer!
            </p>
            <p
              style={{
                ...FONTS.historypara,
                color: COLORS.black2,
              }}
            >
              This Book fundamentally Changed How I Approach software
              Development.The practical Advice Ans timeless Principal
              Invaluable.Every Chapter OfferAntionaut use daily in my work
            </p>
          </div>

          <div
            className="flex items-center gap-2 mb-3"
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.green1,
            }}
          >
            <img src={tick} className="w-3 h-3" alt="tick" />
            You recommended this book
          </div>

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <button
              onClick={onViewReview}
              className="px-4 py-2 0 hover:bg-purple-700  rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.white,
                background: BACKGROUND.bg_purple,
              }}
            >
              <img src={eye} className="w-3 h-3" alt="view" />
              View Full Review
            </button>
            <button
              onClick={onEditReview}
              className="bg-gray-200 hover:bg-gray-300 text-gray-600 text-xs px-4 py-2 rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.black2,
                background: BACKGROUND.bg_dark_gray,
              }}
            >
              <img src={edit} className="w-3 h-3" alt="edit" />
              Edit
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewsSection;
