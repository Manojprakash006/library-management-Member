
import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import warningicon from "../../assets/warningicon.png";
import alerticon from "../../assets/alerticon.png";
import finealert from "../../assets/finealert.png";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { useEffect } from "react";
import { fetchDashboardData, fetchOverdueBooksData } from "../../features/dashboard/thunks/dashboardThunk";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

type Props = {
  onViewDetails: (type: "damaged" | "lost") => void;
};

const OverdueSection = ({ onViewDetails }: Props) => {

  const dispatch = useAppDispatch();
  const { dashboardStats, overdueBooks} = useAppSelector((state: RootState) => state.dashboard);
  
  useEffect(() => {
    dispatch(fetchDashboardData());    
    dispatch(fetchOverdueBooksData());
  }, [dispatch]);

  return (
   
      <div
        className=" rounded-xl p-4 shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] space-y-8"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg px-4 py-2 gap-2 "
          style={{ background: BACKGROUND.bg_pink }}
        >
          <div
            className="flex items-center gap-2  pb-9"
            style={{ ...FONTS.overdue, color: COLORS.black }}
          >
            <img src={warningicon} className="w-7 h-7" alt="" />
            <span style={{ ...FONTS.overdue, color: COLORS.black }}>
              {`Overdue Books ${dashboardStats.overdueBooks}`}
            </span>
          </div>
          <div className="text-left sm:text-right">
            <p
              className="text-xs "
              style={{ ...FONTS.overdue_side, color: COLORS.gray1 }}
            >
              Total Outstanding Fines
            </p>
            <p
              className=" px-6  py-7"
              style={{ ...FONTS.overdue_number, color: COLORS.red }}
            >
              {`₹___`}
            </p>
          </div>
        </div>

        {/* card1 */}
        <div
          className="  shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg p-4 "
          style={{ background: BACKGROUND.bg_litepink }}
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className="text-sm font-semibold text-gray-900"
                  style={{ ...FONTS.Know_js, color: COLORS.black1 }}
                >
                  You Don't Know JS
                </h3>
                <span
                  className="text-xs  px-2 py-0.5 rounded-full  border border-[#FFD0D2]"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.brown,
                  }}
                >
                  OVERDUE
                </span>
                <span
                  className="text-xs  px-2 py-0.5 rounded-full"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.white,
                    background: BACKGROUND.bg_red,
                  }}
                >
                  11 days late
                </span>
              </div>
              <p
                className="text-xs  mt-1"
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.information_subhead,
                }}
              >
                by Kyle Simpson
              </p>
            </div>
            <div className="flex flex-row sm:flex-col gap-2 ml-0 sm:ml-auto">
              <button
                className=" text-xs px-3 py-1.5 rounded-md"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.white,
                  background: BACKGROUND.bg_red,
                }}
              >
                Pay Fine ₹55
              </button>
              <button
                onClick={() => onViewDetails("damaged")}
                className=" text-xs px-3 py-1.5   shadow-[inset_0_0_7px_rgba(0,0,0,0.35)]  rounded-md  sm:mt-2 mt-0"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.quickaction_view,
                  background: BACKGROUND.bg_white,
                }}
              >
                View Details
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs ">
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.black1,
                }}
              >
                ISS-082
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Due Date
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                2024-01-18
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Overdue By
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                11 days
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Fine (₹5/day)
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                ₹55
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                B-15
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-red-100 px-3 py-2 rounded-md">
            <img src={alerticon} className="w-4 h-4" alt="" />
            <p
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.f_calculation,
                background: BACKGROUND.bg_litepink1,
              }}
            >
              Fine calculation: ₹5 × 11 days = ₹55
            </p>
          </div>
        </div>

        {/* card2 */}
        <div
          className="  shadow-[inset_0px_0px_4px_0px_#E7000B] rounded-lg p-4 "
          style={{ background: BACKGROUND.bg_litepink }}
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  className="text-sm font-semibold "
                  style={{ ...FONTS.Know_js, color: COLORS.black1 }}
                >
                  You Don't Know JS
                </h3>
                <span
                  className="  px-2 py-0.5 rounded-full  border border-[#FFD0D2]"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.brown,
                  }}
                >
                  OVERDUE
                </span>
                <span
                  className="text-xs   px-2 py-0.5 rounded-full"
                  style={{
                    ...FONTS.overdue_btn,
                    color: COLORS.white,
                    background: BACKGROUND.bg_red,
                  }}
                >
                  11 days late
                </span>
              </div>
              <p
                className="text-xs  mt-1"
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.information_subhead,
                }}
              >
                by Kyle Simpson
              </p>
            </div>
            <div className="flex flex-row sm:flex-col gap-2 ml-0 sm:ml-auto">
              <button
                className=" text-xs px-3 py-1.5 rounded-md"
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.white,
                  background: BACKGROUND.bg_red,
                }}
              >
                Pay Fine ₹55
              </button>
              <button
                onClick={() => onViewDetails("lost")}
                className=" text-xs px-3 py-1.5   shadow-[inset_0_0_7px_rgba(0,0,0,0.35)]  rounded-md  sm:mt-2 mt-0"
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.quickaction_view,
                  background: BACKGROUND.bg_white,
                }}
              >
                View Details
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs ">
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.overdue_sub3,
                  color: COLORS.gray,
                }}
              >
                Issue ID
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.black1,
                }}
              >
                ISS-082
              </p>
            </div>
            <div className="space-y-3">
              <p
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Due Date
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                2024-01-18
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Overdue By
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                11 days
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Fine (₹5/day)
              </p>
              <p
                className=""
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                ₹55
              </p>
            </div>
            <div className="space-y-3">
              <p
                className=""
                style={{
                  ...FONTS.cardsub_heading,
                  color: COLORS.gray,
                }}
              >
                Rack Location
              </p>
              <p
                style={{
                  ...FONTS.overdue_sub2,
                  color: COLORS.red,
                }}
              >
                B-15
              </p>
            </div>
          </div>
          <div
            className="flex items-center gap-2  px-3 py-2 rounded-md"
            style={{
              background: BACKGROUND.bg_litepink1,
            }}
          >
            <img src={alerticon} className="w-4 h-4" alt="" />
            <p
              className="text-xs "
              style={{
                ...FONTS.overdue_sub3,
                color: COLORS.f_calculation,
                background: BACKGROUND.bg_litepink1,
              }}
            >
              Fine calculation: ₹5 × 11 days = ₹55
            </p>
          </div>
        </div>

        <div
          className="mt-6  shadow-[inset_0px_0px_4px_0px_#F8E41E]
 rounded-lg p-5 text-xs"
          style={{
            background: BACKGROUND.bg_lightyellow,
          }}
        >
          <div
            className="flex items-center gap-2 "
            style={{
              ...FONTS.section_column2,
              color: COLORS.f_policy,
            }}
          >
            <img src={finealert} className="w-4 h-4" alt="" />
            Fine Payment Policy
          </div>
          <p
            className=" mt-1"
            style={{
              ...FONTS.overdue_sub3,
              color: COLORS.f_policy_sub,
            }}
          >
            Overdue fines are calculated at ₹5 per day. Please return books on
            time to avoid fines.
          </p>
        </div>
      </div>
   
  );
};

export default OverdueSection;
