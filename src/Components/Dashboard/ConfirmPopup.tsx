import React from "react";
import { FONTS, COLORS } from "../../UiConstants";
import close from "../../assets/close.png";
import { useAppSelector } from "../../store/hooks";
import { toast } from "react-hot-toast";

interface Props {
  book: any
  onClose: () => void;
  onBack: () => void;
  onConfirm: (data: any) => void;
  damageType: "damaged" | "lost" | null;
  paymentData: any;
}


const ConfirmPopup: React.FC<Props> = ({ onClose, onConfirm, onBack, damageType , paymentData, book}) => {

  const { name, email, memberSince, phone, address, memberId, booksRead, memId } = useAppSelector(
        (state) => state.member.footerStats);

  const memberYear = memberSince? new Date(memberSince).toLocaleDateString("en-us", { year: "numeric"}) : "--";

  const totalFine = paymentData?.fine || 0;
  const bookAmount = paymentData?.bookAmount || 0;
  const totalAmount = paymentData?.totalAmount || totalFine;

  const logData = {
    issueId: book._id,
    bookId: book?.bookId?._id,
    title: book?.bookId?.title,
    author: book?.bookId?.author,
    memberId: memId,
    memberName: name,
    emial: email,
    phone: phone,
    reason: damageType,
    overdueDays: book.overDue,
    fine: totalFine,
    bookAmount: bookAmount,
    totalAmount: totalAmount,
    dueDate: book.dueDate,
    status: book.status,
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div
        className="bg-white w-full max-w-2xl rounded-lg border-b border-b-[#99A1AF]
 flex flex-col max-h-[85vh]"
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#99A1AF]">
          <h2 style={{ ...FONTS.page_heading, color: COLORS.black }}>
            Confirm Not Returned Status
          </h2>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 space-y-6 text-sm">
          <div>
            <h3
              className=" mb-3"
              style={{
                ...FONTS.page_heading2,
                color: COLORS.black,
              }}
            >
              Book Details
            </h3>
            <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Issue ID
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black1,
                  }}
                >
                  {book?.bookRequestId}
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Issue Date
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  ISBN
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  Due Date
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  Category
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.black1,
                  }}
                >
                  {book?.bookId?.category}
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Overdue by
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.red,
                  }}
                >
                  {book.overDue}
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Rack Location
                </p>
                <p
                  style={{
                    ...FONTS.overdue_sub3_pop,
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
                    color: COLORS.gray3,
                  }}
                >
                  Issue Type
                </p>
                <span
                  className=" bg-[#DBEAFE] mt-1 px-2 py-0.5 rounded-full text-xs inline-block w-fit"
                  style={{
                    ...FONTS.overdue_sub3_pop,
                    color: COLORS.blue,
                  }}
                >
                  {book.issueType}
                </span>
              </div>
            </div>
          </div>
          <div>
            <h3
              className=" mb-3"
              style={{
                ...FONTS.page_heading2,
                color: COLORS.black,
              }}
            >
              Member Information
            </h3>
            <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-2 gap-y-4 gap-x-6 sm:gap-x-10 text-xs">
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Member ID
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  {memId}
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Name
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  {name}
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Email
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  {email}
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Phone
                </p>
                <p
                  style={{
                    ...FONTS.page_heading2,
                    color: COLORS.black,
                  }}
                >
                  +91-{phone}
                </p>
              </div>
              <div>
                <p
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray3,
                  }}
                >
                  Member Since
                </p>
                <p
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.black,
                  }}
                >
                  {memberYear}
                </p>
              </div>
            </div>
          </div>
          <div>
            <h3
              className=" mb-3"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray3,
              }}
            >
              Damage Book Bill Details
            </h3>
            <div className="bg-[#EDF0F5] p-4 text-xs space-y-3  rounded-lg">
              <div className="flex justify-between px-3 py-3   border-b border-b-[#90A1B9]">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  Reason
                </span>
                <span
                  className=" "
                  style={{
                    ...FONTS.pop_lasthead,
                    color: COLORS.black1,
                  }}
                >
                  {damageType === "lost" ? "Lost" : damageType === "damaged" ? "Damaged" : "Overdue"}
                </span>
              </div>
              <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  { damageType === 'lost' ? 'Lost Book Amount' : 
                    damageType === 'damaged' ? 'Damaged Book Amount' : 'Book Amount'}
                </span>
                <span
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.red,
                  }}
                >
                  ₹{bookAmount}
                </span>
              </div>
              <div className="flex justify-between px-3 py-3  border-b border-b-[#90A1B9]">
                <span
                  style={{
                    ...FONTS.overdue_sub3,
                    color: COLORS.gray3,
                  }}
                >
                  Fine Amount :
                </span>
                <span
                 
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.red,
                  }}
                >
                  ₹{totalFine}
                </span>
              </div>
              <div
                className="flex justify-between px-3 py-3 border-b border-b-[#90A1B9]"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.gray3,
                }}
              >
                <span>Total Amount :</span>
                <span
                
                  style={{
                    ...FONTS.requestbutton,
                    color: COLORS.red,
                  }}
                >
                  ₹{totalAmount}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between px-6 py-4 ">
          <button onClick={onBack}
            className="px-6 py-2 text-xs rounded-md border cursor-pointer"
            style={{...FONTS.requestbutton,
              color: COLORS.black,
              borderColor: COLORS.gray,
            }}>
            Go Back
          </button>
          <button
            onClick = {() => { toast.error("Please return the book at library before Pay")}}
            className="px-6 py-2 text-xs rounded-md cursor-pointer"
            style={{
              ...FONTS.requestbutton,
              background: COLORS.red,
              color: COLORS.white,
            }}
          >
            Pay & Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPopup;
