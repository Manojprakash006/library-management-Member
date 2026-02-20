import review from "../../../assets/review.png";
import close from "../../../assets/close.png";
import book2 from "../../../assets/book2.png";
import success from "../../../assets/success.png";
import whitestar from "../../../assets/whitestar.png";
import send from "../../../assets/send.png";
import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";

type Props = {
  rating: number;
  setRating: (value: number) => void;
  onClose: () => void;
  onSubmit: () => void;
};

export default function ReviewPopup({
  rating,
  setRating,
  onClose,
  onSubmit,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 sm:px-0">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg max-h-[90vh] flex flex-col mx-auto">
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ background: BACKGROUND.bg_renew }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: BACKGROUND.bg_purple }}
            >
              <img src={review} className="w-4 h-4" />
            </div>
            <div>
              <h2
                className="text-lg font-semibold"
                style={{ ...FONTS.page_heading, color: COLORS.black1 }}
              >
                Write a Review
              </h2>
              <p style={{ ...FONTS.section_subhead1, color: COLORS.black1 }}>
                Share your thoughts about this book
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          <div
            className="flex items-center gap-3 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] rounded-lg p-4 bg-blue-50"
            style={{ background: BACKGROUND.bg_lightblue2 }}
          >
            <img src={book2} className="w-7 h-7 mb-8" />
            <div>
              <p className="font-semibold">Design Patterns</p>
              <p className="text-xs text-gray-500">Gang of Four</p>
              <p className="text-xs text-gray-400">Issue Date: 2024-01-15</p>
            </div>
          </div>

          <div>
            <p className="mb-2">Your Rating</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <img
                  key={star}
                  src={star <= rating ? success : whitestar}
                  onClick={() => setRating(star)}
                  className="w-6 h-6 cursor-pointer"
                />
              ))}
            </div>
          </div>

          <input
            type="text"
            placeholder="Sum up your experience..."
            className="w-full shadow rounded-lg px-4 py-2.5"
          />

          <textarea
            rows={4}
            placeholder="Write your review..."
            className="w-full shadow rounded-lg px-4 py-2.5"
          />
        </div>

        <div className="flex gap-4 p-6 pt-0">
          <button onClick={onClose} className="w-1/2 border rounded-lg py-2">
            Cancel
          </button>

          <button
            onClick={onSubmit}
            className="w-1/2 rounded-lg py-2 text-white flex items-center justify-center gap-2"
            style={{ background: BACKGROUND.bg_purple }}
          >
            <img src={send} className="w-4 h-4" />
            submit Renewal
          </button>
        </div>
      </div>
    </div>
  );
}
