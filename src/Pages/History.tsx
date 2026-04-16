import HistoryList from "../Components/History/HistoryList";
import ReviewsSection from "../Components/History/ReviewsSection";
import BookDetailsPopup from "../Components/History/Popup/BookDetailspopup";
import ReviewPopup from "../Components/History/Popup/ReviewPopup"
import EditReviewPopup from "../Components/History/Popup/EditReviewPopup";
import { useState } from "react";
import RequestPopup from "../Components/History/Popup/RequestPopup";
import SuccessPopup from "../Components/History/Popup/SuccessPopup";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchBooksData } from "../features/myBooks/thunks/myBooksThunk";

    


export default function ReadingHistory() {


  const dispatch = useAppDispatch();
  const {
    data: myBooks,  } = useAppSelector((state) => state.myBooks);

    
  const [showPopup, setShowPopup] = useState(false);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any>(null);
  ;
 
 useEffect(() => {
   dispatch(fetchBooksData());
 }, [dispatch]);

  
   const returnedBooks =
     myBooks?.filter((book) => book.status === "Returned") || []; 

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
          onReview={(book) => {
            setSelectedBook(book);
            setShowReviewPopup(true);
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
        <SuccessPopup onClose={() => setShowSuccessPopup(false)} />
      )}

      {showReviewPopup && (
        <ReviewPopup
          onClose={() => setShowReviewPopup(false)}
          onEdit={() => {
            setShowReviewPopup(false);
            setShowEditPopup(true);
          }}
        />
      )}

      {showEditPopup && (
        <EditReviewPopup
          onClose={() => setShowEditPopup(false)}
          onSave={() => {
            setShowEditPopup(false);
            setShowSuccessPopup(true);
          }}
        />
      )}
    </div>
  );
}


