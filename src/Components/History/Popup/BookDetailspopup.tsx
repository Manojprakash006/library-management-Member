import { FONTS, COLORS, BACKGROUND } from "../../../UiConstants";
import star from "../../../assets/star.png";
import historygreen from "../../../assets/historygreen.png";
import close from "../../../assets/close.png";
import type {BookInfo} from "../../../DataTypes/type"
interface Props {
  book:BookInfo;
  onClose: () => void;
}

const BookDetailsPopup = ({ book,onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-xl flex flex-col max-h-[90vh]">
        <div
          className="flex items-center justify-between px-5 py-4  shrink-0"
          style={{ background: BACKGROUND.bg_renew1 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center">
              <img src={historygreen} className="w-6 h-6" alt="book" />
            </div>

            <h2 style={{ ...FONTS.page_heading, color: COLORS.black1 }}>
              Book Details
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-full transition"
          >
            <img src={close} className="w-4 h-4" alt="close" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto flex-1">
          <h3 style={{ ...FONTS.overdue, color: COLORS.black1 }}>
            {book.bookId?.title }
          </h3>
          <p
            className=" mb-2"
            style={{ ...FONTS.overdue_sub1, color: COLORS.sub_head }}
          >
            by {book.bookId?.author }
          </p>

          <div className="flex items-center gap-1 mb-5">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={star} className="w-4 h-4" alt="star" />
            ))}
            <span className="text-xs text-gray-500 ml-2">
              ({book.bookId?.rating })
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-10 text-sm text-gray-600">
            <div>
              <p
                className="text-gray-400 text-xs"
                style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}
              >
                History ID
              </p>

              <p
                className="text-gray-800 mt-1 font-medium"
                style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
              >
                HIST-063
              </p>
            </div>
            <div>
              <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                Issue Date
              </p>
              <p
                className=" mt-1 "
                style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
              >
                {book.issueDate?.split("T")[0]  }
              </p>
            </div>
            <div>
              <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                ISBN
              </p>
              <p
                className="mt-1 "
                style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
              >
                {book.bookId?.isbn }
              </p>
            </div>
            <div>
              <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                Returned Date
              </p>
              <p
                className="mt-1 "
                style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
              >
                {book.dueDate?.split("T")[0]  }
              </p>
            </div>
            <div>
              <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                Category
              </p>
              <p
                className=" mt-1 "
                style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
              >
                {book.bookId?.category  }
              </p>
            </div>
            <div>
              <p style={{ ...FONTS.cardsub_heading, color: COLORS.gray }}>
                Reading Duration
              </p>
              <p
                className=" mt-1 "
                style={{ ...FONTS.overdue_sub3_pop, color: COLORS.black1 }}
              >
                {book.daysOverdue  } days
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-5 py-4  bg-white shrink-0">
          <button
            onClick={onClose}
            className="flex-1  hover:bg-gray-300  py-2.5 rounded-lg transition"
            style={{
              ...FONTS.overdue_sub3_pop,
              background: BACKGROUND.bg_dark_gray,
            }}
          >
            Close
          </button>

          <button
            className="flex-1  text-white py-2.5 rounded-lg transition"
            style={{
              ...FONTS.overdue_sub3_pop,
              background: BACKGROUND.bg_blue,
            }}
          >
            Borrow Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPopup;
