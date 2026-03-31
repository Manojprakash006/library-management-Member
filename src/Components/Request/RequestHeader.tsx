import React from 'react'
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import request1 from "../../assets/request1.png";
import { useAppSelector } from '../../store/hooks';

const RequesrHeader = () => {

  const requests = useAppSelector((state) => state.recentRequests.data);
  const myRequestCount = requests.length;

  return (
   
      <div
        className="  rounded-lg px-4 py-3 flex items-center gap-2 mb-6  mt-5  w-full sm:w-auto"
        style={{
          background: BACKGROUND.bg_lightyellow1,
        }}
      >
        <img src={request1} alt="icon" className="w-5 h-5 shrink-0" />
        <h2
          className="font-semibold text-gray-800 text-sm truncate"
          style={{
            ...FONTS.page_heading,
            color: COLORS.black1,
          }}
        >
          My Requests ({myRequestCount})
        </h2>
      </div>
    
  );
}

export default RequesrHeader