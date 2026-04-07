import { useState } from "react";
import OverdueAlert from "../Components/Dashboard/OverdueAlert";
import OverdueSection from "../Components/Dashboard/OverdueSection";
import RecentRequests from "../Components/Dashboard/RecentRequest";
 import BorrowedBooks from "../Components/Dashboard/BorrowedBooks";
import ConfirmPopup from "../Components/Dashboard/ConfirmPopup";
import DamagePopup from "../Components/Dashboard/DamagePopup";
import FinalConfirmPopup from "../Components/Dashboard/FinalConfirmPopup";

const DashboardTop = () => {
  const [damageType, setDamageType] = useState<"damaged" | "lost" | null>(null);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [showDamagePopup, setShowDamagePopup] = useState(false);
  const [showFinalConfirm, setShowFinalConfirm] = useState(false);
  const [showOverdue, setShowOverdue] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any>(null);
  const [paymentData, setPaymentData] = useState<any>(null);

  return (
    <div className="   space-y-6  ">

      <OverdueAlert 
        showOverdue = {showOverdue}
        onToggle = {() => setShowOverdue(!showOverdue)} />

      {showOverdue && (
        <div className="transition-all duration-300">
          <OverdueSection
            onViewDetails={(book) => {
              setSelectedBook(book);
              setShowDamagePopup(true);
            }}
          />
        </div>
      )}


      <RecentRequests />


      <BorrowedBooks />


      {showConfirmPopup && (
        <ConfirmPopup
          book={selectedBook}
          damageType={damageType}
          paymentData={paymentData}
          onClose={() => setShowConfirmPopup(false)}
          onBack={() => {
            setShowDamagePopup(true);
            setShowConfirmPopup(false);
          }}
          onConfirm={(data) => {
            console.log("Log after confirm to payment :", data);
            setShowConfirmPopup(false);
            setShowFinalConfirm(true);
          }}
        />
      )}


      {showDamagePopup && (
        <DamagePopup
          book={selectedBook}
          onClose={() => setShowDamagePopup(false)}
          onProcess={(data) => {
            setDamageType(data.type);
            setPaymentData(data);
            setShowDamagePopup(false);
            setShowConfirmPopup(true);
          }}
        />
      )}


      {showFinalConfirm && (
        <FinalConfirmPopup onClose={() => setShowFinalConfirm(false)} />
      )}
      
    </div>
  );
};

export default DashboardTop;

