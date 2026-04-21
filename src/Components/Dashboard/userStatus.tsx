
import { BACKGROUND, COLORS, FONTS} from "../../UiConstants";
import send from "../../assets/send.png";
import request from "../../assets/request.png";
import profile from "../../assets/profile.png";
import { FONTSIZE, FONTWEIGHT } from "../../UiConstants/constantRegister";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchFooterStats } from "../../features/member/thunks/memberThunk";
import { useEffect } from "react";

const FooterStatusCard = () => {

  const dispatch = useAppDispatch();

  const { booksRead, memberSince } = useAppSelector(
    (state) => state.member.footerStats);

  const requests = useAppSelector((state) => state.recentRequests.data);
  const totalMyRequest = requests?.length || 0;

  useEffect(() => {
    dispatch(fetchFooterStats());
  }, [dispatch]);

  const formattedDate = memberSince? new Date(memberSince).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      }) : "--";

  return (
    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-6 mb-10">
          <div
            className={`flex items-center gap-5 border p-5 rounded-xl`}
            style={{backgroundColor: BACKGROUND.memberStatsGreenBG, borderColor: COLORS.memberStatsGreenColor}}
          >
            <div className={` p-2 w-12 h-12 flex justify-center items-center rounded-full`} style={{backgroundColor: COLORS.memberStatsGreenColor}}>
              <img src={request} className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2.5">
              <p
                className={`leading-9 text-xl md:text-3xl`}
                style={{ ...FONTWEIGHT[700], color: COLORS.memberStatsGreenColor}}
              >
                {booksRead}
              </p>
              <p
                className={` ${FONTSIZE[16]} leading-5`}
                style={{...FONTWEIGHT[400], color: COLORS.memberStatsGreenColor}}
              >
                Books Read
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-5 border p-5 rounded-xl`}
            style={{backgroundColor: BACKGROUND.memberStatsBlueBG, borderColor: COLORS.memberStatsBlueColor}}
          >
            <div className={` p-2 w-12 h-12 flex justify-center items-center rounded-full`} style={{backgroundColor: COLORS.memberStatsBlueColor}}>
              <img src={send} className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2.5"> 
              <p
                className={`leading-9 text-xl md:text-3xl`}
                style={{ ...FONTWEIGHT[700], color: COLORS.memberStatsBlueColor}}
              >
                {totalMyRequest}
              </p>
              <p
                className={` ${FONTSIZE[16]} leading-5`}
                style={{...FONTWEIGHT[400], color: COLORS.memberStatsBlueColor}}
              >
                Total Requests
              </p>
            </div>
          </div>

          <div
            className={`flex items-center gap-5 border p-5 rounded-xl`}
            style={{backgroundColor: BACKGROUND.memberStatsPurpleBG, borderColor: COLORS.memberStatsPurpleColor}}
          >
            <div className={` p-2 w-12 h-12 flex justify-center items-center rounded-full`} style={{backgroundColor: COLORS.memberStatsPurpleColor}}>
              <img src={profile} className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-2.5">
              <p
                className={`leading-9 text-xl md:text-3xl`}
                style={{ ...FONTWEIGHT[700], color: COLORS.memberStatsPurpleColor}}
              >
              {formattedDate}
              </p>
              <p
                className={` ${FONTSIZE[16]} leading-5`}
                style={{...FONTWEIGHT[400], color: COLORS.memberStatsPurpleColor}}
                >
                Member Since
              </p>
            </div>
          </div>
          
      </div>
   
  );
};

export default FooterStatusCard;
