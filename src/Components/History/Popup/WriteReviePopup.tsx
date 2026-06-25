import review from "../../../assets/review.png";
import close from "../../../assets/close.png";
import book2 from "../../../assets/book2.png";
import whitestar from "../../../assets/whitestar.png";
import reviewStar from "../../../assets/star.png";
import send from "../../../assets/send.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";
import { createReviewThunk } from "../../../features/myBooks/thunks/createReviewThunk";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";

type Props = {
  book: any;
  onClose: () => void;
  onSubmit: () => void;
};

export default function WriteReviewPopup({
  onClose,
  onSubmit,
  book,
}: Props) {

  const dispatch = useAppDispatch();
  const loading = useAppSelector((state) => state.review.loading);

  const [title, setTitle] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [recommended, setRecommended] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    if(!loading) {
      setTitle("");
      setReviewText("");
      setRecommended(false);
    }
  }, [loading]);

  const handleSubmit = async () => {
    if (!rating) {
      toast.error("Please select rating");
      return;
    }

    if (!title || !reviewText) {
      toast.error("Please fill all fields");
      return;
    }

    if (reviewText.length < 10 ) {
      toast.error("Minimum 10 character length required to submit the review");
      return;
    }

    try {
      const token = localStorage.getItem("authToken");

      if (!token) {
        toast.error("User not authenticated");
        return;
      }

      const decoded: any = jwtDecode(token);
      const memberId = decoded.userId;

      if (!book.bookId) {
        toast.error("Book information is missing");
        return;
      }

      const payload = {
        bookId: book.bookId._id,
        memberId,
        rating,
        reviewTitle: title,
        review: reviewText,
        recommended,
      };

      const resultAction = await dispatch(createReviewThunk(payload));

      if (createReviewThunk.fulfilled.match(resultAction)) {
        toast.success("Review submitted successfully");

        onSubmit(); 
      } else {
        const errorMessage =
          (resultAction.payload as any)?.message || resultAction.payload || "Something went wrong";

        toast.error(String(errorMessage));
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  return (
   

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg max-h-[60vh] flex flex-col mx-auto">
        <div
          className="flex items-center justify-between  px-5 py-4"
          style={{
            background: BACKGROUND.bg_renew,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8  rounded-full flex items-center justify-center"
              style={{
                background: BACKGROUND.bg_purple,
              }}
            >
              <img src={review} className="w-4 h-4" alt="review" />
            </div>
            <div>
              <h2
                className="text-lg font-semibold"
                style={{
                  ...FONTS.page_heading,
                  color: COLORS.black1,
                }}
              >
                Write a Review
              </h2>
              <p
                style={{
                  ...FONTS.section_subhead1,
                  color: COLORS.black1,
                }}
              >
                Share your thoughts about this book
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <img src={close} className="w-4 h-4" alt="close" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto custom-scrollbar">
          <div
            className="flex items-center gap-3 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-lg p-4 bg-blue-50"
            style={{
              background: BACKGROUND.bg_lightblue2,
            }}
          >
            <img src={book2} className="w-7 h-7 mb-8" alt="book" />
            <div>
              <p
                className="font-semibold"
                style={{
                  ...FONTS.sub_head,
                  color: COLORS.black1,
                }}
              >
                {typeof book.bookId === "string" ? "Book" : book.bookId.title || "No Title"}
              </p>
              <p className="text-xs text-gray-500">{book?.bookId?.author || "Unknown"}</p>
              <p className="text-xs text-gray-400">Issue Date: { book?.issueDate? new Date(book.issueDate).toISOString().split("T")[0] : "N/A"}</p>
            </div>
          </div>

          <div>
            <p
              className=" mb-2"
              style={{
                ...FONTS.section_column3,
                color: COLORS.black2,
              }}
            >
              Your Rating
            </p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <img
                  key={star}
                  src={star <= rating ? reviewStar : whitestar}
                  onClick={() => setRating(star)}
                  className="w-6 h-6 cursor-pointer"
                  alt="star"
                />
              ))}
            </div>
            <p
              className=" mt-1"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              Click stars to rate (1-5 stars)
            </p>
          </div>

          <div>
            <p
              className=" mb-2"
              style={{
                ...FONTS.section_column3,
                color: COLORS.black2,
              }}
            >
              Review Title *
            </p>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Sum up your experience in a few words..."
              className="w-full shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <p
              className=" mb-2"
              style={{
                ...FONTS.section_column3,
                color: COLORS.black2,
              }}
            >
              Your Review *
            </p>
            <textarea
              rows={4}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="What did you think about this book? Share your honest opinion to help other readers..."
              className="w-full shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <p
              className="text-xs text-gray-400 mt-1"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              Minimum 50 characters (Current: 0)
            </p>
          </div>

          <div className="flex items-start gap-2">
            <input 
              type="checkbox" 
              className="mt-1"
              checked = {recommended}
              onChange={(e) => setRecommended(e.target.checked)} />
            <div>
              <p
                className="text-sm font-medium"
                style={{
                  ...FONTS.Request,
                  color: COLORS.black,
                }}
              >
                I would recommend this book to others
              </p>
              <p
                className="text-xs text-gray-400"
                style={{
                  ...FONTS.overdue_sub6,
                  color: COLORS.gray4,
                }}
              >
                Check this if you think others would enjoy reading this book
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-300 rounded-lg p-4 text-sm text-purple-700">
            <p
              className="font-semibold mb-1"
              style={{
                ...FONTS.section_column2,
                color: COLORS.text_blue2,
              }}
            >
              Review Guidelines
            </p>
            <ul
              className="list-disc pl-5 space-y-1 text-xs"
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.sf_blue,
              }}
            >
              <li>Be respectful and constructive in your feedback</li>
              <li>Avoid spoilers or reveal major plot points</li>
              <li>Focus on your reading experience and opinions</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-4 p-6 pt-0">
          <button
            onClick={onClose}
            className="w-1/2 border cursor-pointer border-[#99A1AF] hover:bg-gray-50 rounded-lg py-2 "
            style={{
              ...FONTS.section_column2,
            }}
          >
            Cancel
          </button>
          <button
            disabled = {loading}
            onClick={handleSubmit}
            className="w-1/2  hover:bg-blue-700 cursor-pointer rounded-lg py-2 flex items-center justify-center gap-2  transition-colors"
            style={{
              ...FONTS.Request,
              color: COLORS.white,
              background: BACKGROUND.bg_purple,
            }}
          >
            <img src={send} alt="review" className="w-4 h-4" />
            {loading? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </div>
    </div>
  );
}

