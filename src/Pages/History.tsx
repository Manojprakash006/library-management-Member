import StatsCards from "../Components/History/StatusCards";
import HistoryList from "../Components/History/HistoryList";
import ReviewsSection from "../Components/History/ReviewsSection";
import BookDetailsPopup from "../Components/History/Popup/BookDetailspopup";
import EditReviewpopup from "../Components/History/Popup/EditReviewPopup"
import Requestpopup from "../Components/History/Popup/RequestPopup";
import ReviewPopup from "../Components/History/Popup/ReviewPopup"
import Successpopup from "../Components/History/Popup/SuccessPopup"
import EditReviewPopup from "../Components/History/Popup/EditReviewPopup";
import { useState } from "react";
import RequestPopup from "../Components/History/Popup/RequestPopup";
import SuccessPopup from "../Components/History/Popup/SuccessPopup";
import UserStats from "../Components/History/UserStats";




export default function ReadingHistory() {
  const [showPopup, setShowPopup] = useState(false);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="px-4 py-6 space-y-6">
        <StatsCards />

        <HistoryList
          onView={() => setShowPopup(true)}
          onBorrow={() => setShowRequestPopup(true)}
          onReview={() => setShowReviewPopup(true)}
        />

        <ReviewsSection />
        <UserStats />
     
 </div>
      {showPopup && <BookDetailsPopup onClose={() => setShowPopup(false)} />}

      {showRequestPopup && (
        <RequestPopup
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
        <EditReviewPopup onClose={() => setShowEditPopup(false)} />
      )}
    </div>
  );
}
