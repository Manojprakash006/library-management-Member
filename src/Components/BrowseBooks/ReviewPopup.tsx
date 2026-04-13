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
      <div className="relative z-50 bg-white p-5 rounded-xl w-[90%] sm:w-[600px] lg:w-[700px] max-h-[80vh] overflow-y-auto">
        <h2 className="text-lg font-bold mb-4 underline">Reviews</h2>

        {reviewsLoading ? (
          <p>Loading...</p>
        ) : bookReviews.length === 0 ? (
          <p>No reviews found</p>
        ) : null}

        {bookReviews.map((reviews) => (

          <div key={reviews._id} className="border-b py-3">
            <p className="font-semibold">{reviews.memberName}</p>
            <p className="text-sm text-gray-500">{reviews.reviewTitle}</p>

            <div className="flex items-center mt-1">
              {[...Array(5)].map((_, i) => (
                <img 
                key={i}
                className="w-4 h-4"
                src={i < Math.round(reviews.rating || 0) ? star : star1}
                />
              ))}
              <span className="ml-2 text-sm text-gray-500">
                {reviews.rating || 0}
              </span>
            </div>

            <p className="text-sm mt-1">{reviews.review}</p>

            <div className="flex items-center gap-2 sm:gap-2">
              <button
                onClick={() => toggleLike(reviews._id)}
                className="flex items-center justify-center p-1 sm:p-2 rounded-full active:scale-95 transition"
              >
                <img
                  className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
                  src={ reviews?.likedBy?.some((id: any) => id?.toString() === userId)
                      ? thumbBlack : thumbWhite
                  }
                  alt="like"
                />
              </button>

              <span className="text-xs sm:text-sm md:text-base"> {reviews?.likeCount ?? 0} </span>
            </div>
          </div>
        ))}

        <button
          onClick={onClose}
          className="mt-4 bg-red-500 text-white px-3 py-1 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ReviewPopup;