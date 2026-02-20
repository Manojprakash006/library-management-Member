import type { Book } from "../../DataTypes/type";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import whitebook from "../../assets/whitebook.png";
import close from "../../assets/close.png";
import star from "../../assets/star.png";

interface Props {
  book: Book;
  onClose: () => void;
  onRequest: () => void;
}

const BookDetailsPopup = ({ book, onClose, onRequest }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="w-[95%] max-w-lg rounded-xl  shadow-lg overflow-hidden"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div
          className="flex items-center justify-between  px-5 py-3"
          style={{
            background: BACKGROUND.browse_books,
          }}
        >
          <div className="flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full "
              style={{
                background: BACKGROUND.bg_purple,
              }}
            >
              <img src={whitebook} alt="book" className="h-4 w-4" />
            </div>
            <h2
              className="font-semibold "
              style={{
                ...FONTS.page_heading,
                color: COLORS.black1,
              }}
            >
              Book Details
            </h2>
          </div>
          <button onClick={onClose} className="text-gray-500 ">
            <img src={close} alt="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-4 text-sm">
          <h3
            className="text-lg font-semibold"
            style={{
              ...FONTS.sub_head1,
            }}
          >
            {book.title}
          </h3>
          <p
            className=" mb-2"
            style={{
              color: COLORS.sub_head,
            }}
          >
            by {book.author.replace("by ", "")}
          </p>

          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1">
              <img src={star} alt="star" className="h-4 w-4" />
              <span
                style={{
                  color: COLORS.close,
                }}
              >
                {book.rating}
              </span>
            </div>
            <p
              className=""
              style={{
                color: COLORS.green,
              }}
            >
              {book.available} of 4 available
            </p>
          </div>

          <div
            className="rounded-lg border border-[#99A1AF1A]
     p-3 mb-5"
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.black2,
              background: BACKGROUND.bg_litegray,
            }}
          >
            A comprehensive guide to becoming a pragmatic programmer with
            timeless principles.
          </div>

          <div className="grid grid-cols-2 gap-y-7 gap-x-6 text-sm  ">
            <div>
              <p
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.gray,
                }}
              >
                Book ID
              </p>
              <p
                style={{
                  ...FONTS.Filter,
                  color: COLORS.black1,
                }}
              >
                BOOK-089
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.gray,
                }}
              >
                Category
              </p>
              <p
                style={{
                  ...FONTS.Filter,
                  color: COLORS.black1,
                }}
              >
                {book.category}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.gray,
                }}
              >
                ISBN
              </p>
              <p
                style={{
                  ...FONTS.Filter,
                  color: COLORS.black1,
                }}
              >
                978-0135957059
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.overdue_sub4,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                style={{
                  ...FONTS.Filter,
                  color: COLORS.black1,
                }}
              >
                {book.rack}
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-5 pb-5">
          <button
            onClick={onClose}
            className="w-1/2 rounded-lg border border-[#99A1AF]
 py-2"
            style={{
              ...FONTS.section_column2,
            }}
          >
            Close
          </button>
          <button
            onClick={onRequest}
            className="w-1/2 rounded-lg"
            style={{
              ...FONTS.Request,
              background: BACKGROUND.bg_purple,
              color: COLORS.white,
            }}
          >
            Request Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPopup;
