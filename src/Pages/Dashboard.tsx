import { useState } from "react";
import OverdueAlert from "../Components/Dashboard/OverdueAlert";
import OverdueSection from "../Components/Dashboard/OverdueSection";
import RecentRequests from "../Components/Dashboard/RecentRequest";
 import BorrowedBooks from "../Components/Dashboard/BorrowedBooks";
import BookDetailsPopup from "../Components/Dashboard/BooksDetailspopup";
import ConfirmPopup from "../Components/Dashboard/ConfirmPopup";
import DamagePopup from "../Components/Dashboard/DamagePopup";
import FinalConfirmPopup from "../Components/Dashboard/FinalConfirmPopup";

const DashboardTop = () => {
  const [damageType, setDamageType] = useState<"damaged" | "lost" | null>(null);
  const [showPopup, setShowPopup] = useState(false);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [showDamagePopup, setShowDamagePopup] = useState(false);
  const [showFinalConfirm, setShowFinalConfirm] = useState(false);
  const [showOverdue, setShowOverdue] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any>(null);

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
              // setDamageType(book);
              setShowDamagePopup(true);
            }}
          />
        </div>
      )}

      <RecentRequests />

      <BorrowedBooks />

      {showPopup && (
        <BookDetailsPopup
          onClose={() => setShowPopup(false)}
          onProcess={() => {
            setShowConfirmPopup(true);
          }}
        />
      )}

      

      {showConfirmPopup && (
        <ConfirmPopup
          book = {selectedBook}
          damageType={damageType}
          onClose={() => setShowConfirmPopup(false)}
          onConfirm={(data) => {
            console.log("Log after confirm to payment :", data)
            setShowConfirmPopup(false);
            setShowFinalConfirm(true);
          }}
        />
      )}

      

      {showDamagePopup && (
        <DamagePopup
          book = {selectedBook}
          onClose={() => setShowDamagePopup(false)}
          onProcess={(type) => {
            setDamageType(type);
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
function dispatch(arg0: any) {
  throw new Error("Function not implemented.");
}

