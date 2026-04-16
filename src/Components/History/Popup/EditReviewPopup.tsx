import { useState } from "react";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import reviewIcon from "../../../assets/review.png";
import request from "../../../assets/request.png";
import star from "../../../assets/star.png";
import tick from "../../../assets/tick.png";
import alerticon1 from "../../../assets/alerticon1.png";
import close from "../../../assets/close.png";
import { updateReviewThunk } from "../../../features/history/thunks/editReviewThunk";
import { useAppDispatch } from "../../../store/hooks";
import toast from "react-hot-toast";

interface Props {
  book: any;
  review: any;
  onClose: () => void;
  onSave: () => void;
}

const EditReviewPopup = ({ onClose, onSave, review, book }: Props) => {

  const dispatch = useAppDispatch();

  const [isEditing, setIsEditing] = useState(true);
  const [rating, setRating] = useState(review.rating || 0);
  const [title, setTitle] = useState(review.reviewTitle || "");
  const [reviewText, setReviewText] = useState(review.review || "");

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-175 rounded-xl overflow-hidden mx-4 flex flex-col max-h-[60vh]">
        <div
          className="px-5 sm:px-6 py-4 flex justify-between items-center"
          style={{ background: BACKGROUND.bg_his_pop2 }}
        >
          <div className="flex items-center gap-3">
            <div className="bg-[linear-gradient(135deg,#00A63E_0%,#009966_100%)] p-2 rounded-full">
              <img src={reviewIcon} className="w-4 h-4" />
            </div>
            <div>
              <h2
                className="font-semibold"
                style={{ ...FONTS.sub_head, color: COLORS.black1 }}
              >
                Your Review
              </h2>
              <p style={{ ...FONTS.overdue_sub3, color: COLORS.black2 }}>
                Review submitted on {review.createdAt ? new Date(review.createdAt).toLocaleDateString() :
                  "(No Date available)"}
              </p>
            </div>
          </div>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 overflow-y-auto flex-1">
          <div
            className="border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-center gap-4"
            style={{ background: BACKGROUND.bg_his_pop3 }}
          >
            <div
              className="p-3 rounded-lg"
              style={{ background: BACKGROUND.bg_blue }}
            >
              <img src={request} className="w-5 h-5" />
            </div>

            <div>
              <p style={{ ...FONTS.Request, color: COLORS.black1 }}>
                {book?.bookId?.title}
              </p>
              <p style={{ ...FONTS.overdue_sub3, color: COLORS.black2 }}>
                {book?.bookId?.author}
              </p>
              <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                Read: {book.issueDate ? new Date(book.issueDate).toLocaleDateString() : "N/A"} - 
                {book.returnDate ? new Date(book.returnDate).toLocaleDateString() : "N/A"}
              </p>
            </div>
          </div>

          <div
            className="border-[1.17px] border-[#FFF085] rounded-lg p-4"
            style={{ background: BACKGROUND.bg_lightyellow }}
          >
            <p
              className="mb-2"
              style={{ ...FONTS.cardheading, color: COLORS.black2 }}
            >
              Your Rating
            </p>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <img
                  key={num}
                  src={star}
                  onClick={() => isEditing && setRating(num)}
                  className={`w-5 h-5 ${
                    num <= rating ? "opacity-100" : "opacity-30"
                  } ${isEditing ? "cursor-pointer" : ""}`}
                />
              ))}
              <span className="font-semibold text-yellow-600">{rating}/5</span>
            </div>
          </div>

          <div className="bg-[#F9FAFB] border-[1.17px] border-[#E5E7EB] rounded-lg p-4">
            <p
              className="mb-1"
              style={{ ...FONTS.cardheading, color: COLORS.black2 }}
            >
              Review Title
            </p>

            {isEditing ? (
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-transparent outline-none border-none"
                style={{ ...FONTS.Request, color: COLORS.black1 }}
              />
            ) : (
              <p style={{ ...FONTS.Request, color: COLORS.black1 }}>{title}</p>
            )}
          </div>

          <div className="bg-white border-[1.17px] border-[#E9D4FF] rounded-lg p-4">
            <p style={{ ...FONTS.cardheading, color: COLORS.black2 }}>
              Your Review
            </p>

            {isEditing ? (
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows={4}
                className="w-full bg-transparent outline-none border-none resize-none mt-1"
                style={{ ...FONTS.historypara, color: COLORS.black2 }}
              />
            ) : (
              <p style={{ ...FONTS.historypara, color: COLORS.black2 }}>
                {reviewText}
              </p>
            )}
          </div>

          {review.recommended ? (
            <div
              className=" border-[1.17px] border-[#B9F8CF] rounded-lg p-4 flex items-start gap-3"
              style={{
                background: BACKGROUND.bg_lightgreen3,
              }}
            >
              <img src={tick} className="w-5 h-5 mt-1 shrink-0" alt="tick" />
              <div>
                <p
                  style={{
                    ...FONTS.cardheading,
                    color: COLORS.green3,
                  }}
                >
                  You recommended this book
                </p>
                <p
                  style={{
                    ...FONTS.cardsub_heading,
                    color: COLORS.green,
                  }}
                >
                  You marked this book as recommended to other readers
                </p>
              </div>
            </div>
          ) : (
            <div
              className=" border-[1.17px] border-[#B9F8CF] rounded-lg p-4 flex items-center gap-3"
              style={{
                background: BACKGROUND.bg_lightgreen3,
              }}
            >
              <img src={tick} className="w-5 h-5 mt-1 shrink-0" alt="tick" />
              <div>
                <p
                  style={{
                    ...FONTS.cardheading,
                    color: "red",
                  }}
                >
                  You didn't recommended this book
                </p>
              </div>
            </div>
          )}

          <div
            className="border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-start gap-3"
            style={{ background: BACKGROUND.bg_lightblue3 }}
          >
            <img src={alerticon1} className="w-5 h-5 mt-1" />
            <div>
              <p style={{ ...FONTS.overdue_sub3, color: COLORS.blue_text2 }}>
                Review Status: Published
              </p>
              <p style={{ ...FONTS.cardsub_heading, color: COLORS.blue }}>
                Your review is visible to other library members.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-md cursor-pointer"
              style={{
                ...FONTS.overdue_sub3_pop,
                background: BACKGROUND.bg_dark_gray,
                color: COLORS.black2,
              }}
            >
              Close
            </button>

            {isEditing ? (
              <button
                onClick={ async () => {
                  setIsEditing(false);

                  await dispatch(
                    updateReviewThunk({
                      reviewId: review._id,
                      data: {
                        rating,
                        reviewTitle: title,
                        review: reviewText,
                      },
                    })
                  );
                  toast.success("Review updated sucessfully")
                  onSave();
                }}
                className="flex-1 py-2.5 rounded-md cursor-pointer"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  background: BACKGROUND.bg_his_pop4,
                  color: COLORS.white,
                }}
              >
                Save Review
              </button>
            ) : (
              <button
                onClick={async() => {
                  setIsEditing(true);

                  await dispatch(updateReviewThunk({
                    reviewId: review._id,
                    data: {
                      rating,
                      reviewTitle: title,
                      review: reviewText
                    }
                  }));
                  onSave();
                }}
                className="flex-1 py-2.5 rounded-md cursor-pointer"
                style={{
                  ...FONTS.overdue_sub3_pop,
                  background: BACKGROUND.bg_his_pop4,
                  color: COLORS.white,
                }}
              >
                Edit Review
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditReviewPopup;