import alertIcon from "../../assets/overdue.png";
import doller from "../../assets/doller.png";
import clockwhite from "../../assets/clock white.png";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import { useAppSelector } from "../../store/hooks";

const OverdueAlert = () => {

  const dashboard = useAppSelector((state) => state.dashboard.dashboardStats);

  return (
    
      <div
        className="rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        style={{ background: BACKGROUND.bg_red, color: COLORS.white }}
      >
        <div className="w-full">
          <div className="flex gap-3 items-center pr-4 md:pr-10">

            <div
              className="w-9 h-9 flex items-center justify-center rounded-full"
              style={{ background: BACKGROUND.bg_brown }}
            >
              <img src={alertIcon} className="w-5 h-5 object-contain" alt="" />
            </div>

            <div className="flex">
              <h3
                className="font-semibold text-base sm:text-lg md:text-lg leading-tight"
                style={{ ...FONTS.overdue, color: COLORS.white }}
              >
                Overdue Books Alert!
              </h3>
            </div>
          </div>

          <div
            className="flex flex-col md:flex-row p-2 gap-4 md:gap-6 items-start md:items-center md:justify-between md:pr-5 opacity-90 mt-4"
            style={{ ...FONTS.overdue_sub2, color: COLORS.white }}
          >
            <span className="flex items-center gap-1 text-sm sm:text-base md:text-lg">
              <img src={doller} className="w-4 h-4" alt="" />
              Fine Rate: ₹10 per day
            </span>

            <span className="flex items-center gap-1 text-sm sm:text-base md:text-lg">
              <img src={clockwhite} className="w-4 h-4" alt="" />
              Please return immediately to avoid additional charges
            </span>

            <p
              className="text-xs sm:text-sm md:text-sm leading-tight mt-2 md:mt-0"
              style={{ ...FONTS.overdue_sub1, color: COLORS.white }}
            >
              {`You have ${dashboard.overdueBooks} overdue books with a total fine of ₹${dashboard.totalFines}`}
            </p>
          </div>
        </div>
      </div>
   
  );
};

export default OverdueAlert;
