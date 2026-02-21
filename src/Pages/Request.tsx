import { useState } from "react";
import StatusCard from "../Components/Request/StatusCard";
import RequestCardsSection from "../Components/Request/RequestCardsSection";
import CancelPopup from "../Components/Request/CancelPopup";
import CancelSuccessPopup from "../Components/Request/CancelSuccessPopup";
import RequestDetailsPopup from "../Components/Request/RequestDetailsPopup";
import RejectedDetailsPopup from "../Components/Request/RejectedDetailsPopup";
import EmailPreviewPopup from "../Components/Request/EmailPreviewPopup";
import DeclineEmailPopup from "../Components/Request/DeclineEmailPopup";
import RequesrHeader from "../Components/Request/RequestHeader";
import UserStats from "../Components/Request/UserStatus";

export default function MyRequests() {
  const [showCancel, setShowCancel] = useState(false);
  const [showCancelSuccess, setShowCancelSuccess] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showRejected, setShowRejected] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showDecline, setShowDecline] = useState(false);

  return (
    <div className=" bg-white space-y-6">
      <StatusCard />
      <RequesrHeader />

      <RequestCardsSection
        onCancel={() => setShowCancel(true)}
        onViewDetails={() => setShowDetails(true)}
        onViewRejected={() => setShowRejected(true)}
        onViewEmail={() => setShowEmail(true)}
        onViewDecline={() => setShowDecline(true)}
      />
      <UserStats />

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

      {showDetails && (
        <RequestDetailsPopup onClose={() => setShowDetails(false)} />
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
