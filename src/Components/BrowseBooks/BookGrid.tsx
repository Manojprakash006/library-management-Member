import { useEffect, useState } from "react";
import heart from "../../assets/heart.png";

import type { Book } from "../../DataTypes/type";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import whiteheart from "../../assets/whiteheart.png";
import star from "../../assets/star.png";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchBrowseBooksData } from "../../store/thunks/browseBooksThunk";

interface Props {
  onView: (book: Book) => void;
  onRequest: (book: Book) => void;
  isFavouritePage?: boolean; 
}

const BookGrid = ({ onView, onRequest, isFavouritePage }: Props) => {

  const dispatch = useAppDispatch();
    const { books, loading, error} = useAppSelector((state) => state.browseBooks);
  
    useEffect(() => {
      dispatch(fetchBrowseBooksData());
    }, [dispatch]);


  const [favourites, setFavourites] = useState<string[]>([]);
  const toggleFavourite = (title: string) => {
    setFavourites((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title],
    );
  };

  // const books: Book[] = [
  //   {
  //     title: "The Pragmatic Programmer",
  //     author: "by Steve McConnell",
  //     category: "Software Engineering",
  //     rack: "Rack B-03",
  //     available: 3,
  //     rating: 4.9,
  //   },
  //   {
  //     title: "Code Complete",
  //     author: "by Steve McConnell",
  //     category: "Software Engineering",
  //     rack: "Rack B-04",
  //     available: 2,
  //     rating: 4.8,
  //   },
  //   {
  //     title: "Working Effectively with Legacy Code",
  //     author: "by Steve McConnell",
  //     category: "Software Engineering",
  //     rack: "Rack B-06",
  //     available: 2,
  //     rating: 4.7,
  //   },
  //   {
  //     title: "System Design Interview",
  //     author: "by Steve McConnell",
  //     category: "Software Engineering",
  //     rack: "Rack B-08",
  //     available: 3,
  //     rating: 4.8,
  //   },
  //   {
  //     title: "Designing Data-Intensive Applications",
  //     author: "by Steve McConnell",
  //     category: "Software Engineering",
  //     rack: "Rack B-02",
  //     available: 3,
  //     rating: 4.9,
  //   },
  //   {
  //     title: "The Phoenix Project",
  //     author: "by Steve McConnell",
  //     category: "Software Engineering",
  //     rack: "Rack B-10",
  //     available: 2,
  //     rating: 4.6,
  //   },
  // ];

  return (
    
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        style={{
          color: COLORS.white,
        }}
      >
        {books.map((book, index) => (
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
                src={favourites.includes(book.title) ? heart : whiteheart}
                alt="heart"
                className="w-6 h-6 cursor-pointer"
                onClick={() => toggleFavourite(book.title)}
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
                {book.rack}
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
                  {book.available} available
                </span>
                <span
                  className="ml-1"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  of 5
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

