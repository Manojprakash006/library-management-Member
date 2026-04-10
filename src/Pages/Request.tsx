import { useState } from "react";
import RequestCardsSection from "../Components/Request/RequestCardsSection";
import CancelPopup from "../Components/Request/CancelPopup";
import CancelSuccessPopup from "../Components/Request/CancelSuccessPopup";
import RequestDetailsPopup from "../Components/Request/RequestDetailsPopup";
import RejectedDetailsPopup from "../Components/Request/RejectedDetailsPopup";
import EmailPreviewPopup from "../Components/Request/EmailPreviewPopup";
import DeclineEmailPopup from "../Components/Request/DeclineEmailPopup";
import RequesrHeader from "../Components/Request/RequestHeader";

export default function MyRequests() {
  const [showCancel, setShowCancel] = useState(false);
  const [showCancelSuccess, setShowCancelSuccess] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showRejected, setShowRejected] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showDecline, setShowDecline] = useState(false);
 const [selectedRequest, setSelectedRequest] = useState<any | null>(
   null,
 );

  const handleViewDetails = (req:any) => {
    setSelectedRequest(req);
    setShowDetails(true);
  };

  return (
    <div className=" bg-white space-y-6">
      <RequesrHeader />

      <RequestCardsSection
        onCancel={() => setShowCancel(true)}
       
        onViewDetails={handleViewDetails}
        onViewRejected={() => setShowRejected(true)}
        onViewEmail={() => setShowEmail(true)}
        onViewDecline={() => setShowDecline(true)}
      />

      {showCancel && (
        <CancelPopup
          onClose={() => setShowCancel(false)}
          onConfirm={() => {
            setShowCancel(false);
            setShowCancelSuccess(true);
          }}
        />
      )}

      {showCancelSuccess && (
        <CancelSuccessPopup onClose={() => setShowCancelSuccess(false)} />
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

      {showEmail && <EmailPreviewPopup onClose={() => setShowEmail(false)} />}

      {showDecline && (
        <DeclineEmailPopup onClose={() => setShowDecline(false)} />
      )}
    </div>
  );
}
