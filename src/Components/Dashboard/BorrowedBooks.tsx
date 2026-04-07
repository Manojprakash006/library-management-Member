

import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import bluebook from "../../assets/bluebook.png";
import arrow2 from "../../assets/arrow2.png";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect, useState, useRef } from "react";
import { fetchborrowedBooksData } from "../../features/dashboard/thunks/borrowedBooksThuk";

const CurrentlyBorrowed = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { borrowedBooks, loading, error } = useAppSelector( (state) => state.borrowBooks );

  const limitedBooks = borrowedBooks?.slice(0, 5) || [];

  const [visibleCount, setVisibleCount] = useState(3);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dispatch(fetchborrowedBooksData());
  }, [dispatch]);

 
  const formatDate = (date?: string) => {
    if (!date) return "N/A";

    const d = new Date(date);
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

 
  const handleScroll = () => {
    if (!containerRef.current) return;

    const top = containerRef.current.scrollTop;
    const height = containerRef.current.clientHeight;
    const total = containerRef.current.scrollHeight;

    if (top + height >= total - 5) {
      setVisibleCount((prev) => Math.min(prev + 2, limitedBooks.length));
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div
      className="rounded-xl p-4 shadow"
      style={{ background: BACKGROUND.bg_white }}
    >
      <div
        className="flex flex-wrap items-center justify-between mb-4 px-4 py-2 rounded-lg"
        style={{ background: BACKGROUND.bg_lightpurple }}
      >
        <div
          className="flex items-center gap-2"
          style={{ ...FONTS.sub_head, color: COLORS.black1 }}
        >
          <img src={bluebook} className="w-5 h-5" alt="" />
          Currently Borrowed Books
        </div>

        <button
          onClick={() => navigate("/my-books")}
          className="flex items-center gap-2"
          style={{ ...FONTS.cardheading, color: COLORS.purple }}
        >
          View All
          <img src={arrow2} className="w-4 h-4" alt="" />
        </button>
      </div>

      <div
        ref={containerRef}
        className="space-y-3 max-h-102.5 overflow-y-auto pr-2"
        onScroll={handleScroll}
      >
        {limitedBooks &&
          limitedBooks.slice(0, visibleCount).map((book) => {
            const isOverdue = book.status === "Overdue";

            const location =
              book.issueType === "Reading Inside Library"
                ? "In-Library"
                : "Home";

            return (
              <div
                key={book._id}
                className={`rounded-lg px-4 py-4 text-sm ${
                  isOverdue
                    ? "bg-[#FEF2F2] border border-red-200"
                    : "bg-[#F9FAFB] border border-gray-200"
                }`}
                style={
                  isOverdue
                    ? { boxShadow: "inset 0px 0px 4px 0px #E7000B" }
                    : {}
                }
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h3
                      className="font-semibold"
                      style={{
                        ...FONTS.browseBooks_cardhead,
                        color: COLORS.black1,
                      }}
                    >
                      {book.bookId?.title}
                    </h3>
                    <p
                      style={{
                        ...FONTS.section_column2,
                        color: COLORS.sub_head,
                      }}
                    >
                      by {book.bookId?.author}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        location === "Home"
                          ? "bg-[#DBEAFE] text-[#3F27FC]"
                          : "bg-[#FFD1D3] text-[#E7000B]"
                      }`}
                    >
                      {location}
                    </span>

                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        isOverdue
                          ? "bg-[#FFD1D3] text-[#E7000B]"
                          : "bg-[#CBF9DD] text-[#00A63E]"
                      }`}
                    >
                      {book.status}
                    </span>
                  </div>
                </div>

                <div
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-4"
                  style={{ ...FONTS.section_column1, color: COLORS.gray }}
                >
                  <div>
                    <p>Issue ID</p>
                    <p
                      style={{ ...FONTS.section_column2, color: COLORS.black1 }}
                    >
                      {formatDate(book._id)}
                    </p>
                  </div>

                  <div>
                    <p>Issue Date</p>
                    <p
                      style={{ ...FONTS.section_column2, color: COLORS.black1 }}
                    >
                      {formatDate(book.issueDate)}
                    </p>
                  </div>

                  <div>
                    <p>Due Date</p>
                    <p
                      style={{
                        ...FONTS.section_column2,
                        color: isOverdue ? COLORS.red : COLORS.black1,
                      }}
                    >
                      {formatDate(book.dueDate)}
                    </p>
                  </div>

                  <div>
                    <p>Fine</p>
                    {book.fine ? (
                      <p
                        style={{ ...FONTS.section_column2, color: COLORS.red }}
                      >
                        {book.fine}
                      </p>
                    ) : (
                      <p className="text-transparent select-none">—</p>
                    )}
                  </div>

                  <div>
                    <p>Rack</p>
                    <p
                      style={{ ...FONTS.section_column2, color: COLORS.black1 }}
                    >
                      {book.bookId.rackNumber}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default CurrentlyBorrowed;