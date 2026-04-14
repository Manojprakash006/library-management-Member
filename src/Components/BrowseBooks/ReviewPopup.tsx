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
      dispatch(fetchBookReviewsData(book._id));``
    }
  }, [book?._id]);

  const toggleLike = (reviewId: string) => {
    dispatch(toggleReviewLikeData(reviewId));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm flex justify-center items-center px-2">
      
      <div className="relative bg-white/95 backdrop-blur-md rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b px-5 py-4 flex justify-between items-center">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 tracking-wide">
            Reviews
          </h2>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-100 text-gray-600 hover:text-red-500 transition"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4 space-y-4">
          
          {reviewsLoading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : bookReviews.length === 0 ? (
            <p className="text-center text-gray-500">No reviews found</p>
          ) : null}

          {bookReviews.map((reviews) => (
            
            <div
              key={reviews._id}
              className="bg-white rounded-xl p-4 shadow-sm border hover:shadow-md transition"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                <p className="font-semibold text-gray-800 text-sm sm:text-base">
                  {(reviews.memberName.toUpperCase())}
                </p>

                <p className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-0">
                  {reviews.reviewTitle}
                </p>
              </div>

              <div className="flex items-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-200 hover:scale-110"
                    src={i < Math.round(reviews.rating || 0) ? star : star1}
                  />
                ))}

                <span className="ml-2 text-xs sm:text-sm text-gray-500">
                  {reviews.rating || 0}
                </span>
              </div>

              <p className="text-sm text-gray-700 mt-2 leading-relaxed">
                {reviews.review}
              </p>

              <div className="flex items-center justify-end mt-3 gap-2">
                <button
                  onClick={() => toggleLike(reviews._id)}
                  className="flex items-center gap-1 px-2 py-1 rounded-full hover:bg-gray-100 active:scale-95 transition"
                >
                  <img
                    className="w-4 h-4 sm:w-5 sm:h-5"
                    src={
                      reviews?.likedBy?.some((id: any) => id?.toString() === userId)
                        ? thumbBlack
                        : thumbWhite
                    }
                    alt="like"
                  />
                  <span className="text-xs sm:text-sm text-gray-600">
                    {reviews?.likeCount ?? 0}
                  </span>
                </button>
              </div>
            </div>

          ))}
        </div>

      </div>
    </div>
  );
};

export default ReviewPopup;