import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchBookReviewsData } from "../../features/browseBooks/thunks/bookReviewsThunk";
import star from "../../assets/star.png"
import star1 from "../../assets/star1.png"
import { toggleReviewLikeData } from "../../features/browseBooks/thunks/likeCountThunk";
import { jwtDecode } from "jwt-decode";
import thumbBlack from "../../assets/thumps_up_black.png";
import thumbWhite from "../../assets/thumbs-up_white.png";

const ReviewPopup = ({ book, onClose }: any) => {

  const dispatch = useAppDispatch();
  const { bookReviews, reviewsLoading } = useAppSelector((state) => state.getReview);
  console.log("from review popup for names? :", bookReviews);
  console.log("review count :", bookReviews);
  const token = localStorage.getItem("authToken");
  const userId = token? (jwtDecode(token) as any).userId: null;

  useEffect(() => {
    if(book?._id) {
      dispatch(fetchBookReviewsData(book._id));
    }
  }, [book?._id]);

  const toggleLike = (reviewId: string) => {
    dispatch(toggleReviewLikeData(reviewId));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-center items-center">
      
      <div className="relative bg-white rounded-xl w-[95%] sm:w-[600px] lg:w-[700px] max-h-[85vh] flex flex-col overflow-hidden">
        
        <div className="sticky top-0 z-10 bg-white border-b px-4 py-3 flex justify-between items-center">
          <h2 className="text-base sm:text-lg font-bold">Reviews</h2>

          <button
            onClick={onClose}
            className="text-xl sm:text-2xl font-bold text-gray-600 hover:text-red-500 transition"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto px-4 py-3">
          {reviewsLoading ? (
            <p>Loading...</p>
          ) : bookReviews.length === 0 ? (
            <p>No reviews found</p>
          ) : null}

          {bookReviews.map((reviews) => (
            <div key={reviews._id} className="border-b py-3">
              
              <p className="font-semibold text-sm sm:text-base">
                {reviews.memberName}
              </p>

              <p className="text-xs sm:text-sm text-gray-500">
                {reviews.reviewTitle}
              </p>

              <div className="flex items-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <img 
                    key={i}
                    className="w-3 h-3 sm:w-4 sm:h-4"
                    src={i < Math.round(reviews.rating || 0) ? star : star1}
                  />
                ))}

                <span className="ml-2 text-xs sm:text-sm text-gray-500">
                  {reviews.rating || 0}
                </span>
              </div>

              <p className="text-xs sm:text-sm mt-1">
                {reviews.review}
              </p>

              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => toggleLike(reviews._id)}
                  className="flex items-center justify-center p-1 sm:p-2 rounded-full active:scale-95 transition"
                >
                  <img
                    className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
                    src={ reviews?.likedBy?.some((id: any) => id?.toString() === userId)
                        ? thumbBlack : thumbWhite}
                    alt="like"
                  />
                </button>

                <span className="text-xs sm:text-sm md:text-base">
                  {reviews?.likeCount ?? 0}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ReviewPopup;