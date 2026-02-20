import { useState } from "react";
import StatsCards from "../Components/Dashboard/StatusCard";
import OverdueAlert from "../Components/Dashboard/OverdueAlert";
import OverdueSection from "../Components/Dashboard/OverdueSection";
import RecentRequests from "../Components/Dashboard/RecentRequest";
 import BorrowedBooks from "../Components/Dashboard/BorrowedBooks";
import UserStats from "../Components/Dashboard/userStatus";
import BookDetailsPopup from "../Components/Dashboard/BooksDetailspopup";
import ConfirmPopup from "../Components/Dashboard/ConfirmPopup";
import DamagePopup from "../Components/Dashboard/DamagePopup";
import ConfirmLostPopup from "../Components/Dashboard/ConfirmLostPopup";


const DashboardTop = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [showDamagePopup, setShowDamagePopup] = useState(false);
  const [showConfirmLost, setShowConfirmLost] = useState(false);

  return (
    <div className="space-y-6">
      <StatsCards />

      <OverdueAlert onView={() => setShowPopup(true)} />

      <OverdueSection onViewDetails={() => setShowDamagePopup(true)} />

      <RecentRequests />

      <BorrowedBooks />

      <UserStats />

      {showPopup && (
        <BookDetailsPopup
          onClose={() => setShowPopup(false)}
          onProcess={() => {
            setShowPopup(false);
            setShowConfirmPopup(true);
          }}
        />
      )}

      {showConfirmPopup && (
        <ConfirmPopup onClose={() => setShowConfirmPopup(false)} />
      )}

      {showDamagePopup && (
        <DamagePopup
          onClose={() => setShowDamagePopup(false)}
          onProcess={() => {
            setShowDamagePopup(false);
            setShowConfirmPopup(true);
          }}
        />
      )}

      {showConfirmLost && (
        <ConfirmLostPopup onClose={() => setShowConfirmLost(false)} />
      )}
    </div>
  );
};

export default DashboardTop;
