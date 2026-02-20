import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import review from "../../../assets/review.png";
import request from "../../../assets/request.png";
import star from "../../../assets/star.png";
import tick from "../../../assets/tick.png";
import alerticon1 from "../../../assets/alerticon1.png";
import close from "../../../assets/close.png";

interface Props {
  onClose: () => void;
}

const EditReviewPopup = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl rounded-xl overflow-hidden">
        
        <div
          className="px-6 py-4 flex justify-between items-center"
          style={{ background: BACKGROUND.bg_his_pop2 }}
        >
          <div className="flex items-center gap-3">
            <div className="bg-green-600 p-2 rounded-full">
              <img src={review} className="w-4 h-4" />
            </div>
            <h2 style={{ ...FONTS.sub_head, color: COLORS.black1 }}>
              Edit Review
            </h2>
          </div>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

      
        <div className="p-6 space-y-5">
        
          <div
            className="border rounded-lg p-4 flex items-center gap-4"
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
                The Pragmatic Programmer
              </p>
              <p style={{ ...FONTS.overdue_sub3, color: COLORS.black2 }}>
                Andrew Hunt
              </p>
            </div>
          </div>

        
          <div
            className="border rounded-lg p-4"
            style={{ background: BACKGROUND.bg_lightyellow }}
          >
            <p style={{ ...FONTS.cardheading, color: COLORS.black2 }}>
              Your Rating
            </p>

            <div className="flex gap-2 mt-2">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={star} className="w-5 h-5" />
              ))}
            </div>
          </div>

          {/* Review Title */}
          <div className="bg-[#F9FAFB] border rounded-lg p-4">
            <p style={{ ...FONTS.cardheading, color: COLORS.black2 }}>
              Review Title
            </p>

            <input
              type="text"
              defaultValue="Comprehensive guide to writing better code"
              className="w-full mt-2 border rounded-md px-3 py-2 text-sm"
            />
          </div>

          {/* Review Content */}
          <div className="bg-white border rounded-lg p-4">
            <p style={{ ...FONTS.cardheading, color: COLORS.black2 }}>
              Your Review
            </p>

            <textarea
              rows={4}
              defaultValue="Incredibly thorough coverage of software construction..."
              className="w-full mt-2 border rounded-md px-3 py-2 text-sm"
            />
          </div>

         
          <div
            className="border rounded-lg p-4 flex items-start gap-3"
            style={{ background: BACKGROUND.bg_lightgreen3 }}
          >
            <img src={tick} className="w-5 h-5 mt-1" />
            <p style={{ ...FONTS.cardsub_heading, color: COLORS.green }}>
              You recommended this book
            </p>
          </div>

       
          <div
            className="border rounded-lg p-4 flex items-start gap-3"
            style={{ background: BACKGROUND.bg_lightblue3 }}
          >
            <img src={alerticon1} className="w-5 h-5 mt-1" />
            <p style={{ ...FONTS.cardsub_heading, color: COLORS.blue }}>
              Review Status: Published
            </p>
          </div>

       
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 rounded-md"
              style={{
                background: BACKGROUND.bg_dark_gray,
                color: COLORS.black2,
              }}
            >
              Cancel
            </button>

            <button
              className="flex-1 py-2.5 rounded-md text-white"
              style={{
                background: BACKGROUND.bg_his_pop4,
              }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditReviewPopup;
