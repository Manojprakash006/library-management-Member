import heart from "../../assets/heart.png";

import type { Book } from "../../DataTypes/type";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import whiteheart from "../../assets/whiteheart.png";
import star from "../../assets/star.png";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchBrowseBooksData } from "../../features/browseBooks/thunks/browseBooksThunk";
import {
  addFavourite,
  removeFavourite,
} from "../../features/Favoutites/FavouriteSlice";

interface Props {
  onView: (book: Book) => void;
  onRequest: (book: Book) => void;
  isFavouritePage?: boolean;
  searchText: string;
}

const BookGrid = ({
  onView,
  onRequest,
  isFavouritePage,
  searchText,
}: Props) => {
  const dispatch = useAppDispatch();
  const { books, loading, error } = useAppSelector(
    (state) => state.browseBooks,
  );

  const favouriteBooks = useAppSelector((state) => state.favourites.favourites);

  const isFavourite = (title: string) => {
    return favouriteBooks.some((book) => book.title === title);
  };

  const toggleFavourite = (book: Book) => {
    if (isFavourite(book.title)) {
      dispatch(removeFavourite(book.title));
    } else {
      dispatch(addFavourite(book));
    }
  };

  const sourceBooks = isFavouritePage ? favouriteBooks : books;

  const filteredBooks = Array.isArray(sourceBooks)
    ? sourceBooks.filter(
        (book) =>
          book.title?.toLowerCase().includes(searchText.toLowerCase()) ||
          book.author?.toLowerCase().includes(searchText.toLowerCase()) ||
          (book as any).isbn?.toLowerCase().includes(searchText.toLowerCase()),
      )
    : [];

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      style={{
        color: COLORS.white,
      }}
    >
      {filteredBooks.length === 0 && (
        <p className="text-gray-500 col-span-full text-center">
          No books found
        </p>
      )}

      {Array.isArray(filteredBooks) &&
        filteredBooks.map((book, index) => (
          <div
            key={index}
            className="rounded-xl bg-[#F9FAFB] p-5 shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
          >
            <div className="flex justify-between">
              <div>
                <h2
                  style={{
                    ...FONTS.browseBooks_cardhead,
                    color: COLORS.black1,
                  }}
                >
                  {book.title}
                </h2>
                <p
                  style={{
                    ...FONTS.section_column2,
                    color: COLORS.sub_head,
                  }}
                >
                  {book.author}
                </p>
              </div>

              <img
                src={isFavourite(book.title) ? heart : whiteheart}
                alt="heart"
                className="w-6 h-6 cursor-pointer"
                onClick={() => toggleFavourite(book)}
              />
            </div>

            <div className="flex items-center mt-2">
              {[...Array(5)].map((_, i) => (
                <img key={i} src={star} className="w-4 h-4" />
              ))}
              <span
                className="ml-2 text-sm "
                style={{
                  color: COLORS.close,
                }}
              >
                {book.rating}
              </span>
            </div>

            <div className="mt-3 flex gap-2 flex-wrap">
              <span
                className="rounded-lg  px-3 py-1 text-xs "
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sf_purple,
                  background: BACKGROUND.bg_litepink2,
                }}
              >
                {book.category}
              </span>
              <span
                className="rounded-lg bg-[#DCE3FF] px-3 py-1 "
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sf_blue,
                  background: BACKGROUND.bg_lightblue1,
                }}
              >
                {book.rackNumber}
              </span>
            </div>

            <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-sm">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.green,
                  }}
                >
                  {book.quantity} available
                </span>
                <span
                  className="ml-1"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  of 10
                </span>
              </p>

              {!isFavouritePage && (
                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    className="w-full sm:w-auto border border-[#99A1AF]
                      rounded-lg px-3 py-2 text-xs"
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.black1,
                    }}
                    onClick={() => onView(book)}
                  >
                    View Details
                  </button>

                  <button
                    className="w-full sm:w-auto  text-white rounded-lg px-3 py-2 text-xs"
                    style={{
                      ...FONTS.Request,

                      background: BACKGROUND.bg_purple,
                    }}
                    onClick={() => onRequest(book)}
                  >
                    Request Book
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default BookGrid;
