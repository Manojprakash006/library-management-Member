import { useEffect, useState } from "react";
import book1 from "../assets/book1.png";
import RenewPopup from "../Components/MyBooks/Popups/RenewPopup";
import RenewSuccessPopup from "../Components/MyBooks/Popups/RenewSuccessPopup";
import ReviewPopup from "../Components/MyBooks/Popups/ReviewPopup";
import BookDetailsPopup from "../Components/MyBooks/Popups/BookDetailsPopup";
import { FONTS, COLORS, BACKGROUND } from "../UiConstants";
import { useAppSelector } from "../store/hooks";
import BookCard from "../Components/MyBooks/ActivebookCard";
import { useAppDispatch } from "../store/hooks";
import { fetchRenewBooksData } from "../features/myBooks/thunks/renewBooksThunk";
import type { Book } from "../DataTypes/type";
import { createReviewThunk } from "../features/myBooks/thunks/createReviewThunk";
import ConfirmPopup from "../Components/Dashboard/ConfirmPopup";
import DamagePopup from "../Components/Dashboard/DamagePopup";
import FinalConfirmPopup from "../Components/Dashboard/FinalConfirmPopup";
import { fetchBooksData } from "../features/myBooks/thunks/myBooksThunk";


export default function MyBooks() {
  const [showRenew, setShowRenew] = useState(false);
  const [showRenewSuccess, setShowRenewSuccess] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [showBookDetails, setShowBookDetails] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [damageType, setDamageType] = useState<"damaged" | "lost" | null>(null);
  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [showDamagePopup, setShowDamagePopup] = useState(false);
  const [showFinalConfirm, setShowFinalConfirm] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);
  const dispatch = useAppDispatch();
  const { loading: reviewLoading, error: reviewError } = useAppSelector((state) => state.review);
  const { data: myBooks, loading, error } = useAppSelector((state) => state.myBooks);

  useEffect(() => {
    dispatch(fetchBooksData());
  }, [dispatch]);

  const totalMyBooks = myBooks?.filter((book) => book.status !== "Returned").length || 0;

  const handlePayFine = (book: any) => {
    const normalizedBook = { ...book, overDue: book.overDue ?? book.daysOverdue ?? 0 };
    setSelectedBook(normalizedBook);     
    setShowDamagePopup(true);
  };

  const handleRenew = (book: any) => {
    setSelectedBook(book);
    setShowRenew(true);
  };

  const handleReview = (book: any) => {
    console.log("book clicked :", book);
    setSelectedBook(book);
    setShowReview(true);
  };

  const handleView = (book: any) => {
    setSelectedBook(book);
    setShowBookDetails(true);
  };

  const [rating, setRating] = useState(0);

  console.log("my books data :", myBooks);

  return (
    <div className="  space-y-6">
      
        <div
          className="  rounded-lg px-4 py-3 flex items-center  gap-2   w-full "
          style={{
            background: BACKGROUND.bg_lightblue,
          }}
        >
          <img src={book1} alt="icon" className="w-6 h-6" />
          <h1
            className="text-xl font-semibold "
            style={{
              ...FONTS.page_heading,
              color: COLORS.black1,
            }}
          >
            My Books ({totalMyBooks})
          </h1>
        </div>

        { loading && <p>Loading Books...</p>}
        { error && <p className="text-red-500">Error loading books</p>}

        <BookCard
          books = {myBooks || []}
          onRenew={handleRenew}
          onView={handleView}
          onReview={handleReview}
          onPayFine={handlePayFine}
        />

        {reviewError && (
          <p className="text-red-500 text-sm px-2"> 
            { typeof reviewError === "string"? reviewError : reviewError?.message || 
            "Something went wrong"} </p>
        )}

        {showRenew && (
          <RenewPopup
            book={selectedBook}
            onClose={() => setShowRenew(false)}
            onConfirm={async () => {
              if (!selectedBook) return;
              try {
                await dispatch( fetchRenewBooksData({ issueId: selectedBook._id })).unwrap();
                console.log("Selected Book FULL:", selectedBook);
                console.log("Issue ID:", selectedBook?._id);
                console.log("Book ID:", selectedBook?.bookId?._id);
                dispatch(fetchBooksData());
                setShowRenew(false);
                setShowRenewSuccess(true);
              } catch (error) {
                console.error("Renew failed:", error);
              }
            }}
          />
        )}

        {showRenewSuccess && (
          <RenewSuccessPopup 
          book={selectedBook}
          onClose={() => setShowRenewSuccess(false)} />
        )}

        {showReview && (
          <ReviewPopup
            book={selectedBook}
            rating={rating}
            setRating={setRating}
            onClose={() => {setShowReview(false); setRating(0)}}
            loading = {reviewLoading}
            onSubmit={ async (data) => {

              if(!selectedBook) return;

              if (data.rating === 0) {
                alert("Please select rating");
                return;
              }

              const token = localStorage.getItem("authToken");

              if(!token) {
                alert("User not logged in");
                return;
              }

              const decoded: any = JSON.parse(atob(token.split(".")[1]));

              const memberID = decoded.userId || decoded.id;
              const memberName = decoded.name || decoded.username || decoded.email || "Member";

              if(!memberID || !memberName) {
                alert("invalid token data");
                return;
              }

              const finalBookId = typeof selectedBook.bookId === "string" ? selectedBook.bookId : selectedBook.bookId?._id;

              try {
                await dispatch(createReviewThunk({
                  bookId: finalBookId,
                  memberId: memberID,
                  memberName: memberName,
                  rating: data.rating,
                  reviewTitle: data.reviewTitle,
                  review: data.review,
                  recommended: data.recommended,
                })).unwrap();

                console.log("API HIT SUCCESS");

                dispatch(fetchBooksData());
                setRating(0);
                setShowReview(false);

              } catch (error) {
                console.log("API ERROR ", error);
              }
            }}
          />
        )}

        {showBookDetails && (
          <BookDetailsPopup
            book={selectedBook}
            onClose={() => setShowBookDetails(false)}
            onRenew={() => {
              setShowBookDetails(false);
              setShowRenew(true);
            }}
          />
        )}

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
}


