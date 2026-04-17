import { useEffect, useState } from "react";
import BrowseHeader from "../Components/BrowseBooks/BrowseHeader";
import BookGrid from "../Components/BrowseBooks/BookGrid";
import BookDetailsPopup from "../Components/BrowseBooks/BookDetailsPopup";
import RequestPopup from "../Components/BrowseBooks/RequestPopup";
import SuccessPopup from "../Components/BrowseBooks/successPopup";
import type { Book } from "../DataTypes/type";
import ReviewPopup from "../Components/BrowseBooks/ReviewPopup";
import { useAppDispatch } from "../store/hooks";
import { fetchDashboardData } from "../features/dashboard/thunks/dashboardThunk";
import { fetchRecentRequestData } from "../features/dashboard/thunks/recentRequestThunk";
import { useLocation } from "react-router-dom";
import { fetchBooksData } from "../features/myBooks/thunks/myBooksThunk";
import { fetchBookReviewsData } from "../features/browseBooks/thunks/bookReviewsThunk";

export default function BrowsePage() {

  const [searchText, setSearchText] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [requestedBook, setRequestedBook] = useState<string | null>(null);
  const [showReviewList, setShowReviewList] = useState(false);

  const dispatch = useAppDispatch();
  const location = useLocation();

  useEffect(() => {
      dispatch(fetchBooksData());
  }, [location.pathname]);

  const handleViewReviews = (book: Book) => {
    setSelectedBook(book);
    setShowReviewList(true);
  }

  return (
   <div className=" space-y-6  ">

      <BrowseHeader searchText={searchText} setSearchText={setSearchText} />

      <BookGrid
        onViewReviews={handleViewReviews}
        onView={(book) => {
          setSelectedBook(book);
          setShowReviewList(false);
          setShowDetailsPopup(true);
        }}
        onRequest={(book) => {
          setSelectedBook(book);
          setShowRequestPopup(true);
        }}
        searchText={searchText}
      />

      {showDetailsPopup && selectedBook && (
        <BookDetailsPopup
          book={selectedBook}
          onClose={() => setShowDetailsPopup(false)}
          onRequest={() => {
            setShowDetailsPopup(false);
            setShowReviewList(false);
            setShowRequestPopup(true);
          }}
        />
      )}

      {showRequestPopup && selectedBook && (
        <RequestPopup
          book={selectedBook}
          onClose={() => setShowRequestPopup(false)}
          onSubmit={async () => {
            setShowRequestPopup(false);
            setRequestedBook(selectedBook.title);
            setShowSuccessPopup(true);
            await dispatch(fetchDashboardData()).unwrap();
            await dispatch(fetchRecentRequestData()).unwrap();
          }}
        />
      )}   

      {showSuccessPopup && (
        <SuccessPopup
          requestedBook={requestedBook}
          onClose={() => setShowSuccessPopup(false)}
        />
      )}

      {showReviewList && selectedBook && (
        <ReviewPopup 
          book={selectedBook}
          onClose={() => {
            setSelectedBook(null);
            setShowReviewList(false);
          }} 
        />
      )}

    </div>
  );
}
