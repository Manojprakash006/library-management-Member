import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import send1 from "../../assets/send1.png";
import arrow from "../../assets/arrow.png";
import viewall from "../../assets/viewall.png";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { fetchRecentRequestData } from "../../features/dashboard/thunks/recentRequestThunk";


const RecentRequest = () => {

  const dispatch = useAppDispatch();
  const requests = useAppSelector((state) => state.recentRequests.data);
  const loading = useAppSelector((state) => state.recentRequests.loading);
  
    useEffect(() => {
      dispatch(fetchRecentRequestData());
    }, [dispatch]);

  const navigate = useNavigate();

  // const requests = [
  //   {
  //     title: "The Art of Computer Programming",
  //     author: "by Donald Knuth",
  //     requestId: "REQ-145",
  //     date: "2024-01-28",
  //     status: "Pending",
  //     priority: "Normal",
  //   },
  //   {
  //     title: "The Art of Computer Programming",
  //     author: "by Donald Knuth",
  //     requestId: "REQ-145",
  //     date: "2024-01-28",
  //     status: "Approved",
  //     priority: "High",
  //   },
  // ];

  return (
    
      <div
        className=" rounded-xl shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] p-4 space-y-4"
        style={{
          background: BACKGROUND.bg_white,
        }}
      >
        <div
          className="flex flex-wrap items-center justify-between  px-3 py-2 rounded-lg"
          style={{
            background: BACKGROUND.bg_lightpurple,
          }}
        >
          <div
            className="flex items-center gap-2  font-semibold text-sm"
            style={{
              ...FONTS.sub_head,
              color: COLORS.black1,
            }}
          >
            <img src={send1} className="w-4 h-4" alt="" />
            Recent Requests
          </div>
          <button
            onClick={() => navigate("/requests")}
            className="flex items-center gap-2 ext-xs font-medium"
            style={{
              ...FONTS.cardheading,
              color: COLORS.purple,
            }}
          >
            <img src={viewall} className="w-4 h-4" alt="" />
            View All
            <img src={arrow} className="w-4 h-4" alt="" />
          </button>
        </div>

      {!Array.isArray(requests) || requests.length === 0 ? (
        <p>No recent requests</p>
        ) : (
        requests.map((item) => (
          <div
            key={item._id}
            className="flex flex-wrap items-center justify-between  rounded-lg px-4 py-3 gap-3"
            style={{
              background: BACKGROUND.bg_litegray,
            }}
          >
            <div className="min-w-35  ">
              <h3
                style={{
                  ...FONTS.browseBooks_cardhead,
                  color: COLORS.black1,
                }}
              >
                {item.bookId?.title}
              </h3>
              <p
                className=""
                style={{
                  ...FONTS.section_column2,
                  color: COLORS.sub_head,
                }}
              >
                {item.bookId?.author}
              </p>
            </div>
            <div
              className="  text-center  space-y-3"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              <p className="">Request ID</p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                {item.requestId}
              </p>
            </div>
            <div
              className=" text-center  space-y-3"
              style={{
                ...FONTS.section_column1,
                color: COLORS.gray,
              }}
            >
              <p className=" space-y-3">Date</p>
              <p
                style={{
                  ...FONTS.section_column1,
                  color: COLORS.black1,
                }}
              >
                {item.date}
              </p>
            </div>
            <div className="flex gap-2 ml-auto sm:ml-0">
              <span
                className={`text-[14px] px-2 py-0.5 rounded-full font-normal ${item.status === "Pending" ? "bg-[#FEF9C2] text-[#894B00]" : "bg-[#CBF9DD] text-[#00A63E]"}`}
              >
                {item.status}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.priority === "High" ? "bg-[#FFD1D3] text-[#E7000B]" : "bg-[#DBEAFE] text-[#3F27FC]"}`}
                style={{
                  ...FONTS.section_column1,
                }}
              >
                {item.priority}
              </span>
            </div>
          </div>
        ))
      )}
      </div>
 
  );
};

export default RecentRequest;
