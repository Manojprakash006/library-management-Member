import { useState } from "react";
import RequestCardsSection from "../Components/Request/RequestCardsSection";
import CancelPopup from "../Components/Request/CancelPopup";
import CancelSuccessPopup from "../Components/Request/CancelSuccessPopup";
import RequestDetailsPopup from "../Components/Request/RequestDetailsPopup";
import RejectedDetailsPopup from "../Components/Request/RejectedDetailsPopup";
import EmailPreviewPopup from "../Components/Request/EmailPreviewPopup";
import DeclineEmailPopup from "../Components/Request/DeclineEmailPopup";
import RequesrHeader from "../Components/Request/RequestHeader";
import { useAppDispatch } from "../store/hooks";
import { cancelRequestThunk } from "../features/bookRequest";
import { fetchRecentRequestData } from "../features/dashboard/thunks/recentRequestThunk";

export default function MyRequests() {
  const dispatch = useAppDispatch();

  const [showCancel, setShowCancel] = useState(false);
  const [showCancelSuccess, setShowCancelSuccess] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showRejected, setShowRejected] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showDecline, setShowDecline] = useState(false);

  const [selectedRequest, setSelectedRequest] = useState<any | null>(null);

  const handleViewDetails = (req: any) => {
    setSelectedRequest(req);
    setShowDetails(true);
  };

  const handleCancelClick = (req: any) => {
    setSelectedRequest(req);
    setShowCancel(true);
  };

  return (
    <div className="bg-white space-y-6">
      <RequesrHeader />

      <RequestCardsSection
        onCancel={handleCancelClick}
        onViewDetails={handleViewDetails}
        onViewRejected={() => setShowRejected(true)}
        onViewEmail={() => setShowEmail(true)}
        onViewDecline={() => setShowDecline(true)}
      />

      {showCancel && selectedRequest && (
        <CancelPopup
          onClose={() => setShowCancel(false)}
          request={selectedRequest}
          onConfirm={() => {
            dispatch(cancelRequestThunk(selectedRequest._id))
              .unwrap()
              .then(() => {
                setShowCancel(false);
                setShowCancelSuccess(true);
                dispatch(fetchRecentRequestData() as any);
              })
              .catch((err: any) => {
                console.error("Failed to cancel: ", err);
                setShowCancel(false);
              });
          }}
        />
      )}

      {showCancelSuccess && selectedRequest && (
        <CancelSuccessPopup
          onClose={() => setShowCancelSuccess(false)}
          request={selectedRequest}
        />
      )}

      {showDetails && selectedRequest && (
        <RequestDetailsPopup
          onClose={() => setShowDetails(false)}
          request={selectedRequest}
        />
      )}

      {showRejected && (
        <RejectedDetailsPopup onClose={() => setShowRejected(false)} />
      )}

      {showEmail && (
        <EmailPreviewPopup onClose={() => setShowEmail(false)} />
      )}

      {showDecline && (
        <DeclineEmailPopup onClose={() => setShowDecline(false)} />
      )}
    </div>
  );
}