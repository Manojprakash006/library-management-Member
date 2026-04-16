import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import warningicon from "../../assets/warningicon.png";
import alerticon from "../../assets/alerticon.png";
import finealert from "../../assets/finealert.png";
import { useAppSelector } from "../../store/hooks";
import { useState } from "react";
import { useEffect } from "react";
import { useAppDispatch } from "../../store/hooks";
import { fetchOverdueBooksData } from "../../features/dashboard/thunks/overDueBooksThunk";

type Props = {
  onViewDetails: (book: any) => void;
};


const OverdueSection = ({ onViewDetails }: Props) => {

   const dispatch = useAppDispatch(); 

   useEffect(() => {
     dispatch(fetchOverdueBooksData());
   }, [dispatch]);
  const dashboard = useAppSelector((state) => state.dashboard.dashboardStats);
  const overdueBooks = useAppSelector((state) => state.overDueBooks.data);
  const loading = useAppSelector((state) => state.overDueBooks.loading);

  console.log(" log from overdueSection :", overdueBooks);

  const [visibleCount, setVisibleCount] = useState(2);

  if (loading) {
    return (
      <div className="p-4 text-center">
        <p>Loading overdue books...</p>
      </div>
    );
  }

  return (
    <div
      className=" rounded-xl p-4 shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] space-y-8"
      style={{
        background: BACKGROUND.bg_white,
      }}
    >
      <div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg px-4 py-2 gap-2 "
        style={{ background: BACKGROUND.bg_pink }}
      >
        <div
          className="flex items-center gap-2  pb-9 mt-2"
          style={{ ...FONTS.overdue, color: COLORS.black }}
        >
          <img src={warningicon} className="w-7 h-7" alt="" />
          <span style={{ ...FONTS.overdue, color: COLORS.black }}>
            {`Overdue Books ${dashboard?.overdueBooks || 0}`}
          </span>
        </div>
        <div className="text-left sm:text-right">
          <p
            className="text-xs "
            style={{ ...FONTS.overdue_side, color: COLORS.gray1 }}
          >
            Total Outstanding Fines
          </p>
          <p
            className=" px-6 py-2"
            style={{ ...FONTS.overdue_number, color: COLORS.red }}
          >
            {`₹${dashboard.totalFines}`}
          </p>
        </div>
      </div>

      {!Array.isArray(overdueBooks) || overdueBooks.length === 0 ? (
        <div className="text-center py-6">
          <p style={{ ...FONTS.overdue_sub3, color: COLORS.gray1 }}>
            No overdue books
          </p>
        </div>
      ) : (
        <div
          className="space-y-4 overflow-y-auto h-64 pr-2"
          onScroll={(e) => {
            const target = e.currentTarget;

            if (
              target.scrollTop + target.clientHeight >=
              target.scrollHeight - 10
            ) {
              setVisibleCount((data) =>
                Math.min(data + 2, overdueBooks.length)
              );
            }
          }}
        >
      {overdueBooks.slice(0, visibleCount).map((book) => {
        const finePerDay = 10;
        const totalFine = book.overDue * finePerDay;

      return (
        <div
          key={book._id}
          className="shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg p-4"
          style={{ background: BACKGROUND.bg_litepink }}
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className="text-sm font-semibold"
                  style={{ ...FONTS.Know_js, color: COLORS.black1 }}
                >
                  {book.bookId?.title}
                </h3>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full border border-[#FFD0D2]"
                    style={{ ...FONTS.overdue_btn, color: COLORS.brown }}
                  >
                    {book.status}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      ...FONTS.overdue_btn,
                      color: COLORS.white,
                      background: BACKGROUND.bg_red,
                    }}
                  >
                    {book.overDue} days late
                  </span>
                </div>

                <p
                  className="text-xs mt-1"
                  style={{
                    ...FONTS.overdue_sub2,
                    color: COLORS.information_subhead,
                  }}
                >
                  by {book.bookId?.author || "Unknown"}
                </p>
              </div>

              <div className="flex flex-row sm:flex-col gap-2 ml-0 sm:ml-auto cursor-pointer">
                <button
                  onClick={() => onViewDetails(book)}
                  className="text-xs px-3 py-1.5 rounded-md"
                  style={{
                  ...FONTS.section_column2,
                  color: COLORS.white,
                  background: BACKGROUND.bg_red,
                  }}
                >
                  Pay Fine ₹{totalFine}
                </button>

                <button
                  onClick={() => onViewDetails(book)}
                  className="text-lg cursor-pointer px-3 py-1.5 shadow rounded-md"
                >
                  View Details
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs mt-4">
              <div>
                <p style={{ ...FONTS.cardsub_heading }}>Issue ID</p>
                <p>{book.bookRequestId}</p>
              </div>

              <div>
                <p style={{ ...FONTS.cardsub_heading }}>Due Date</p>
                <p style={{ color: COLORS.red }}>
                  {new Date(book.dueDate).toISOString().split("T")[0]}
                </p>
              </div>

              <div>
                <p style={{ ...FONTS.cardsub_heading }}>Overdue By</p>
                <p style={{ color: COLORS.red }}>{book.overDue} days</p>
              </div>

              <div>
                <p style={{ ...FONTS.cardsub_heading }}>Fine ( ₹10 per day )</p>
                <p style={{ color: COLORS.red }}>₹{totalFine}</p>
              </div>

              <div>
                <p style={{ ...FONTS.cardsub_heading }}>Rack</p>
                <p style={{ color: COLORS.red }}>{book.bookId?.rackNumber}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-3 bg-red-100 px-3 py-2 rounded-md">
              <img src={alerticon} className="w-4 h-4" />
              <p style={{ ...FONTS.overdue_sub3, color: COLORS.red }} >
                Fine Calculation: ₹10 × {book.overDue} days = ₹{totalFine}
              </p>
            </div>
          </div>
      );
    })}
  </div>
)}

      <div
        className="mt-6  shadow-[inset_0px_0px_4px_0px_#F8E41E] rounded-lg p-5 text-xs"
        style={{
          background: BACKGROUND.bg_lightyellow,
        }}
      >
        <div
          className="flex items-center gap-2 "
          style={{
            ...FONTS.section_column2,
            color: COLORS.f_policy,
          }}
        >
          <img src={finealert} className="w-4 h-4" alt="" />
          Fine Payment Policy
        </div>
        <p
          className=" mt-1"
          style={{
            ...FONTS.overdue_sub3,
            color: COLORS.f_policy_sub,
          }}
        >
          Overdue fines are calculated at ₹5 per day. Please return books on
          time to avoid fines.
        </p>
      </div>
    </div>
  );
};

export default OverdueSection;
