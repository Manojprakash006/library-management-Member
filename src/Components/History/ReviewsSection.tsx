import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import goldStar from "../../assets/star.png";
import star1 from "../../assets/star1.png";
import eye from "../../assets/eye.png";
import edit from "../../assets/edit.png";
import tick from "../../assets/tick.png";
import { getMyReviewsThunk } from "../../features/history/thunks/getMyReviewThunk";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect } from "react";
import mrReviewIcon from "../../assets/myReviewIcon.png";
import { FONTWEIGHT } from "../../UiConstants/constantRegister";

interface Props {
  onViewReview: (review: any) => void;
  onEditReview: (review: any) => void;
}

const ReviewsSection = ({ onViewReview, onEditReview }: Props) => {

  const dispatch = useAppDispatch();
  const { myReviews } = useAppSelector((state) => state.getMyReview);


  useEffect(() => {
    dispatch(getMyReviewsThunk());
  }, [dispatch]);

  if(!myReviews || myReviews.length === 0) {
    return <p>No reviews found</p>
  }

  return (
    <>
      <div className="bg-linear-to-r from-[#FAF5FF] to-[#FDF2F8] rounded-t-2xl mb-4 sm:mb-5 border-[#F3F4F6] border p-3 sm:p-4 md:p-5">
        <div className="flex gap-2 sm:gap-3 items-center">
          <img src={mrReviewIcon} alt="History Icon" className="w-4 h-4 sm:w-5 sm:h-5" />
          <h1
            style={{ ...FONTWEIGHT[700] }}
            className="font-bold text-base sm:text-lg md:text-xl leading-6 sm:leading-7"
          >
            My Reviews <span>({myReviews.length})</span>
          </h1>
        </div>
      </div>

      <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1 custom-scrollbar">
        {myReviews?.map((review: any, index: number) => { 
          return  (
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
              className="text-sm sm:text-base "
              style={{
                ...FONTS.Request,
                color: COLORS.black1,
              }}
            >
              {review.bookId?.title}
            </h3>
            <p
              className=" sm:text-sm mb-2"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.sub_head,
              }}
            >
              by {review.bookId?.author}
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
              <div className="flex items-center gap-2">
                {[1,2,3,4,5].map((star) => (
                  <img key={star} 
                  src={star <= (review?.rating || 0) ? goldStar : star1} className="w-4 h-4" alt="star" />
                ))}
              </div>

              <span
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                {new Date(review.createdAt).toLocaleDateString()}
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
                {review.reviewTitle}
              </p>
              <p
                style={{
                  ...FONTS.historypara,
                  color: COLORS.black2,
                }}
              >
                {review.review}
              </p>
            </div>

            {review.recommended ? (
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
              ) : (
                <div
                  className="flex items-center gap-2 mb-3"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: "red"
                  }}
                >
                  <img src={tick} className="w-3 h-3" alt="tick" />
                  You didn't recommended this book
                </div>
                )
            }

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                onClick={() => onViewReview(review)}
                className="px-4 py-2 0 hover:bg-purple-700 cursor-pointer rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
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
                onClick={() => onEditReview(review)}
                className="bg-gray-200 cursor-pointer hover:bg-gray-300 text-gray-600 text-xs px-4 py-2 rounded-md flex items-center justify-center gap-1 whitespace-nowrap transition-colors w-full sm:w-auto"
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
        )})}
      </div>
    </>
  );
};

export default ReviewsSection;
