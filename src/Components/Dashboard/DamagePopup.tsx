import React from "react";
import { FONTS, COLORS} from "../../UiConstants";
import close from "../../assets/close.png";
import warningicon from "../../assets/warningicon.png";
import damage from "../../assets/damage.png";
import { useState } from "react";

interface Props {
  book: any
  onClose: () => void;
  onProcess: (data: {
    type: "damaged" | "lost" | null;
    fine: number;
    bookAmount: number;
    totalAmount: number;
  }) => void;
}

const DamagePopup: React.FC<Props> = ({ onClose, onProcess, book }) => {

  const finePerDay = 10;
  const totalFine = book.overDue * finePerDay;

  const [selectedType, setSelectedType] = useState<"damaged" | "lost" | null>( null );

  const handleReset = () => {
    setSelectedType(null);
  }

  const bookAmount = selectedType === "lost" ? book?.bookId?.price : selectedType === "damaged"
    ? Math.floor(book?.bookId?.price * 0.5) : 0;
  const totalAmount = totalFine + bookAmount;
  
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 ">
      <div className="bg-white w-full max-w-2xl rounded-lg shadow-xl max-h-[85vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center justify-between px-5 py-3 border-b">
          <h2 style={{ ...FONTS.page_heading, color: COLORS.black }}>
            Book Details
          </h2>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4 text-sm">
          <div>
            <h2
              className="text-base "
              style={{
                ...FONTS.overdue,
                color: COLORS.black1,
              }}
            >
              {book?.bookId?.title}
            </h2>
            <p
              className=" mt-1"
              style={{
                ...FONTS.overdue_sub1,
                color: COLORS.black1,
              }}
            >
              {book?.bookId?.title}
            </p>
          </div>
          <div
            className="border border-red-300 bg-red-50 rounded-md p-3 text-xs "
            style={{
              color: COLORS.red,
            }}
          >
            <div className="flex items-start gap-2">
              <img src={warningicon} className="w-4 h-4 mt-0.5" alt="" />
              <div>
                <p
                  className="font-medium"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.alertoverdue_popup,
                  }}
                >
                  This book is overdue!
                </p>
                <p
                  className="mt-1"
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.alertoverduesub_popup,
                  }}
                >
                  Overdue by {book.overDue} days. Current Fine: <span className="text-2xl">₹{totalFine} </span>(₹10 per day)
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-8 text-xs">
            <div>
              <p
               
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.issueId}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue Date
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {new Date(book?.issueDate).toISOString().split("T")[0]}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                ISBN
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.isbn}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Due Date
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.red,
                }}
              >
                {new Date(book.dueDate).toISOString().split("T")[0]}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Category
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {" "}
                {book?.bookId?.category}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Overdue By
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.red,
                }}
              >
                {book.overDue} days
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.black1,
                }}
              >
                {book?.bookId?.rackNumber}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Issue Type
              </p>
              <p
                className="bg-[#DBEAFE] mt-1 px-2 py-0.5 rounded-full text-[10px] sm:text-lg inline-block w-fit max-w-full wrap-break-word"
                style={{
                  color: COLORS.blue,
                }}
              >
                {book.issueType}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Fine Amount
              </p>
              <p
                className="mt-1"
                style={{
                  ...FONTS.requestbutton,
                  color: COLORS.red,
                }}
              >
                ₹{totalFine}
              </p>
            </div>
            <div>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.gray,
                }}
              >
                Status
              </p>
              <p
                className="mt-1 text-lg"
                style={{
                 
                  color: COLORS.red,
                }}
              >
                {book.status}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div
              onClick={() => setSelectedType("lost")}
              className={`cursor-pointer rounded-md p-4 text-xs transition-all bg-white
    ${
      selectedType === "lost"
        ? "border border-[#E7000B] shadow-[inset_0px_0px_14px_0px_#E7000B]"
        : "border border-gray-300"
    }
  `}
            >
              <div
                className="flex items-center gap-2"
                style={{
                  ...FONTS.Know_js,
                }}
              >
                <img src={warningicon} className="w-4 h-4" alt="" />
                Lost
              </div>

              <p
                className="mt-2"
                style={{
                  ...FONTS.overdue_sub3,
                }}
              >
                Book has been lost or reported as theft
              </p>
            </div>

            <div
              onClick={() => setSelectedType("damaged")}
              className={`cursor-pointer rounded-md p-4 text-xs transition-all bg-white
    ${
      selectedType === "damaged"
        ? "border-[#F0B100] shadow-[inset_0px_0px_14px_0px_#F0B100]"
        : "border-gray-300 border"
    }
  `}
            >
              <div
                className="flex items-center gap-2"
                style={{
                  ...FONTS.Know_js,
                }}
              >
                <img src={damage} className="w-4 h-4" alt="" />
                DAMAGED
              </div>

              <p
                className="mt-2"
                style={{
                  ...FONTS.overdue_sub3,
                }}
              >
                Book requires maintenance or repair
              </p>
            </div>
          </div>
          <div className="mt-3">
            <h3
              className=" mb-2"
              style={{
                ...FONTS.pop_lasthead,
              }}
            >
              Damage Details
            </h3>

            <div className="bg-gray-100 rounded-md p-3 text-xs">
              <p
                className="flex justify-between"
                style={{
                  ...FONTS.section_column1,
                }}
              >
                <span>{selectedType === 'lost' ? 'Lost Book Amount (₹) :' : selectedType === 'damaged' ?
                  'Damage Amount (₹) :' : 'Book Amount (₹) :'}</span>
                <span>₹{selectedType === 'lost' ? book?.bookId?.price : selectedType === 'damaged' ?
                  Math.floor(book?.bookId?.price*0.5) : 0}</span>
              </p>
              <p className="flex justify-between mt-2"
                style={{ ...FONTS.section_column1 }}>
                <span>Fine Amount (₹) :</span>
                <span className="text-2xl">₹{totalFine}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between gap-3 px-4 sm:px-6 py-4 bg-white">
  
          <button
            onClick={handleReset}
            className="w-full sm:w-auto px-9 py-2 rounded-md border cursor-pointer border-[#99A1AF] bg-blue-500 text-white"
            style={{ ...FONTS.close }}
          >
            Reset
          </button>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-9 py-2 rounded-md border cursor-pointer border-[#99A1AF]"
              style={{ ...FONTS.close, color: COLORS.close }}
            >
              Close
            </button>

            <button
              onClick={() => {
                onProcess({
                  type: selectedType,
                  fine: totalFine,
                  bookAmount,
                  totalAmount,
                });
              }}
              className="w-full sm:w-auto px-5 py-2 rounded-md text-white transition-all duration-200 bg-gray-600"
            >
              Proceed
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default DamagePopup;


