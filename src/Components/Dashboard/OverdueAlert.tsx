import alertIcon from "../../assets/overdue.png";
import doller from "../../assets/doller.png";
import clockwhite from "../../assets/clock white.png";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

type Props = { showOverdue: boolean; onToggle:() => void; }


const OverdueAlert = ({ showOverdue, onToggle}: Props) => {

  const dispatch = useAppDispatch();
  const dashboard = useAppSelector((state) => state.dashboard.dashboardStats);

  return (
    
      <div
        className="rounded-xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        style={{ background: BACKGROUND.bg_red, color: COLORS.white }}
      >
        <div className="flex gap-3 w-full">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center"
            style={{ background: BACKGROUND.bg_red, color: COLORS.alert_bg }}
          >
            <div
              className="w-9 h-9 flex items-center justify-center rounded-full"
              style={{ background: BACKGROUND.bg_brown }}
            >
              <img src={alertIcon} className="w-5 h-5 object-contain" alt="" />
            </div>
          </div>

          <div className="w-full">
            <div className="flex text-lg md:justify-between">
              <h3
                className="font-semibold text-lg leading-tight"
                style={{ ...FONTS.overdue, color: COLORS.white }}
              >
                Overdue Books Alert!
              </h3>

              <button className="p-2.5 cursor-pointer  rounded-2xl w-fit flex gap-2.5 font-bold" style={{ backgroundColor: BACKGROUND.bg_white, color: COLORS.red}}
                onClick={onToggle}>
                {showOverdue? "Close OverDue Books" : "View OverDue Books"}
              </button>
            </div>

            <p
              className="text-sm leading-tight mt-4"
              style={{ ...FONTS.overdue_sub1, color: COLORS.white }}
            >
              {`You have ${dashboard.overdueBooks} overdue books with a total fine of ₹${dashboard.totalFines}`}
            </p>

            <div
              className="flex flex-wrap gap-x-6 gap-y-1 text-xs opacity-90 mt-4"
              style={{ ...FONTS.overdue_sub2, color: COLORS.white }}
            >
              <span className="flex items-center gap-1">
                <img src={doller} className="w-4 h-4" alt="" />
                Fine Rate: ₹10 per day
              </span>

              <span className="flex items-center gap-1">
                <img src={clockwhite} className="w-4 h-4" alt="" />
                Please return immediately to avoid additional charges
              </span>
            </div>
          </div>
        </div>
      </div>
   
  );
};

export default OverdueAlert;
