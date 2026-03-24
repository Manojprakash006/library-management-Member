import HistoryList from "../Components/History/HistoryList";
import ReviewsSection from "../Components/History/ReviewsSection";
import BookDetailsPopup from "../Components/History/Popup/BookDetailspopup";
import ReviewPopup from "../Components/History/Popup/ReviewPopup"
import EditReviewPopup from "../Components/History/Popup/EditReviewPopup";
import { useState } from "react";
import RequestPopup from "../Components/History/Popup/RequestPopup";
import SuccessPopup from "../Components/History/Popup/SuccessPopup";




export default function ReadingHistory() {
  const [showPopup, setShowPopup] = useState(false);
  const [showRequestPopup, setShowRequestPopup] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [showReviewPopup, setShowReviewPopup] = useState(false);
  const [showEditPopup, setShowEditPopup] = useState(false);

  return (
    <div className="space-y-3 bg-white ">
      <div className=" py-3">
        <HistoryList
          onView={() => setShowPopup(true)}
          onBorrow={() => setShowRequestPopup(true)}
          onReview={() => setShowReviewPopup(true)}
        />
      </div>

      <ReviewsSection
        onViewReview={() => setShowReviewPopup(true)}
        onEditReview={() => setShowEditPopup(true)}
      />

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

      {/* {showEditPopup && (
        <EditReviewPopup onClose={() => setShowEditPopup(false)} />
      )} */}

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


