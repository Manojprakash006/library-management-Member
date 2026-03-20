import React from "react";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import send from "../../assets/send.png";
import request from "../../assets/request.png";
import profile from "../../assets/profile.png";

const MemberStats = () => {

  const member = {
    memberId: "MEM124",
    name: "RAVI",
    email: "ravi@gmail.com",
    borrowingHistory: [
      { id: 1 },
      { id: 2 },
      { id: 3 },
      { id: 4 },
    ],
    membershipDate: "2026-03-20T07:23:57.993+00:00",
    totalBookRead: 10,
  };

  const totalRequests = member.borrowingHistory.length;

  const memberSince = new Date(member.membershipDate).toLocaleDateString(
    "en-IN",
    {
      month: "short",
      year: "numeric",
    }
  );

    return (
    
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-6">
          
          <div
            className={`flex items-center gap-5  border-2 p-5 rounded-xl`} 
            style={{backgroundColor: BACKGROUND.memberStatsGreenBG, borderColor: COLORS.memberStatsGreenColor}}
          >
            <div className={` p-2 w-12 h-12 flex justify-center items-center rounded-full`} style={{backgroundColor: COLORS.memberStatsGreenColor}}>
              <img src={request} alt="Book Read icon" className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2.5">
              <p
                className={`text-lg font-semibold leading-9`}
                style={{
                  ...FONTS.value, color: COLORS.memberStatsGreenColor
                }}
              >
                {member.totalBookRead}
              </p>
              <p
                className={`text-xs leading-5`}
                style={{
                  ...FONTS.section_column2,color: COLORS.memberStatsGreenColor
                }}
              >
                Books Read
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-5  border-2 p-5 rounded-xl`} 
            style={{backgroundColor: BACKGROUND.memberStatsBlueBG, borderColor: COLORS.memberStatsBlueColor}}
          >
            <div className={` p-2 w-12 h-12 flex justify-center items-center rounded-full`} style={{backgroundColor: COLORS.memberStatsBlueColor}}>
              <img src={send} alt="Book Read icon" className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2.5">
              <p
                className={`text-lg font-semibold leading-9`}
                style={{
                  ...FONTS.value, color: COLORS.memberStatsBlueColor
                }}
              >
                {totalRequests}
              </p>
              <p
                className={`text-xs leading-5`}
                style={{
                  ...FONTS.section_column2,color: COLORS.memberStatsBlueColor
                }}
              >
                Total Request
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-5  border-2 p-5 rounded-xl`} 
            style={{backgroundColor: BACKGROUND.memberStatsPurpleBG, borderColor: COLORS.memberStatsPurpleColor}}
          >
            <div className={` p-2 w-12 h-12 flex justify-center items-center rounded-full`} style={{backgroundColor: COLORS.memberStatsPurpleColor}}>
              <img src={profile} alt="Book Read icon" className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2.5">
              <p
                className={`text-lg font-semibold leading-9`}
                style={{
                  ...FONTS.value, color: COLORS.memberStatsPurpleColor
                }}
              >
                {memberSince}
              </p>
              <p
                className={`text-xs leading-5`}
                style={{
                  ...FONTS.section_column2,color: COLORS.memberStatsPurpleColor
                }}
              >
                Member Since
              </p>
            </div>
          </div>

      </div>

      
   
  );
}
export default MemberStats;