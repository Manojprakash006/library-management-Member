

import alertIcon from "../../assets/overdue.png";
import doller from "../../assets/doller.png";
import clockwhite from "../../assets/clock white.png";
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";

type Props = {
  onView: () => void;
};

const OverdueAlert = ({ onView }: Props) => {
  return (
    <div className="-mx-4 md:-mx-6">
      <div
        className="rounded-xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        style={{ background: BACKGROUND.bg_red, color: COLORS.white }}
      >
        <div className="flex gap-3">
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

          <div>
            <h3
              className="font-semibold text-lg leading-tight"
              style={{ ...FONTS.overdue, color: COLORS.white }}
            >
              Overdue Books Alert!
            </h3>

            <p
              className="text-sm leading-tight mt-4"
              style={{ ...FONTS.overdue_sub1, color: COLORS.white }}
            >
              You have 4 overdue books with a total fine of ₹215
            </p>

            <div
              className="flex flex-wrap gap-x-6 gap-y-1 text-xs opacity-90 mt-4"
              style={{ ...FONTS.overdue_sub2, color: COLORS.white }}
            >
              <span className="flex items-center gap-1">
                <img src={doller} className="w-4 h-4" alt="" />
                Fine Rate: ₹5 per day
              </span>

              <span className="flex items-center gap-1">
                <img src={clockwhite} className="w-4 h-4" alt="" />
                Please return immediately
              </span>
            </div>
          </div>
        </div>

        {/* <button
          onClick={onView}
          className="px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-red-100 transition w-full sm:w-auto text-center"
          style={{
            ...FONTS.requestbutton,
            color: COLORS.red,
            background: BACKGROUND.bg_white,
          }}
        >
          View Overdue Books
        </button> */}
      </div>
    </div>
  );
};

export default OverdueAlert;
