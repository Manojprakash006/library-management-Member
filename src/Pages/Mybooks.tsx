import { useState } from "react";
import StatsCards from "../Components/MyBooks/StatusCard";;
import ActiveBookCard from "../Components/MyBooks/ActivebookCard";
import OverdueBookCard from "../Components/MyBooks/OverdueBookCard";
import UserStats from "../Components/MyBooks/UserStatus";

import RenewPopup from "../Components/MyBooks/Popups/RenewPopup";
import RenewSuccessPopup from "../Components/MyBooks/Popups/RenewSuccessPopup";
import ReviewPopup from "../Components/MyBooks/Popups/ReviewPopup";
import BookDetailsPopup from "../Components/MyBooks/Popups/BookDetailsPopup";
import OverdueDetailsPopup from "../Components/MyBooks/Popups/OverdueDetailsPopup";


export default function MyBooks() {
  const [showRenew, setShowRenew] = useState(false);
  const [showRenewSuccess, setShowRenewSuccess] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [showBookDetails, setShowBookDetails] = useState(false);
  const [showOverdueDetails, setShowOverdueDetails] = useState(false);

  const [rating, setRating] = useState(0);

  return (
    <div className="min-h-screen p-4 space-y-6">
      <StatsCards />

      <ActiveBookCard
        onRenew={() => setShowRenew(true)}
        onView={() => setShowBookDetails(true)}
        onReview={() => setShowReview(true)}
      />

      <OverdueBookCard onView={() => setShowOverdueDetails(true)} />

      <UserStats />

      {showRenew && (
        <RenewPopup
          onClose={() => setShowRenew(false)}
          onConfirm={() => {
            setShowRenew(false);
            setShowRenewSuccess(true);
          }}
        />
      )}

      {showRenewSuccess && (
        <RenewSuccessPopup onClose={() => setShowRenewSuccess(false)} />
      )}

      

      {showReview && (
        <ReviewPopup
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
          onClose={() => setShowBookDetails(false)}
          onRenew={() => {
            setShowBookDetails(false);
            setShowRenew(true);
          }}
        />
      )}

      {showOverdueDetails && (
        <OverdueDetailsPopup onClose={() => setShowOverdueDetails(false)} />
      )}
    </div>
  );
}
