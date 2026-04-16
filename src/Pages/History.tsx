import HistoryList from "../Components/History/HistoryList";
import ReviewsSection from "../Components/History/ReviewsSection";
import BookDetailsPopup from "../Components/History/Popup/BookDetailspopup";
import ReviewPopupView from "../Components/History/Popup/ReviewPopupView";
import EditReviewPopup from "../Components/History/Popup/EditReviewPopup";
import { useState, useMemo, useEffect } from "react";
import RequestPopup from "../Components/History/Popup/RequestPopup";
import SuccessPopup from "../Components/History/Popup/SuccessPopup";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchBooksData } from "../features/myBooks/thunks/myBooksThunk";
import WriteReviewPopup from "../Components/History/Popup/WriteReviePopup";
import { fetchBookReviewsData } from "../features/browseBooks/thunks/bookReviewsThunk";

export default function ReadingHistory() {

  const dispatch = useAppDispatch();
  const { data: myBooks } = useAppSelector((state) => state.myBooks);
  const [showPopup, setShowPopup] = useState(false);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [selectedReview, setSelectedReview] = useState<any>(null);
 
useEffect(() => {
  dispatch(fetchBooksData());
}, [dispatch]);

  
  const returnedBooks = useMemo(() => myBooks?.filter((book) => book.status === "Returned") || [], [myBooks]); 

  return (
    <div className="space-y-3 bg-white ">
      <div className=" py-3">
        <HistoryList
          
          books={returnedBooks}
          onView={(book) => {
            setSelectedBook(book);
            setShowPopup(true);
          }}
          onBorrow={(book) => {
            setSelectedBook(book);
            setShowRequestPopup(true);
          }}
          onReview={async (book) => {
            setSelectedBook(book);

            if(book.reviewed) {
              const res = await dispatch(fetchBookReviewsData(book.bookId._id)).unwrap();
              const myReview = res.find((review: any) => review.isCurrentUser);              
              setSelectedReview(myReview);
              setShowReviewPopup(true);
            } else {
              setShowReviewPopup(true);
            }
          }}
        />
      </div>

      <ReviewsSection
        onViewReview={() => setShowReviewPopup(true)}
        onEditReview={() => setShowEditPopup(true)}
      />

      {showPopup && selectedBook && (
        <BookDetailsPopup
          book={selectedBook}
          onClose={() => setShowPopup(false)}
          onBorrow = {(book) => {
            setShowPopup(false);
            setSelectedBook(book);
            setShowRequestPopup(true);
          }}
        />
      )}

      {showRequestPopup && (
        <RequestPopup
          book={selectedBook}
          onClose={() => setShowRequestPopup(false)}
          onSubmit={() => {
            setShowRequestPopup(false);
            setShowSuccessPopup(true);
          }}
        />
      )}

      {showSuccessPopup && (
        <SuccessPopup 
          book = {selectedBook}
          onClose={() => setShowSuccessPopup(false)} />
      )}

      {showReviewPopup && selectedBook && !selectedBook.reviewed && (
        <WriteReviewPopup
          book = {selectedBook}
          onClose={() => setShowReviewPopup(false)}
          onSubmit={() => {
            setShowReviewPopup(false);
            dispatch(fetchBooksData());
          }}
        />
      )}

      {showReviewPopup && selectedBook && selectedBook.reviewed && (
        <ReviewPopupView
          book={selectedBook}
          review = {selectedReview}
          onClose={() => setShowReviewPopup(false)}
          onEdit={() => {
            setShowReviewPopup(false);
            setShowEditPopup(true);
          }}
        />
      )}

      {showEditPopup && (
        <EditReviewPopup
          book = {selectedBook}
          review = {selectedReview}
          onClose={() => setShowEditPopup(false)}
          onSave={() => {
            setShowEditPopup(false);
            dispatch(fetchBooksData());
          }}
        />
      )}
    </div>
  );
}


