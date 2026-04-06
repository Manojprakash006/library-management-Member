





import { FONTS, COLORS, BACKGROUND } from "../../UiConstants";
import send1 from "../../assets/send1.png";
import arrow from "../../assets/arrow.png";
import viewall from "../../assets/viewall.png";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {  useAppSelector } from "../../store/hooks";

const RecentRequest = () => {
  const [visibleCount, setVisibleCount] = useState(3);

  const requests = useAppSelector((state) => state.recentRequests.data);

  const formattedDate = (data: string): string => {
    return new Date(data).toLocaleDateString("en-GB").replace(/\//g, "-");
  };

  const navigate = useNavigate();

  return (
    <div
      className="rounded-xl shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] p-4 space-y-4"
      style={{
        background: BACKGROUND.bg_white,
      }}
    >
      <div
        className="flex flex-wrap items-center justify-between px-3 py-2 rounded-lg"
        style={{
          background: BACKGROUND.bg_lightpurple,
        }}
      >
        <div
          className="flex items-center gap-2 font-semibold text-sm"
          style={{
            ...FONTS.sub_head,
            color: COLORS.black1,
          }}
        >
          <img src={send1} className="w-4 h-4" alt="" />
          Recent Requests
        </div>

      {!Array.isArray(requests) || requests.length === 0 ? (
        <p>No recent requests</p>
        ) : (
        requests?.slice(0,3).map((item) => {
          return (
          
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
                {formattedDate(item.createdAt)}
              </p>
            </div>
            <div className="flex gap-2 ml-auto sm:ml-0">
              <span
                className={`text-[14px] px-2 py-0.5 rounded-full font-normal ${item.status === "Pending" ? "bg-[#FEF9C2] text-[#894B00]" : "bg-[#CBF9DD] text-[#00A63E]"}`}
              >
                {item.status}
              </span>
            </div>
          </div>
        )})
      )}
      </div>

      <div
        className="space-y-4 overflow-y-auto max-h-[220px]"
        onScroll={(e) => {
          const target = e.currentTarget;

          if (
            target.scrollTop + target.clientHeight >=
            target.scrollHeight - 10
          ) {
            setVisibleCount((prev) => prev + 2);
          }
        }}
      >
        {!Array.isArray(requests) || requests.length === 0 ? (
          <p>No recent requests</p>
        ) : (
          requests.slice(0, visibleCount).map((item) => {
            return (
              <div
                key={item._id}
                className="flex flex-wrap items-center justify-between rounded-lg px-4 py-3 gap-3"
                style={{
                  background: BACKGROUND.bg_litegray,
                }}
              >
                <div className="min-w-35">
                  <h3
                    style={{
                      ...FONTS.browseBooks_cardhead,
                      color: COLORS.black1,
                    }}
                  >
                    {item.bookId?.title}
                  </h3>
                  <p
                    style={{
                      ...FONTS.section_column2,
                      color: COLORS.sub_head,
                    }}
                  >
                    {item.bookId?.author}
                  </p>
                </div>

                <div
                  className="text-center space-y-3"
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  <p>Request ID</p>
                  <p style={{ color: COLORS.black1 }}>{item.requestId}</p>
                </div>

                <div
                  className="text-center space-y-3"
                  style={{
                    ...FONTS.section_column1,
                    color: COLORS.gray,
                  }}
                >
                  <p>Date</p>
                  <p style={{ color: COLORS.black1 }}>
                    {formattedDate(item.createdAt)}
                  </p>
                </div>

                <div className="flex gap-2 ml-auto sm:ml-0">
                  <span
                    className={`text-[14px] px-2 py-0.5 rounded-full font-normal ${
                      item.status === "Pending"
                        ? "bg-[#FEF9C2] text-[#894B00]"
                        : "bg-[#CBF9DD] text-[#00A63E]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentRequest;
