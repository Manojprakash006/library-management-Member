import { useState } from "react";
import StatsCards from "../Components/BrowseBooks/statusCards";
import BrowseHeader from "../Components/BrowseBooks/BrowseHeader";
import BookGrid from "../Components/BrowseBooks/BookGrid";
import UserStats from "../Components/BrowseBooks/UserStats";
import BookDetailsPopup from "../Components/BrowseBooks/BookDetailsPopup";
import RequestPopup from "../Components/BrowseBooks/RequestPopup";
import SuccessPopup from "../Components/BrowseBooks/successPopup";
import type { Book } from "../DataTypes/type";


export default function BrowsePage() {
  const [searchText, setSearchText] = useState("");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [requestedBook, setRequestedBook] = useState<string | null>(null);

  

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      <StatsCards />

      <BrowseHeader searchText={searchText} setSearchText={setSearchText} />

      <BookGrid
        onView={(book) => {
          setSelectedBook(book);
          setShowDetailsPopup(true);

        
        }}
        onRequest={(book) => {
          setSelectedBook(book);
          setShowRequestPopup(true);
        }}
      />

      <UserStats />

      {showDetailsPopup && selectedBook && (
        <BookDetailsPopup
          book={selectedBook}
          onClose={() => setShowDetailsPopup(false)}
          onRequest={() => {
            setShowDetailsPopup(false);
            setShowRequestPopup(true);
          }}
        />
      )}

      {showRequestPopup && selectedBook && (
        <RequestPopup
          book={selectedBook}
          onClose={() => setShowRequestPopup(false)}
          onSubmit={() => {
            setShowRequestPopup(false);
            setRequestedBook(selectedBook.title);
            setShowSuccessPopup(true);
          }}
        />
      )}

      {showSuccessPopup && (
        <SuccessPopup
          requestedBook={requestedBook}
          onClose={() => setShowSuccessPopup(false)}
        />
      )}
    </div>
  );
}
