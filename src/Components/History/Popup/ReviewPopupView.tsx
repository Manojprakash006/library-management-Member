import { FONTS,COLORS,  BACKGROUND } from "../../../UiConstants";
import close from "../../../assets/close.png";
import type {BookInfo} from "../../../DataTypes/type"
import goldStar from "../../../assets/star.png";
import star1 from "../../../assets/star1.png";
import tick from "../../../assets/tick.png";
import reviewIcon from "../../../assets/review.png";
import request from "../../../assets/request.png";
import alerticon1 from "../../../assets/alerticon1.png";

interface Props {
  book: BookInfo;
  review: any;
  onClose: () => void;
  onEdit: () => void;
}

const ReviewPopupView = ({ onClose, onEdit, book, review }: Props) => {

  if(!review) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/50">
        <div className="bg-white p-5 rounded">No review found</div>
        <button className="text-white bg-red-500 p-5 rounded-lg" onClick={onClose}>Close</button>
      </div>
    )
  }
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      
      <div className="bg-white w-full max-w-lg rounded-xl overflow-hidden mx-4 flex flex-col max-h-[90vh]">
        <div
          className="bg-green-100 px-5 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0"
          style={{
            background: BACKGROUND.bg_his_pop2,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="bg-[linear-gradient(135deg,#00A63E_0%,#009966_100%)] p-2 rounded-full">
              <img src={reviewIcon} className="w-4 h-4" alt="review" />
            </div>
            <div>
              <h2
                className=" font-semibold text-base sm:text-lg"
                style={{
                  ...FONTS.sub_head,
                  color: COLORS.black1,
                }}
              >
                Your Review
              </h2>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                Review submitted on {review.createdAt ? new Date(review.createdAt).toLocaleDateString() :
                  "(No Date available)"}
              </p>
            </div>
          </div>

          <button onClick={onClose} className="text-gray-500 ">
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1 custom-scrollbar">
          <div
            className="border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-center gap-4"
            style={{
              background: BACKGROUND.bg_his_pop3,
            }}
          >
            <div
              className=" p-3 rounded-lg shrink-0"
              style={{
                background: BACKGROUND.bg_blue,
              }}
            >
              <img src={request} className="w-5 h-5" alt="book" />
            </div>
            <div className="min-w-0">
              <p
                className="font-semibold text-gray-800 truncate"
                style={{
                  ...FONTS.Request,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.title}
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black2,
                }}
              >
                {book?.bookId?.author}
              </p>
              <p
                className="text-xs text-gray-400"
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Read : {book.issueDate ? new Date(book.issueDate).toLocaleDateString() : "N/A"} - 
                {book.returnDate ? new Date(book.returnDate).toLocaleDateString() : "N/A"}
              </p>
            </div>
          </div>

          <div
            className=" border-[1.17px] border-[#FFF085] rounded-lg p-4"
            style={{
              background: BACKGROUND.bg_lightyellow,
            }}
          >
            <p
              className=" mb-2"
              style={{
                ...FONTS.cardheading,
                color: COLORS.black2,
              }}
            >
              Your Rating
            </p>
            <div className="flex items-center gap-2">
              {[1,2,3,4,5].map((star) => (
                <img key={star} 
                src={star <= (review?.rating || 0) ? goldStar : star1} className="w-5 h-5" alt="star" />
              ))}
            </div>
          </div>

          <div className="bg-[#F9FAFB] border-[1.17px] border-[#E5E7EB] rounded-lg p-4">
            <p
              className=" mb-1"
              style={{
                ...FONTS.cardheading,
                color: COLORS.black2,
              }}
            >
              Review Title
            </p>
            <p
              style={{
                ...FONTS.Request,
                color: COLORS.black1,
              }}
            >
              {review?.reviewTitle}
            </p>
          </div>

          <div className="bg-white border-[1.17px] border-[#E9D4FF] rounded-lg p-4">
            <p
              style={{
                ...FONTS.cardheading,
                color: COLORS.black2,
              }}
            >
              Your Review
            </p>
            <p
              style={{
                ...FONTS.historypara,
                color: COLORS.black2,
              }}
            >
              {review?.review}
            </p>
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
            className=" border-[1.17px] border-[#BEDBFF] rounded-lg p-4 flex items-start gap-3"
            style={{
              background: BACKGROUND.bg_lightblue3,
            }}
          >
            <img
              src={alerticon1}
              className="w-5 h-5 mt-1 shrink-0"
              alt="alert"
            />
            <div>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.blue_text2,
                }}
              >
                Review Status: Published
              </p>
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.blue,
                }}
              >
                Your review is visible to other library members and helps them
                discover great books!
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row cursor-pointer gap-3 sm:gap-4 pt-4">
            <button
              onClick={onClose}
              className="flex-1  hover:bg-gray-300  py-2.5 rounded-md transition-colors"
              style={{
                ...FONTS.overdue_sub3_pop,
                color: COLORS.black2,
                background: BACKGROUND.bg_dark_gray,
              }}
            >
              Close
            </button>
            <button
              onClick={onEdit}
              className="flex-1 cursor-pointer   py-2.5 rounded-md transition-colors"
              style={{
                ...FONTS.overdue_sub3_pop,
                color: COLORS.white,
                background: BACKGROUND.bg_his_pop4,
              }}
            >
              Edit Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewPopupView;
