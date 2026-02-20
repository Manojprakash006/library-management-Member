import React from "react";
import { FONTS, COLORS } from "../../UiConstants";
import close from "../../assets/close.png";
import tick from "../../assets/tick.png";

interface Props {
  onClose: () => void;
}

const FinalConfirmPopup: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[70] p-4">
      <div className="bg-white w-full max-w-md rounded-lg shadow-xl flex flex-col">
        
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5E7EB]">
          <h2
            style={{
              ...FONTS.page_heading,
              color: COLORS.black,
            }}
          >
            Confirmation Successful
          </h2>

          <button onClick={onClose}>
            <img src={close} className="w-4 h-4" alt="close" />
          </button>
        </div>

        <div className="px-6 py-6 text-center space-y-4">
          <div className="flex justify-center">
            <img src={tick} alt="success" className="w-7 h-7" />
          </div>

          <p
            style={{
              ...FONTS.page_heading2,
              color: COLORS.black1,
            }}
          >
            Status Updated Successfully!
          </p>

          <p
            className="text-sm"
            style={{
              ...FONTS.section_column1,
              color: COLORS.gray3,
            }}
          >
            The book status has been updated and recorded successfully.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FinalConfirmPopup;
