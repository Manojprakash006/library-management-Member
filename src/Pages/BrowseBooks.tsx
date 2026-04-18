import { useEffect, useState, useRef } from "react";
import BrowseHeader from "../Components/BrowseBooks/BrowseHeader";
import BookGrid from "../Components/BrowseBooks/BookGrid";
import BookDetailsPopup from "../Components/BrowseBooks/BookDetailsPopup";
import RequestPopup from "../Components/BrowseBooks/RequestPopup";
import SuccessPopup from "../Components/BrowseBooks/successPopup";
import type { Book } from "../DataTypes/type";
import ReviewPopup from "../Components/BrowseBooks/ReviewPopup";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchDashboardData } from "../features/dashboard/thunks/dashboardThunk";
import { fetchRecentRequestData } from "../features/dashboard/thunks/recentRequestThunk";
import { useLocation } from "react-router-dom";
import { fetchBrowseBooksData } from "../features/browseBooks/thunks/browseBooksThunk";
import { setPagination } from "../store/slices/browseBooks/browseBooksSlice";
import Pagination from "../Shared/Pagination";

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
  const { total, page, limit, totalPages } = useAppSelector((state) => state.browseBooks);
  const lastFetchRef = useRef<{page:number, limit:number}>({page: 0, limit: 0});

  useEffect(() => {
    if(location.pathname === "/books") {
      const lastFetch = lastFetchRef.current;
      if (lastFetch.page !== page || lastFetch.limit !== limit) {
        dispatch(fetchBrowseBooksData({ page, limit }));
        lastFetchRef.current = { page, limit };
      }
    }
  }, [location, dispatch, page, limit]);

  const handlePageChange = (newPage: number) => {
    dispatch(setPagination({ page: newPage, limit }));
  };

  const handleViewReviews = (book: Book) => {
    setSelectedBook(book);
    setShowReviewList(true);
  }

  return (
    <div className=" space-y-6 pb-8">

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

      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalEntries={total}
          limit={limit}
        />
      )}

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
