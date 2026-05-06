import heart from "../../assets/heart.png";
import type { Book } from "../../DataTypes/type";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import whiteheart from "../../assets/whiteheart.png";
import halfStarIcon from "../../assets/halfStarIcon.webp";
import star from "../../assets/star.png";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  fetchFavourites,
  toggleFavourite,
} from "../../features/favourites/thunks/favouriteThunk";
import { jwtDecode } from "jwt-decode";
import star1 from "../../assets/star1.png";

interface Props {
  onView: (book: Book) => void;
  onRequest: (book: Book) => void;
  onViewReviews: (book: Book) => void;
  isFavouritePage?: boolean;
  searchText: string;
}

const BookGrid = ({
  onView,
  onRequest,
  onViewReviews,
  isFavouritePage,
  searchText,
}: Props) => {
  const dispatch = useAppDispatch();
  const { books, loading, error } = useAppSelector(
    (state) => state.browseBooks,
  );

  const favouriteBooks = useAppSelector((state) => state.favourites.favourites);

  const isFavourite = (bookId: string) => {
    return favouriteBooks.some((favourite) => favourite.book?._id === bookId);
  };

  const token = localStorage.getItem("authToken");
  const userId = token ? (jwtDecode(token) as any).userId : null;

  const handleToggleFavourite = async (book: Book) => {
    if (!userId) return;
    await dispatch(
      toggleFavourite({
        userId,
        bookId: book._id,
      }),
    );
    dispatch(fetchFavourites(userId));
  };

  const sourceBooks = isFavouritePage
    ? favouriteBooks.map((fav) => fav.book).filter((book) => book != null)
    : books;

  const filteredBooks = Array.isArray(sourceBooks) ? sourceBooks.filter((book) => {
    const search = searchText.toLowerCase();

      return (
        book.title?.toLowerCase().includes(search) ||
        book.author?.toLowerCase().includes(search) ||
        book.category?.toLowerCase().includes(search) ||
        String(book.rating || 0).includes(search)
      );
      }) : [];

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>{error}</p>;

  return (
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
   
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
        filteredBooks.map((book) => {
          const rating = book.rating || 0;
          const roundedRating = Math.floor(rating * 2) / 2;
          const fullStars = Math.floor(roundedRating);
          const hasHalfStar = roundedRating % 1 !== 0;

          const bookAvailable = book.available;
          const bookQuantity = book.quantity;
          const Available = bookAvailable > 0;

          return (
            <div
              key={book._id}
              className="rounded-xl bg-[#F9FAFB] p-5 shadow-[0_0_4px_0_rgba(0,0,0,0.25)]"
            >
              <div className="flex justify-between">
                <div className="flex-1 min-w-0">
                  <h2
                    className="truncate"
                    style={{
                      ...FONTS.browseBooks_cardhead,
                      color: COLORS.black1,
                    }}
                  >
                    {book.title.toUpperCase()}
                  </h2>
                  <p
                    className="truncate"
                    style={{ ...FONTS.section_column2, color: COLORS.sub_head }}
                  >
                    {book.author.toUpperCase()}
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  {Available ? (
                    <p className="text-sm flex flex-wrap items-center">
                      <span
                        style={{ ...FONTS.overdue_sub3, color: COLORS.green }}
                        className="whitespace-nowrap"
                      >
                        {bookAvailable} available
                      </span>
                      <span
                        className="ml-1 whitespace-nowrap"
                        style={{ ...FONTS.overdue_sub3, color: COLORS.gray3 }}
                      >
                        of {bookQuantity}
                      </span>
                    </p>
                  ) : (
                    <p
                      className="text-sm text-red-500 whitespace-nowrap flex items-start"
                      style={{ ...FONTS.overdue_sub3 }}
                    >
                      Not Available
                    </p>
                  )}

                  <img
                    src={isFavourite(book._id) ? heart : whiteheart}
                    alt="heart"
                    className="w-6 h-6 cursor-pointer"
                    onClick={() => handleToggleFavourite(book)}
                  />
                </div>
              </div>

              <div className="flex items-center mt-2">
                {[...Array(5)].map((_, i) => {
                  if (i < fullStars) {
                    return <img key={i} src={star} className="w-4 h-4" />;
                  } else if (i === fullStars && hasHalfStar) {
                    return (
                      <img key={i} src={halfStarIcon} className="w-4 h-4" />
                    );
                  } else {
                    return <img key={i} src={star1} className="w-4 h-4" />;
                  }
                })}

                <span className="ml-2 text-sm" style={{ color: COLORS.close }}>
                  {rating}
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
                  {book.rackNumber.toUpperCase()}
                </span>
              </div>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                {!isFavouritePage && (
                  <>
                    <div>
                      <button
                        className="text-sm text-purple-600 underline mt-2 cursor-pointer"
                        onClick={() => onViewReviews(book)}
                      >
                        View Reviews ({book.totalReviews || 0})
                      </button>
                    </div>

                    <div className="flex gap-3 w-full sm:w-auto justify-end">
                      <button
                        className="w-full sm:w-auto border border-[#99A1AF]
                      rounded-lg px-3 py-2 text-xs cursor-pointer"
                        style={{
                          ...FONTS.section_column2,
                          color: COLORS.black1,
                        }}
                        onClick={() => onView(book)}
                      >
                        View Details
                      </button>

                      <button
                        disabled={!Available}
                        className={`w-full sm:w-auto text-white rounded-lg px-3 py-2 text-xs ${!Available ? "cursor-not-allowed" : "cursor-pointer"}`}
                        style={{
                          ...FONTS.Request,
                          background: BACKGROUND.bg_purple,
                        }}
                        onClick={() => onRequest(book)}
                      >
                        Request Book
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default BookGrid;
