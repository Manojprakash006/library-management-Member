import { useState } from "react";
import book1 from "../assets/book1.png";
import ActiveBookCard from "../Components/MyBooks/ActivebookCard";
import OverdueBookCard from "../Components/MyBooks/OverdueBookCard";
import RenewPopup from "../Components/MyBooks/Popups/RenewPopup";
import RenewSuccessPopup from "../Components/MyBooks/Popups/RenewSuccessPopup";
import ReviewPopup from "../Components/MyBooks/Popups/ReviewPopup";
import BookDetailsPopup from "../Components/MyBooks/Popups/BookDetailsPopup";
import OverdueDetailsPopup from "../Components/MyBooks/Popups/OverdueDetailsPopup";

import FinePaidpopup from"../Components/MyBooks/Popups/FinePaidpopup"
import OverdueViewDetailsPopup from "../Components/MyBooks/Popups/OverdueViewDetailsPopup";
import { FONTS, COLORS, BACKGROUND } from "../UiConstants";
import { useAppSelector } from "../store/hooks";
import BookCard from "../Components/MyBooks/ActivebookCard";
import { useAppDispatch } from "../store/hooks";
import { fetchRenewBooksData } from "../features/myBooks/thunks/renewBooksThunk";
import { fetchborrowedBooksData } from "../features/dashboard/thunks/borrowedBooksThuk";
import type { Book } from "../DataTypes/type";


export default function MyBooks() {
  const [showRenew, setShowRenew] = useState(false);
  const [showRenewSuccess, setShowRenewSuccess] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [showBookDetails, setShowBookDetails] = useState(false);
  const [showOverdueDetails, setShowOverdueDetails] = useState(false);
  const [showFinePaid, setShowFinePaid] = useState(false);
  
  const [showOverdueViewDetails, setShowOverdueViewDetails] = useState(false);
  const [showFinePopup, setShowFinePopup] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const dispatch = useAppDispatch();

  const handlePayFine = (book: any) => {
    setSelectedBook(book);     
    setShowFinePopup(true);
  };

  const handleRenew = (book: any) => {
    setSelectedBook(book);
    setShowRenew(true);
  };

  const handleReview = (book: any) => {
    setSelectedBook(book);
    setShowReview(true);
  };

  const handleView = (book: any) => {
    setSelectedBook(book);
    setShowBookDetails(true);
  };

  const [rating, setRating] = useState(0);

  const { borrowedBooks, loading, error } = useAppSelector((state) => state.borrowBooks);
  
  const totalMyBooks = borrowedBooks.length;

  return (
    <div className="  space-y-6">
      
        <div
          className="  rounded-lg px-4 py-3 flex items-center  gap-2   w-full "
          style={{
            background: BACKGROUND.bg_lightblue,
          }}
        >
          <img src={book1} alt="icon" className="w-6 h-6" />
          <h1
            className="text-xl font-semibold "
            style={{
              ...FONTS.page_heading,
              color: COLORS.black1,
            }}
          >
            My Books ({totalMyBooks})
          </h1>
        </div>

        <BookCard
          onRenew={handleRenew}
          onView={handleView}
          onReview={handleReview}
          onPayFine={handlePayFine}
        />

        {showFinePopup && ( <OverdueDetailsPopup book={selectedBook}
          onClose={() => setShowFinePopup(false)}
            onPayFine={() => {
            setShowFinePopup(false);
            setShowFinePaid(true);
          }}
          />
        )}

        {showRenew && (
          <RenewPopup
            book={selectedBook}
            onClose={() => setShowRenew(false)}
            onConfirm={async () => {
              if (!selectedBook) return;
              try {
                await dispatch( fetchRenewBooksData({ issueId: selectedBook._id })).unwrap();
                console.log("Selected Book FULL:", selectedBook);
                console.log("Issue ID:", selectedBook?._id);
                console.log("Book ID:", selectedBook?.bookId?._id);
                dispatch(fetchborrowedBooksData());
                setShowRenew(false);
                setShowRenewSuccess(true);
              } catch (error) {
                console.error("Renew failed:", error);
              }
            }}
          />
        )}

        {showRenewSuccess && (
          <RenewSuccessPopup 
          book={selectedBook}
          onClose={() => setShowRenewSuccess(false)} />
        )}

        {showReview && (
          <ReviewPopup
            book={selectedBook}
            rating={rating}
            setRating={setRating}
            onClose={() => setShowReview(false)}
            onSubmit={() => {
              setShowReview(false);
              setShowRenewSuccess(true);
            }}
          />
        )}

        {showBookDetails && (
          <BookDetailsPopup
            book={selectedBook}
            onClose={() => setShowBookDetails(false)}
            onRenew={() => {
              setShowBookDetails(false);
              setShowRenew(true);
            }}
          />
        )}

        {showOverdueDetails && (
          <OverdueDetailsPopup
            book={selectedBook}
            onClose={() => setShowOverdueDetails(false)}
            onPayFine={() => {
              setShowOverdueDetails(false);
              setShowFinePaid(true);
            }}
          />
        )}

        {showFinePaid && (
          <FinePaidpopup onClose={() => setShowFinePaid(false)} />
        )}

        {showOverdueViewDetails && (
          <OverdueViewDetailsPopup
            onClose={() => setShowOverdueViewDetails(false)}
          />
        )}
      </div>
   
  );
}


